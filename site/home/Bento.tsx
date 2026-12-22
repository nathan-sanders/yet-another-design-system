import {
  ArrowRight,
  AudioLines,
  PanelLeft,
  Plus,
  Squircle,
  SquareRoundCorner,
  Sun,
} from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'

import { Mark } from '../../src/components/Chat/story-mark'
import { Button } from '../../src/components/Button'
import { Icon } from '../../src/components/Icon'
import { InputGroup } from '../../src/components/Input'
import { Heading, Text } from '../../src/components/Text'
import { Token } from '../../src/components/Token'
import { cn } from '../../src/lib/cn'
import { APPS } from '../paths'
import { useShellScroll } from '../shell/scroll'
import {
  clamp,
  standardEase,
  useReducedMotion,
  useScrollFrame,
  useViewportHeight,
  useViewportTop,
} from './motion'

/** The Figma `Bento` frame (`40006910:108186`), which the canvas is drawn at. */
const CANVAS = { w: 1158, h: 1072 }
const CENTER = { x: CANVAS.w / 2, y: CANVAS.h / 2 }
/**
 * The deck: how small it starts, how tightly packed, and how far below center
 * it sits. Above center, at -120, so the deck sits close under How it was
 * built rather than with half a canvas of empty space above it.
 */
const DECK = { scale: 0.62, squeeze: 0.38, lift: -120 }
/** How far below the top of `<main>` the bento pins while it plays. */
const PIN = 32

type CardKey = 'agents' | 'demo' | 'theming'

/** Each card's box in the frame, when it leaves the deck, and its tilt in it. */
const CARDS: Record<
  CardKey,
  { x: number; y: number; w: number; h: number; delay: number; tilt: number }
> = {
  agents: { x: 48, y: 64, w: 621.2, h: 353.6, delay: 0.05, tilt: -4 },
  demo: { x: 709.2, y: 64, w: 400.8, h: 944, delay: 0.1, tilt: 5 },
  theming: { x: 48, y: 457.6, w: 621.2, h: 550.4, delay: 0, tilt: 2.5 },
}
const ORDER: readonly CardKey[] = ['agents', 'demo', 'theming']

/** Where a card sits in the deck: its grid center pulled toward the middle. */
function inDeck(key: CardKey) {
  const c = CARDS[key]
  return {
    x: CENTER.x + (c.x + c.w / 2 - CENTER.x) * DECK.squeeze,
    y: CENTER.y + DECK.lift + (c.y + c.h / 2 - CENTER.y) * DECK.squeeze,
  }
}

/**
 * Home's bento, from the Figma `Bento` frame and the scroll prototype: three
 * cards start as a small, tilted, overlapping deck and, as the page scrolls,
 * zoom up while they pull apart into their grid. It pins until the grid has
 * formed. With reduced motion, or below 720px, it is the grid (or a stack).
 */
