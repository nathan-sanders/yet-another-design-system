import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import { Heading, Text } from '../../src/components/Text'
import { Token } from '../../src/components/Token'
import { cn } from '../../src/lib/cn'
import { useShellScroll } from '../shell/scroll'
import { BLOCK_WIDTH, WALL } from './blocks'
import {
  clamp,
  lerp,
  useReducedMotion,
  useScrollFrame,
  useViewportHeight,
  useViewportTop,
} from './motion'

/** How far below the top of `<main>` the wall pins while it plays. */
const PIN = 24
/** The wall's top padding inside its stage, the Figma Grid's 48. */
const TOP = 48
const GAP = 24
/** Room under each block for its theme tag. */
const TAG = 46

interface Layout {
  width: number
  viewport: number
  run: number
  column: number
  scale: number
  slots: { x: number; y: number; w: number; h: number }[]
  radius: number
  cx: number
  cy: number
}

/**
 * The cubic ease-in-out the prototype settles blocks with. Not a token:
 * `--ease-standard` is a fast-out curve for a thing that starts at once, and
 * a block peeling off the arc has to start slowly as well as land softly.
 */
const settle = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

/**
 * "How it was built", from the Home frame's end state (`40006906:174070`)
 * and the scroll prototype: as the page scrolls, eight real blocks, each in
 * its own theme, ride in along a wide arc, peel off one at a time and settle
 * into a masonry grid, then the story and the numbers rise in beneath them.
 *
 * The wall pins (sticky inside the shell's `<main>`) for a viewport and a
 * bit of scroll while it plays. The dot grid holds still in the viewport the
 * whole time, from the moment the section appears, so only the blocks move;
 * once they have landed it travels with them, and fades as the section leaves. With reduced motion it is simply the end
 * state, unpinned. A block is `inert` until it has landed, so focus never
 * reaches one in flight.
 */
