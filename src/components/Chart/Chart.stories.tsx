import type { Meta, StoryObj } from '@storybook/react-vite'

import { ChartContainer } from './ChartContainer'
import { ChartSwatch, type ChartSwatchShape } from './Swatch'
import { ChartLegend } from './ChartLegend'
import { ChartTooltip } from './ChartTooltip'
import { categorical, categoricalScale } from './palette'
import { chartMarkers } from './shapes'
import { onSurface } from './story-surface'
import { Text } from '../Text'

/*
 * The pieces every chart is made of: the swatch that stands for a series, the
 * legend that names them, and the tooltip that gives the exact numbers.
 *
 * These are shown on their own because they are shared — a change here lands in
 * every chart in the library at once, so it is worth being able to look at them
 * without a chart around them.
 */
/**
 * **Chart**: the chrome every chart sits in.
 *
 * Import it as the examples below do, `import { ChartContainer } from 'yet-another-design-system'`.
 * In this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`.
 * Inside `src/`, import from the folder (`../Chart`) instead, because the index imports every
 * component. In another project, install it with `npx shadcn@latest add @yads/chart` and import it
 * from `@/components/Chart`.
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
 * Why each rule holds, and the decisions behind the props, are in `src/components/Chart/CLAUDE.md`.
 *
 * @summary the chrome every chart sits in
 */
const meta = {
  title: 'Data Viz/Chart',
  // Named so the Storybook manifest documents the parts' props; every story
  // here renders its own tree, so there is nothing for Controls to drive.
  component: ChartContainer,
  subcomponents: { ChartLegend, ChartTooltip, ChartSwatch },
  parameters: { controls: { disable: true } },
  decorators: [onSurface],
} satisfies Meta

export default meta
// Untyped: the stories render their own trees rather than ChartContainer's args.
type Story = StoryObj

const SHAPES: ChartSwatchShape[] = [...chartMarkers, 'colorSwatch', 'solidLine', 'dashedLine']

/**
 * All fourteen swatch styles, in the series color.
 *
 * The eleven markers draw a rule with a shape on it — the key for a line chart,
 * saying both the color and the point shape at once. `colorSwatch` is the key
 * for a chart made of areas (a donut slice, a bar), where there is no line to
 * echo. The two line styles are for a series drawn without points, and for
 * benchmarks.
 *
 * Note what happens under a hollow marker: the rule splits, because at this size
 * an outline shape is a genuine ring and a continuous rule would strike through
 * it.
 */
export const Swatches: Story = {
  render: () => (
    <div className="grid max-w-3xl grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
      {SHAPES.map((shape, i) => (
        <div key={shape} className="flex items-center gap-2">
          <ChartSwatch shape={shape} color={categorical(i % 12)} />
          <Text render={<span />} size="sm" color="subtle" mono>{shape}</Text>
        </div>
      ))}
    </div>
  ),
}

/**
 * The eleven markers with `line={false}` — the scatter's key.
 *
 * A marker swatch is a point on a line, and every chart whose points sit on
 * one keeps the line. A scatter's points sit on nothing, so its key is the
 * shape alone, centered in the same 24px box. `Scatter` sets this once through
 * `ChartContainer`'s `swatchLine`; nothing else needs to.
 */
export const MarkersWithoutLine: Story = {
  render: () => (
    <div className="grid max-w-3xl grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
      {chartMarkers.map((shape, i) => (
        <div key={shape} className="flex items-center gap-2">
          <ChartSwatch shape={shape} color={categorical(i % 12)} line={false} />
          <Text render={<span />} size="sm" color="subtle" mono>{shape}</Text>
        </div>
      ))}
    </div>
  ),
}

/** The twelve categorical colors, in the fixed order a chart assigns them. */
export const CategoricalScale: Story = {
  render: () => (
    <div className="flex max-w-3xl flex-wrap gap-3">
      {categoricalScale.map((color, i) => (
        <div key={color} className="flex items-center gap-2">
          <ChartSwatch shape="colorSwatch" color={color} />
          <Text render={<span />} size="sm" color="subtle" mono className="tabular-nums">
            {String(i + 1).padStart(2, '0')}
          </Text>
        </div>
      ))}
    </div>
  ),
}

const SERIES = [
  { key: 'sessions', label: 'Sessions' },
  { key: 'signups', label: 'Signups' },
  { key: 'conversions', label: 'Conversions' },
]

/** Twelve, to show where the categorical scale runs out and the legend says so. */
const MANY_SERIES = Array.from({ length: 12 }, (_, i) => ({
  key: `series-${i}`,
  label: `Dataset ${i + 1}`,
}))

/**
 * The four legend types.
 *
 * The two categorical ones name series. The two continuous ones label the ends
 * of a sequential ramp instead, because a magnitude scale has no categories to
 * name — `stepped` for a chart that paints in the ten discrete steps, `gradient`
 * for one that is genuinely continuous. Using the wrong one tells the reader
 * they can read a value between two steps when they cannot.
 */
export const Legends: Story = {
  render: () => (
    <div className="flex max-w-3xl flex-col gap-10">
      <figure className="flex flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">horizontal</figcaption>
        <ChartLegend type="horizontal" series={SERIES} />
      </figure>

      <figure className="flex flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">vertical</figcaption>
        <ChartLegend type="vertical" series={SERIES} />
      </figure>

      <figure className="flex flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">stepped</figcaption>
        <ChartLegend type="stepped" startLabel="Low" endLabel="High" />
      </figure>

      <figure className="flex flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">gradient</figcaption>
        <ChartLegend type="gradient" startLabel="Low" endLabel="High" />
      </figure>

      <figure className="flex flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">
          twelve series, capped at six — the rest collapse rather than repeat a color
        </figcaption>
        <ChartLegend type="horizontal" max={6} series={MANY_SERIES} />
      </figure>
    </div>
  ),
}

/**
 * The tooltip card, rendered outside a chart so it can be inspected at rest.
 *
 * Values are mono and tabular so a column of them aligns; names are the sans the
 * rest of the library uses. Neither wears the series color — identity comes
 * from the swatch beside the name, because several of the twelve hues are
 * illegible as text on the canvas.
 */
export const Tooltip: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-6">
      <ChartTooltip
        active
        series={SERIES}
        label="Jan 17"
        payload={[
          { dataKey: 'sessions', value: 1943 },
          { dataKey: 'signups', value: 1544 },
          { dataKey: 'conversions', value: 312 },
        ]}
      />

      <ChartTooltip
        active
        showTotal
        series={SERIES}
        label="Jan 17"
        payload={[
          { dataKey: 'sessions', value: 1943 },
          { dataKey: 'signups', value: 1544 },
          { dataKey: 'conversions', value: 312 },
        ]}
      />
    </div>
  ),
}
