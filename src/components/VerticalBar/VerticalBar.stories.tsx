import type { Meta, StoryObj } from '@storybook/react-vite'

import { VerticalBar } from './VerticalBar'
import { dailyData, monthlyData } from '../Chart/sample-data'
import { onSurface } from '../Chart/story-surface'

const SERIES = [
  { key: 'conversions', label: 'Conversions' },
  { key: 'signups', label: 'Signups' },
  { key: 'sessions', label: 'Sessions' },
]

/**
 * **VerticalBar**: how much, per category.
 *
 * Import it as the examples below do, `import { VerticalBar } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../VerticalBar`) instead, because the index imports every
 * component. In another project, install it with `npx shadcn@latest add @yads/vertical-bar` and
 * import it from `@/components/VerticalBar`.
 *
 * **Do**
 *
 * - Use it for an amount per period, or per category with a short name. A name that needs room
 *   wants a Horizontal Bar.
 * - Set `stacked` only when the parts add up to a real total. The tooltip gains a Total row with
 *   it.
 * - Turn on `accessibilityOverlay` when a series is yellow, or another color that is hard to find
 *   on the page. It outlines every bar.
 *
 * **Don't**
 *
 * - Don't stack to save width. Stacking invents a total, and the reader will try to read it.
 * - Don't group more than a few series. They all share one category's width, so every series added
 *   makes every bar thinner.
 *
 * The data-viz family's rules apply too, from Chart's record.
 *
 * **Do**
 *
 * - Pick the chart by the question. Change over time is a line or an area, amounts per category a
 *   bar — on its side when the category names need the room — parts of one whole a donut, two
 *   measures against each other a scatter.
 * - Keep the legend on, even for one series. The swatch is what says which color and shape mean the
 *   thing the title names.
 * - Keep every series in the order the data was given. Color and marker come from position, which
 *   is what lets two charts on one dashboard agree.
 * - Put a chart inside a Content Block. The block owns the title and the overflow menu; the chart
 *   owns the plot.
 * - Give every chart a label that says what it shows, as a sentence. It is the accessible name and
 *   the hidden table's caption.
 *
 * **Don't**
 *
 * - Don't put more than twelve series on one chart. Past twelve the scale returns gray on purpose;
 *   group, facet or filter instead.
 * - Don't color text in the series color. Identity comes from the swatch beside it, and three of
 *   the twelve hues are illegible as text.
 * - Don't add a target as a series. A benchmark takes the neutral gray and a dashed line, and no
 *   categorical slot.
 * - Don't dash a gridline. A dashed line means a projection or a benchmark, and it has to stay the
 *   only dashed thing on the plot.
 * - Don't animate a chart. Motion comes from the tokens, not from the chart library.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/VerticalBar/CLAUDE.md`.
 *
 * @summary how much, per category
 */
const meta = {
  title: 'Data Viz/VerticalBar',
  component: VerticalBar,
  argTypes: {
    stacked: { control: 'boolean' },
    showTotal: { control: 'boolean' },
    accessibilityOverlay: { control: 'boolean' },
    legend: { control: 'inline-radio', options: ['horizontal', 'vertical', false] },
    yLines: { control: { type: 'range', min: 2, max: 8, step: 1 } },
    height: { control: { type: 'range', min: 120, max: 480, step: 20 } },
  },
  args: {
    data: dailyData(31),
    xKey: 'date',
    series: SERIES,
    label: 'Sessions, signups and conversions over 31 days',
    stacked: true,
    yLines: 5,
    legend: 'horizontal',
    height: 280,
  },
  decorators: [onSurface],
} satisfies Meta<typeof VerticalBar>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Figma's chart: three series stacked, every segment rounded on all four corners
 * with a 1px gap between them.
 *
 * That gap is the whole reason the segments go through a custom shape — Recharts
 * stacks flush and has no notion of one. Hover a column to see the Total row,
 * which appears because the chart is stacked.
 */
export const Playground: Story = {}

