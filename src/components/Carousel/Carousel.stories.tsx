import { useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { Carousel, type CarouselHandle } from './Carousel'
import { AspectRatio } from '../AspectRatio'
import { Button } from '../Button'
import { Card } from '../Card'
import { Text } from '../Text'

const gaps = [0, 1, 2, 3, 4] as const

/**
 * A stand-in slide, at Figma's own 4:5. Numbered, because the whole point of
 * every story below is which one you are looking at — an unlabelled gallery of
 * pretty rectangles cannot show that the carousel moved.
 *
 * `background-primary` and not `background-subtle`, which was the first thing
 * tried and paints nothing: `--surface-background-subtle` and `--surface-canvas`
 * resolve to the same value, so a subtle box on the Storybook canvas is an
 * invisible box. Measured, after a screenshot came back with four dots and no
 * slides.
 */
function Slide({ n }: { n: number }) {
  return (
    <AspectRatio
      ratio="4/5"
      fit="center"
      className="rounded-lg border border-surface-border bg-surface-background-primary"
    >
      <Text render={<span />} size="xl" weight="semibold" color="subtle">{n}</Text>
    </AspectRatio>
  )
}

const slides = [1, 2, 3, 4].map((n) => <Slide key={n} n={n} />)

/**
 * **Carousel**: a browsable set, one screen at a time.
 *
 * Import it as the examples below do, `import { Carousel } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Carousel`) instead, because the index imports every
 * component. In another project, install it with `npx shadcn@latest add @yads/carousel` and import
 * it from `@/components/Carousel`.
 *
 * **Do**
 *
 * - Use a carousel when the content is browsable rather than essential. Everything past the first
 *   item is hidden until somebody moves, and not everybody will.
 * - Name what is inside — Featured products, Team members — not the component. That name is what a
 *   screen reader announces alongside the role. In code it is `aria-label`, and the types require
 *   it.
 * - Decide whether a slide fills the view or hugs its content. One item per screen is a gallery;
 *   several narrower ones are a strip, and it is the same component either way. In code that is
 *   `layout="fill" | "hug"`.
 * - Reach for wrap-around on a small, cyclable set like a photo gallery, where coming back round to
 *   the first item feels natural. In code that is `hasLoop`.
 * - Keep the item width and the gap consistent, so the track reads as a decision rather than as
 *   content overflowing by accident.
 *
 * **Don't**
 *
 * - Do not put anything every reader must see behind it. Critical content goes above the fold, not
 *   one slide to the right.
 * - Do not advance it on a timer. There is no property for it, and adding one would take the pace
 *   away from the person reading.
 * - Do not nest one inside another. Two scrolling tracks fighting for the same arrow keys is not
 *   navigable from a keyboard.
 * - Do not turn the pagination off unless something else on the page is doing the pointing. A track
 *   with no affordance is the carousel people complain about.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/Carousel/CLAUDE.md`.
 *
 * @summary a browsable set, one screen at a time
 */
const meta = {
  title: 'Components/Carousel',
  component: Carousel,
  argTypes: {
    gap: { control: 'inline-radio', options: gaps },
    hasPagination: { control: 'boolean' },
    hasSnap: { control: 'boolean' },
    hasLoop: { control: 'boolean' },
    layout: { control: 'inline-radio', options: ['fill', 'hug'] },
  },
  args: {
    'aria-label': 'Sample slides',
    hasPagination: true,
    hasSnap: true,
    hasLoop: false,
    layout: 'fill',
    gap: 2,
    children: slides,
  },
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Every prop with controls, in a 400px column — Figma's own width for the
 * component, and narrow enough that one slide fills the view exactly as the
 * canvas draws it.
 *
 * Four ways to move, all of them working at once: click an arrow, click a dot,
 * swipe the track with a trackpad, or focus the track and press the arrow keys.
 * The last one is the browser's, not this component's — the scroll container is
 * a tab stop and native keyboard panning does the rest.
 *
 * Turn `hasSnap` off and the track becomes a free strip you can leave halfway
 * between two slides. The dots still follow, because they report the slide that
 * is most visible rather than the one last asked for.
 */
export const Playground: Story = {
  render: (args) => (
    <div className="w-100">
      <Carousel {...args} />
    </div>
  ),
}

/**
 * `hasPagination` is Figma's one property, and it is the whole visible difference
 * between the two variants of the component set. Without it the carousel is a
 * bare track: still snapping, still pannable by trackpad and keyboard, just with
 * nothing drawn to say so.
 *
 * Reach for that only when something else on the page is doing the pointing — a
 * thumbnail strip driving it through `handleRef`, say. On its own it is a
 * gallery with no affordance, which is the shape of carousel people complain
 * about.
 */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: ({ children: _children, ...args }) => (
    <div className="flex flex-wrap gap-10">
      <div className="flex w-80 flex-col gap-2">
        <Text render={<span />} size="sm" color="subtle">hasPagination (default)</Text>
        <Carousel {...args} aria-label="With pagination">
          {slides}
        </Carousel>
      </div>
      <div className="flex w-80 flex-col gap-2">
        <Text render={<span />} size="sm" color="subtle">hasPagination={'{false}'}</Text>
        <Carousel {...args} aria-label="Without pagination" hasPagination={false}>
          {slides}
        </Carousel>
      </div>
    </div>
  ),
}

/**
 * The dot's four states, which are the Figma set `Carousel Pagination Button`
 * (`State` × `Selected`). Hover the second dot to see the mark take
 * Surface/Background Subtle and a low drop shadow; tab into the carousel and
 * keep going to ring each dot in turn.
 *
 * There is no hover state for the selected dot, and that is Figma's decision
 * rather than an omission — a mark already painted in the emphasized token has
 * nowhere to go, and moving it would take the current slide off its own color.
 *
 * The arrows are the library's ghost Button, icon-only, so their disabled state
 * is Button's flat 40%: previous is disabled on the first slide and next on the
 * last.
 */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: ({ children: _children, ...args }) => (
    <div className="flex flex-wrap gap-10">
      <div className="flex w-80 flex-col gap-2">
        <Text render={<span />} size="sm" color="subtle">First slide — previous disabled</Text>
        <Carousel {...args} aria-label="At the start">
          {slides}
        </Carousel>
      </div>
      <div className="flex w-80 flex-col gap-2">
        <Text render={<span />} size="sm" color="subtle">Single slide — both disabled</Text>
        <Carousel {...args} aria-label="One slide only">
          <Slide n={1} />
        </Carousel>
      </div>
    </div>
  ),
}