export function HowItWasBuilt({ stats }: { stats: readonly { value: number; label: string }[] }) {
  const reduce = useReducedMotion()
  const scroller = useShellScroll()
  const viewportHeight = useViewportHeight()
  const viewportTop = useViewportTop()

  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const dotsRail = useRef<HTMLDivElement>(null)
  const dots = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const tags = useRef<(HTMLSpanElement | null)[]>([])
  const layout = useRef<Layout | null>(null)

  const draw = () => {
    const L = layout.current
    if (!L || !track.current) return
    const top = track.current.getBoundingClientRect().top - viewportTop()
    const p = reduce ? 1 : clamp((L.viewport - top) / (L.viewport - PIN + L.run))
    // The arc's scale against the grid's, and the angle between neighbors on
    // it: they overlap a little, like a fanned hand.
    const arcScale = 1.4
    const step = (L.column * arcScale * 0.8) / L.radius

    WALL.forEach((_, i) => {
      const card = cards.current[i]
      const slot = L.slots[i]
      if (!card || !slot) return
      // Blocks ride in from the right and travel left over the top of the arc…
      const phi = 0.9 + i * step - p * 1.9
      const ax = L.cx + L.radius * Math.sin(phi)
      const ay = L.cy - L.radius * Math.cos(phi)
      // …and each peels off in turn and settles into its slot.
      const start = 0.34 + i * 0.05
      const t = settle(clamp((p - start) / 0.3))
      const x = lerp(ax, slot.x + slot.w / 2, t) - BLOCK_WIDTH / 2
      const y = lerp(ay, slot.y + slot.h / 2, t) - card.offsetHeight / 2
      const rotate = lerp((phi * 180) / Math.PI, 0, t)
      const scale = L.scale * lerp(arcScale, 1, t)
      card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${scale})`
      const landed = t >= 1
      card.inert = !landed
      tags.current[i]?.toggleAttribute('data-landed', p > start + 0.3)
    })
    if (dots.current && section.current) {
      const fadeIn = clamp((p - 0.04) / 0.36)
      // Out as the section's bottom edge climbs from low in the viewport to
      // its upper third, so the grid is gone before the bento takes over.
      const bottom = section.current.getBoundingClientRect().bottom - viewportTop()
      const fadeOut = reduce ? 1 : clamp((bottom / L.viewport - 0.35) / 0.55)
      dots.current.style.opacity = String(Math.min(fadeIn, fadeOut))
    }
  }

  const measure = () => {
    const el = section.current
    if (!el || !stage.current || !track.current || !dotsRail.current || !dots.current) return
    const width = el.clientWidth
    const viewport = viewportHeight()
    const narrow = width < 720
    const cols = narrow ? 2 : 4
    const pad = narrow ? 0 : 48
    const column = (width - pad * 2 - GAP * (cols - 1)) / cols
    const scale = column / BLOCK_WIDTH
    // Masonry: each block drops into the shortest column.
    const heights = new Array<number>(cols).fill(0)
    const slots = WALL.map((_, i) => {
      const h = (cards.current[i]?.offsetHeight ?? 0) * scale
      const c = heights.indexOf(Math.min(...heights))
      const slot = { x: pad + c * (column + GAP), y: TOP + heights[c], w: column, h }
      heights[c] += h + TAG + GAP
      return slot
    })
    const stageHeight = TOP + Math.max(...heights) - GAP
    const run = reduce ? 0 : Math.max(viewport * 1.7, 900)
    stage.current.style.height = `${stageHeight}px`
    track.current.style.height = `${stageHeight + run}px`
    // The grid sticks inside a rail that starts a viewport above the section,
    // so it is already stuck when the section scrolls into view (the section
    // clips the part above it). It sticks PIN above the scroller's padding,
    // which would otherwise show as a bare strip, and this height runs it out
    // of rail at the scroll position where the wall unpins.
    dotsRail.current.style.top = `${reduce ? 0 : -viewport - PIN}px`
    dots.current.style.height = reduce ? '100%' : `${el.offsetHeight - run + PIN * 2}px`
    slots.forEach((slot, i) => {
      const tag = tags.current[i]
      if (tag) tag.style.transform = `translate(${slot.x}px, ${slot.y + slot.h + 10}px)`
    })
    // A circle much wider than the stage, whose top edge sweeps across it.
    const radius = Math.max(width * 0.78, 640)
    layout.current = {
      width,
      viewport,
      run,
      column,
      scale,
      slots,
      radius,
      cx: width * 0.46,
      cy: radius + (viewport - PIN) * 0.3,
    }
    draw()
  }

  // Re-measure whenever the section or any block changes size: a block's
  // height is whatever its components make it, in whatever theme it wears.
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => measure())
    if (section.current) observer.observe(section.current)
    cards.current.forEach((card) => card && observer.observe(card))
    measure()
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  // The run, the arc and the grid's rail all come from the viewport's height,
  // which can change without the section changing size.
  useEffect(() => {
    const el = scroller?.current
    if (!el) return
    const observer = new ResizeObserver(() => measure())
    observer.observe(el)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scroller, reduce])

  useScrollFrame(draw)

  // The story rises in once, when a fifth of it is on screen.
  const story = useRef<HTMLDivElement>(null)
  const [storyIn, setStoryIn] = useState(false)
  useEffect(() => {
    const el = story.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStoryIn(true)
          observer.disconnect()
        }
      },
      { root: scroller?.current ?? null, threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [scroller])

  const rise = cn(
    'transition-[opacity,translate] duration-slow ease-standard',
    storyIn ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
  )

  return (
    <section ref={section} aria-labelledby="how-it-was-built" className="relative overflow-clip">
      {/* The dot grid the blocks land on, fading in as they arrive. */}
      <div ref={dotsRail} aria-hidden className="pointer-events-none absolute inset-0">
        <div
          ref={dots}
          className="sticky opacity-0"
          style={{
            top: -PIN,
            backgroundImage: 'radial-gradient(var(--color-surface-border) 1px, transparent 1.3px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>
      <div ref={track} className="relative">
        <div ref={stage} className="sticky" style={{ top: PIN }}>
          <ul aria-label="Eight blocks built from YADS components, each in its own theme">
            {WALL.map(({ key, label, theme, Block }, i) => (
              <li key={key}>
                <div
                  ref={(el) => {
                    cards.current[i] = el
                  }}
                  data-neutral={theme.neutral}
                  data-primary-theme={theme.primary}
                  data-radius={theme.radius}
                  className={cn(
                    'absolute top-0 left-0 origin-center will-change-transform',
                    theme.dark && 'dark',
                  )}
                  // One stacking order for the whole scene: each block over the
                  // one before it. They peel off in this order too, so a block
                  // in flight is already above every one that has landed.
                  style={{ width: BLOCK_WIDTH, zIndex: 10 + i }}
                  aria-label={`${label} theme`}
                  role="group"
                >
                  <Block />
                </div>
                <span
                  ref={(el) => {
                    tags.current[i] = el
                  }}
                  className="group absolute top-0 left-0"
                >
                  <Token
                    endSlot={<Swatch primary={theme.primary} />}
                    className="translate-y-1 opacity-0 transition-[opacity,translate] duration-medium ease-standard group-data-landed:translate-y-0 group-data-landed:opacity-100"
                  >
                    {label}
                  </Token>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        ref={story}
        className="relative z-1 mx-auto flex w-full max-w-265.5 flex-wrap items-end gap-x-16 gap-y-8 pt-11 pb-16 md:px-12"
      >
        <div className={cn('flex flex-[1_1_420px] flex-col gap-4', rise)}>
          <Heading id="how-it-was-built" level={2} size="2xl" weight="bold">
            How it was built
          </Heading>
          <Text size="lg" color="subtle">
            I'm one designer. I created the foundations, visual language and rules. Every component
            starts in Figma, bound to variables. Claude Code writes the React, the stories and the
            tests against the rules I set, and I review and correct what comes back.
          </Text>
        </div>
        <dl className={cn('flex delay-75', rise)}>
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="flex min-w-24 flex-col border-s border-surface-border px-4 first:border-0 first:ps-0 sm:min-w-30 sm:px-6"
            >
              <dt className="sr-only">{label}</dt>
              <dd className="flex flex-col">
                <Text render={<span />} size="4xl" weight="bold">
                  {value}
                </Text>
                <Text render={<span />} color="subtle">
                  {label}
                </Text>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** The square on a block's tag: its primary color, as a Figma Swatch reads. */
function Swatch({ primary = 'neutral' }: { primary?: string }) {
  return (
    <span
      aria-hidden
      data-primary-theme={primary}
      className="block size-2.5 rounded-xs bg-action-primary-background"
    />
  )
}