/**
 * Stacked against grouped — and the reason `stacked` defaults to **false**.
 *
 * Stacking asserts that the parts sum to a meaningful whole. When they do, it is
 * the better chart: one column per category, and the total is readable at a
 * glance. When they do not, it invents a number the reader will try to read
 * anyway. Grouped makes no such claim, which is why it is the default and
 * stacking is something the caller opts into.
 */
export const StackedAndGrouped: Story = {
  render: (args) => (
    <div className="flex max-w-4xl flex-col gap-8">
      <figure className="flex flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">stacked — the parts sum to something</figcaption>
        <VerticalBar {...args} stacked data={dailyData(14)} height={220} />
      </figure>
      <figure className="flex flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">grouped — the default; no total claimed</figcaption>
        <VerticalBar {...args} stacked={false} data={dailyData(14)} height={220} />
      </figure>
    </div>
  ),
}

/**
 * One series — Figma's "Single" bar type, which needs no prop of its own.
 *
 * "Single" and "Group" are the same drawing; they differ only in how many series
 * there are, which the `series` array already says. Figma needs three variants
 * because a component cannot count its own children.
 */
export const SingleSeries: Story = {
  args: {
    data: monthlyData(),
    series: [{ key: 'sessions', label: 'Sessions' }],
    label: 'Sessions over 12 months',
    stacked: false,
  },
}

/**
 * The radius clamping, which matters more than it sounds.
 *
 * A 4px radius on a 5px-tall segment is a lozenge, and on a 2px one the arcs
 * overlap and SVG draws something arbitrary. A stacked chart produces short
 * segments constantly — any small category — so the radius is clamped to half
 * the smaller dimension. This story stacks ten series to force the case.
 */
export const ShortSegments: Story = {
  render: (args) => {
    const series = Array.from({ length: 10 }, (_, i) => ({
      key: `s${i}`,
      label: `Dataset ${i + 1}`,
    }))
    const data = Array.from({ length: 12 }, (_, row) => {
      const entry: Record<string, unknown> = {
        date: new Date(Date.UTC(2026, row, 1)).toISOString(),
      }
      for (let i = 0; i < 10; i++) entry[`s${i}`] = 20 + ((row * 7 + i * 13) % 60)
      return entry
    })
    return <VerticalBar {...args} stacked data={data} series={series} label="Ten stacked series" height={300} />
  },
}

/**
 * `accessibilityOverlay`, the sanctioned mitigation for the three categorical
 * colors that fall short of 3:1 on the light canvas.
 *
 * Yellow (`04`) at 1.74:1 is the structural one: as a thin line it is nearly
 * invisible, and as a large flat fill it is hard to find against the surface.
 * The root `CLAUDE.md` records those three as a known, accepted, parked state —
 * this is the way to handle a chart that needs them, not a reason to change a
 * token.
 */
export const AccessibilityBorder: Story = {
  render: (args) => {
    const series = Array.from({ length: 5 }, (_, i) => ({ key: `s${i}`, label: `Dataset ${i + 1}` }))
    const data = Array.from({ length: 8 }, (_, row) => {
      const entry: Record<string, unknown> = { name: `Cat ${row + 1}` }
      for (let i = 0; i < 5; i++) entry[`s${i}`] = 40 + ((row * 11 + i * 17) % 70)
      return entry
    })
    return (
      <div className="flex max-w-4xl flex-col gap-8">
        <figure className="flex flex-col gap-2">
          <figcaption className="text-content-subtle font-mono text-sm">off — the default</figcaption>
          <VerticalBar {...args} data={data} series={series} xKey="name" label="Without border" height={200} />
        </figure>
        <figure className="flex flex-col gap-2">
          <figcaption className="text-content-subtle font-mono text-sm">on</figcaption>
          <VerticalBar
            {...args}
            accessibilityOverlay
            data={data}
            series={series}
            xKey="name"
            label="With border"
            height={200}
          />
        </figure>
      </div>
    )
  },
}