export function Bento() {
  const reduce = useReducedMotion()
  const viewportHeight = useViewportHeight()
  const viewportTop = useViewportTop()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLDivElement>(null)
  const cards = useRef<Partial<Record<CardKey, HTMLDivElement | null>>>({})
  const state = useRef<{
    narrow: boolean
    run: number
    start: number
    ease: (t: number) => number
  }>(null)

  const draw = () => {
    const s = state.current
    if (!s || s.narrow || !track.current) return
    const top = track.current.getBoundingClientRect().top - viewportTop()
    const p = reduce ? 1 : clamp((s.start - top) / s.run)
    for (const key of ORDER) {
      const card = cards.current[key]
      if (!card) continue
      const c = CARDS[key]
      const from = inDeck(key)
      const t = s.ease(clamp((p - c.delay) / 0.9))
      const x = from.x + (c.x + c.w / 2 - from.x) * t - c.w / 2
      const y = from.y + (c.y + c.h / 2 - from.y) * t - c.h / 2
      const scale = DECK.scale + (1 - DECK.scale) * t
      card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${c.tilt * (1 - t)}deg) scale(${scale})`
    }
  }

  useLayoutEffect(() => {
    const measure = () => {
      const el = section.current
      if (!el || !track.current || !stage.current || !canvas.current) return
      const width = el.clientWidth
      const narrow = width < 720
      el.toggleAttribute('data-narrow', narrow)
      if (narrow) {
        track.current.style.height = ''
        stage.current.style.height = ''
        canvas.current.style.transform = ''
        canvas.current.style.width = ''
        canvas.current.style.height = ''
        for (const key of ORDER) cards.current[key]?.style.removeProperty('transform')
        state.current = { narrow, run: 0, start: 0, ease: (t) => t }
        return
      }
      const viewport = viewportHeight()
      const k = width / CANVAS.w
      const height = CANVAS.h * k
      stage.current.style.height = `${height}px`
      canvas.current.style.transform = `scale(${k})`
      canvas.current.style.width = `${CANVAS.w}px`
      canvas.current.style.height = `${CANVAS.h}px`
      // A bit over one viewport of scroll plays it.
      const run = reduce ? 0 : viewport * 1.2
      // It starts once two thirds of "Make it yours", in the deck, is on screen.
      const theming = inDeck('theming')
      const start = reduce
        ? PIN
        : Math.max(PIN, viewport - (theming.y + (CARDS.theming.h * DECK.scale) / 6) * k)
      // It stays pinned until the grid has formed.
      track.current.style.height = `${height + Math.max(0, run - (start - PIN))}px`
      state.current = { narrow, run: Math.max(run, 1), start, ease: standardEase() }
      draw()
    }
    const observer = new ResizeObserver(measure)
    if (section.current) observer.observe(section.current)
    measure()
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  useScrollFrame(draw)

  // In a narrow section the cards are a plain stack, so the deck has nothing
  // to spread into. Each card rises in instead as it comes on screen: from
  // 50px lower at 60% size, as the case studies on nathansanders.me do. It
  // replays: once a card has left the screen entirely it resets, unseen, and
  // rises in again on the way back. Resetting can't bring it back on screen,
  // since shrinking about its center and dropping 50px only moves its edges
  // further out. The classes on BentoCard do the moving; this only marks a
  // card as shown or not.
  const scroller = useShellScroll()
  useEffect(() => {
    const els = ORDER.map((key) => cards.current[key]).filter((el) => el != null)
    if (reduce) {
      for (const el of els) el.setAttribute('data-shown', '')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.15) entry.target.setAttribute('data-shown', '')
          else if (!entry.isIntersecting) entry.target.removeAttribute('data-shown')
        }
      },
      { root: scroller?.current ?? null, threshold: [0, 0.15] },
    )
    for (const el of els) observer.observe(el)
    return () => observer.disconnect()
  }, [reduce, scroller])

  const place = (key: CardKey) => ({
    ref: (el: HTMLDivElement | null) => {
      cards.current[key] = el
    },
    style: { width: CARDS[key].w, height: CARDS[key].h },
  })

  return (
    <section
      ref={section}
      aria-label="Agents, theming and demo apps"
      className="group/bento relative"
    >
      <div ref={track} className="relative">
        <div ref={stage} className="sticky group-data-narrow/bento:static" style={{ top: PIN }}>
          <div
            ref={canvas}
            className={cn(
              'absolute top-0 left-0 origin-top-left',
              'group-data-narrow/bento:static group-data-narrow/bento:flex group-data-narrow/bento:flex-col group-data-narrow/bento:gap-4',
            )}
          >
            <AgentsCard {...place('agents')} />
            <ThemingCard {...place('theming')} />
            <DemoCard {...place('demo')} />
          </div>
        </div>
      </div>
    </section>
  )
}

type Placed = {
  ref: (el: HTMLDivElement | null) => void
  style: { width: number; height: number }
}

/**
 * One bento card. Placed absolutely on the canvas and moved by `draw`; in a
 * narrow section it drops back into the flow at the page's width, and waits
 * small and clear until it is shown (see the observer in Bento).
 */
function BentoCard({
  placed,
  className,
  children,
}: {
  placed: Placed
  className: string
  children: ReactNode
}) {
  return (
    <div
      ref={placed.ref}
      style={placed.style}
      className={cn(
        'absolute top-0 left-0 flex flex-col overflow-clip rounded-xl px-10 pt-10 pb-13 shadow-high will-change-transform',
        'group-data-narrow/bento:static group-data-narrow/bento:h-auto! group-data-narrow/bento:w-auto! group-data-narrow/bento:px-6 group-data-narrow/bento:pt-6 group-data-narrow/bento:pb-8',
        'group-data-narrow/bento:transition-[opacity,translate,scale] group-data-narrow/bento:duration-medium-max group-data-narrow/bento:ease-standard',
        'group-data-narrow/bento:not-data-shown:translate-y-12.5 group-data-narrow/bento:not-data-shown:scale-60 group-data-narrow/bento:not-data-shown:opacity-0',
        className,
      )}
    >
      {children}
    </div>
  )
}

/**
 * A card's kicker, lead and Explore link, in the card's own foreground. `to` is
 * a page of this site; `href` leaves it. Three links on the page read
 * "Explore", so each is named with its card.
 */
function CardHeading({
  title,
  lead,
  to,
  href,
}: {
  title: string
  lead: string
} & ({ to: string; href?: never } | { to?: never; href: string })) {
  return (
    <div className="flex max-w-135 flex-col items-start gap-4">
      <Heading level={2} size="2xl" weight="bold" color="inherit">
        {title}
      </Heading>
      <Text size="lg" color="inherit">
        {lead}
      </Text>
      <Button
        appearance="secondary"
        endIcon={ArrowRight}
        aria-label={`Explore: ${title}`}
        href={href}
        render={to === undefined ? undefined : <RouterLink to={to} />}
      >
        Explore
      </Button>
    </div>
  )
}

function AgentsCard(placed: Placed) {
  return (
    <BentoCard
      placed={placed}
      className="justify-between gap-10 bg-decorative-indigo-background text-decorative-indigo-foreground"
    >
      <CardHeading
        title="Structured so your agent can build"
        lead="Token names say what they are for, every component shares one prop vocabulary, and the registry installs with one command."
        to="/docs/getting-started"
      />
      {/* The file's `Floating Yak`: the composer, as an agent's prompt box.
          A picture of one, not a working one: `inert` keeps it out of the tab
          order and off the pointer, and it reads as a single image. */}
      <div
        role="img"
        aria-label="Yak's prompt box, reading: Add a verification card"
        className="w-full max-w-175 rounded-full border border-input-border bg-input-background p-2 text-content-primary shadow-medium select-none"
      >
        <div inert>
          <InputGroup appearance="ghost">
            <InputGroup.Addon>
              <span aria-hidden className="inline-flex size-6 shrink-0">
                <Mark className="size-full [stroke-width:var(--icon-stroke-weight)] [&_*]:[vector-effect:non-scaling-stroke]" />
              </span>
            </InputGroup.Addon>
            <InputGroup.Input aria-label="Ask Yak" defaultValue="Add a verification card" />
            <InputGroup.Addon align="inline-end">
              <Button appearance="ghost" startIcon={Plus} aria-label="Attach" />
              <Button appearance="ghost" startIcon={AudioLines} aria-label="Voice input" />
              <Button appearance="primary" startIcon={ArrowRight} aria-label="Send" />
            </InputGroup.Addon>
          </InputGroup>
        </div>
      </div>
    </BentoCard>
  )
}

/**
 * The demo apps' screens, where the Figma Grid (`40006910:108199`) puts them:
 * a 678 × 624 contact sheet, wider than the card and hung 138.6 off its left
 * edge, so the card crops it on both sides.
 */
const SCREENS: readonly { src: string; x: number; y: number; phone?: boolean }[] = [
  { src: 'app-1.png', x: 0, y: 0 },
  { src: 'app-7.png', x: 288, y: 0, phone: true },
  { src: 'app-6.png', x: 396, y: 0 },
  { src: 'app-9.png', x: 0, y: 210, phone: true },
  { src: 'app-4.png', x: 107.25, y: 210 },
  { src: 'app-2.png', x: 396, y: 210 },
  { src: 'app-3.png', x: 0, y: 420 },
  { src: 'app-8.png', x: 288, y: 420, phone: true },
  { src: 'app-5.png', x: 396, y: 420 },
]

function DemoCard(placed: Placed) {
  return (
    <BentoCard
      placed={placed}
      className="items-center justify-between gap-10 bg-decorative-amber-background text-decorative-amber-foreground"
    >
      <div className="w-full">
        <CardHeading
          title="Three demo apps"
          lead="Each demo is built from the same components and tokens, so you can see the system under real product pressure."
          href={APPS}
        />
      </div>
      {/* Centered and wider than the card, so it adds no width of its own
          when the bento stacks on a phone. */}
      <div
        role="img"
        aria-label="Screens from Yet Social, Yet Project and Yet Order, on desktop and phone, light and dark"
        className="relative h-156 w-full shrink-0"
      >
        <div className="absolute top-0 left-1/2 h-full w-[678px] -translate-x-1/2">
          {SCREENS.map((s) => (
            <img
              key={s.src}
              src={`/home/${s.src}`}
              alt=""
              loading="lazy"
              className="absolute h-51 object-cover"
              style={{ left: s.x, top: s.y, width: s.phone ? 101.35 : 282 }}
            />
          ))}
        </div>
      </div>
    </BentoCard>
  )
}

function ThemingCard(placed: Placed) {
  return (
    <BentoCard
      placed={placed}
      className="gap-10 bg-decorative-green-background text-decorative-green-foreground"
    >
      <CardHeading
        title="Make it yours"
        lead="Pick a neutral, a primary color, a corner radius and light or dark. Each is a variable mode in Figma and a setting in code, so both re-brand together."
        to="/customize"
      />
      <div className="flex w-full items-end gap-4 group-data-narrow/bento:flex-col group-data-narrow/bento:items-start">
        <img
          src="/home/theme.png"
          alt="Yet Social in a purple theme: a floating purple nav, rounded corners, light mode and the gray neutral."
          loading="lazy"
          className="aspect-[3008/2176] min-w-0 flex-1 group-data-narrow/bento:w-full"
        />
        <ul
          aria-label="The theme it wears"
          className="flex w-37.5 shrink-0 flex-col items-start gap-4 pb-3 group-data-narrow/bento:w-auto group-data-narrow/bento:flex-row group-data-narrow/bento:flex-wrap group-data-narrow/bento:gap-2"
        >
          <li>
            <Token startIcon={PanelLeft}>Nav: Floating</Token>
          </li>
          <li>
            <Token startIcon={SquareRoundCorner}>Border: Rounded</Token>
          </li>
          <li>
            <Token startIcon={Sun}>Mode: Light</Token>
          </li>
          <li>
            <Token startIcon={<ModeSwatch primary="purple" />}>Primary: Purple</Token>
          </li>
          <li>
            <Token startIcon={<ModeSwatch primary="purple-inverse" />}>Nav: Purple Inverse</Token>
          </li>
          <li>
            <Token startIcon={<ModeSwatch neutral="gray" />}>Neutral: Gray</Token>
          </li>
        </ul>
      </div>
    </BentoCard>
  )
}

/**
 * A Lucide squircle filled with the mode it names, scoped to that mode so the
 * fill is the real token rather than a copy of its color.
 */
function ModeSwatch({ primary, neutral }: { primary?: string; neutral?: string }) {
  return (
    <span data-primary-theme={primary} data-neutral={neutral} className="inline-flex">
      <Icon
        icon={Squircle}
        className={
          primary
            ? 'fill-action-primary-background text-action-primary-background'
            : 'fill-surface-border text-content-subtle'
        }
      />
    </span>
  )
}