/**
 * `hasLoop` wraps: next at the last slide goes back to the first, previous at the
 * first goes to the last, and neither arrow ever disables. Astryx's prop, and
 * their guidance is the right guidance — reach for it on a small, cyclable set
 * like a photo gallery, where coming back round feels natural, and leave it off
 * for anything with a beginning and an end.
 *
 * The wrap is a scroll, not a jump, so going from slide 4 to slide 1 travels back
 * across the whole track. That is honest about where you have landed, which
 * matters more here than the shorter animation would.
 */
export const Looping: Story = {
  parameters: { controls: { disable: true } },
  render: ({ children: _children, ...args }) => (
    <div className="w-100">
      <Carousel {...args} aria-label="Looping slides" hasLoop>
        {slides}
      </Carousel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // Both arrows are live from the first slide — that is the whole of hasLoop
    // at the ends, and it is the one assertion a screenshot cannot make.
    await expect(canvas.getByRole('button', { name: 'Previous slide' })).toBeEnabled()
    await expect(canvas.getByRole('button', { name: 'Next slide' })).toBeEnabled()

    await userEvent.click(canvas.getByRole('button', { name: 'Previous slide' }))
    // Smooth scrolling is asynchronous and the IntersectionObserver reports a
    // frame after it settles, so every assertion about the current slide waits.
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Slide 4' })).toHaveAttribute(
        'aria-current',
        'true',
      ),
    )
  },
}

/**
 * `layout="hug"` lets each child keep the width it brought, and the same
 * component becomes Astryx's continuous strip: several cards visible at once,
 * each still snapping to the start edge as you pan.
 *
 * The default `fill` is the other half — a slide the width of the carousel,
 * which is Figma's one-per-view gallery. It has to be a prop rather than
 * something read off the children, because CSS cannot express "full width
 * unless the child asked for one": a content-sized wrapper round a `w-full`
 * child resolves circularly and collapses, which is the trap `AspectRatio`'s
 * own record describes.
 *
 * The dots follow the item that is *most* visible, so a strip showing two and a
 * half cards marks the leftmost full one.
 */
export const MultipleVisible: Story = {
  parameters: { controls: { disable: true } },
  render: ({ children: _children, ...args }) => (
    <div className="w-100">
      <Carousel {...args} aria-label="Feature cards" layout="hug" gap={3}>
        {['Design system', 'Documentation', 'Sandbox', 'Library', 'Contributing'].map(
          (title) => (
            <Card key={title} className="w-50">
              <Text render={<span />} weight="semibold" color="emphasized">{title}</Text>
            </Card>
          ),
        )}
      </Carousel>
    </div>
  ),
  play: async ({ canvasElement }) => {
    // The bug this story was added to show, and then did not show: with a
    // full-width slide wrapper, five 200px cards still occupied five 400px
    // slides and only one was ever visible. Assert the geometry rather than
    // trusting the picture — the two look similar enough at a glance.
    const track = canvasElement.querySelector('[aria-roledescription="carousel"] [tabindex="0"]')
    const slides = [...(track?.children ?? [])]
    await expect(slides).toHaveLength(5)
    for (const s of slides) {
      await expect(Math.round(s.getBoundingClientRect().width)).toBe(200)
    }
    // The actual claim of the story: the second card starts inside the visible
    // area, so more than one item is on screen at once. Asserting that two
    // *whole* cards fit would be wrong and was — 200 + 12 + 200 overflows 400 by
    // the gap, which is precisely the half-card a strip is supposed to show.
    const trackLeft = track!.getBoundingClientRect().left
    const secondLeft = slides[1].getBoundingClientRect().left - trackLeft
    await expect(secondLeft).toBe(212) // 200px card + gap-3
    await expect(secondLeft).toBeLessThan(track!.clientWidth)
  },
}

/**
 * Driving the carousel from outside it, through Astryx's `handleRef`. The
 * thumbnail strip below the track calls `scrollTo(index)`; the carousel's own
 * dots are still there and still correct, because both are reading the same
 * observed position rather than a state one of them owns.
 *
 * Extracted into its own component because `useRef` and `useState` cannot live
 * in a story's `render` arrow — the rules-of-hooks lint reads a lowercase
 * function as "not a component".
 */
function Gallery() {
  const handle = useRef<CarouselHandle>(null)
  const [count] = useState(4)

  return (
    <div className="flex w-100 flex-col gap-4">
      <Carousel aria-label="Product photos" handleRef={handle}>
        {slides}
      </Carousel>
      <div className="flex gap-2">
        {Array.from({ length: count }, (_, index) => (
          <Button
            key={index}
            appearance="secondary"
            size="small"
            onClick={() => handle.current?.scrollTo(index)}
          >
            {`Go to ${index + 1}`}
          </Button>
        ))}
      </div>
    </div>
  )
}

/**
 * A product gallery: one photo at a time, dots and arrows below, and a row of
 * jump buttons wired to the imperative handle.
 *
 * `aria-label` names what is inside rather than the component — "Product photos",
 * not "Carousel" — which is what a screen reader announces along with the role
 * description. It is required by the types for exactly that reason.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Gallery />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // Slide 1 to begin with, and no way back from it.
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Slide 1' })).toHaveAttribute(
        'aria-current',
        'true',
      ),
    )
    await expect(canvas.getByRole('button', { name: 'Previous slide' })).toBeDisabled()

    // The arrow advances the marked dot.
    await userEvent.click(canvas.getByRole('button', { name: 'Next slide' }))
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Slide 2' })).toHaveAttribute(
        'aria-current',
        'true',
      ),
    )
    await expect(canvas.getByRole('button', { name: 'Previous slide' })).toBeEnabled()

    // So does a dot, from anywhere to anywhere.
    await userEvent.click(canvas.getByRole('button', { name: 'Slide 4' }))
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Slide 4' })).toHaveAttribute(
        'aria-current',
        'true',
      ),
    )
    // And the far end disables the other arrow.
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Next slide' })).toBeDisabled(),
    )

    // The handle reaches the same track the dots do.
    await userEvent.click(canvas.getByRole('button', { name: 'Go to 1' }))
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Slide 1' })).toHaveAttribute(
        'aria-current',
        'true',
      ),
    )
  },
}

/**
 * The arrows and dots scroll with the track's own `scroll-behavior`, which is
 * smooth and drops to instant under reduced motion. A `behavior: 'smooth'`
 * passed to `scrollTo` would override that, so none is passed.
 */
export const ScrollBehavior: Story = {
  render: (args) => (
    <div className="w-100">
      <Carousel {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const calls: ScrollToOptions[] = []
    const original = Element.prototype.scrollTo
    Element.prototype.scrollTo = function (this: Element, ...args: unknown[]) {
      if (typeof args[0] === 'object' && args[0]) calls.push(args[0] as ScrollToOptions)
      return Reflect.apply(original, this, args)
    } as typeof Element.prototype.scrollTo
    try {
      await userEvent.click(within(canvasElement).getByRole('button', { name: 'Next slide' }))
      await expect(calls.length).toBeGreaterThan(0)
      await expect(calls.every((options) => options.behavior === undefined)).toBe(true)
    } finally {
      Element.prototype.scrollTo = original
    }
  },
}
