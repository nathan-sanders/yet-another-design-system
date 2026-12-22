import type { Meta, StoryObj } from '@storybook/react-vite'

import { Radar } from './Radar'
import { radarData } from '../Chart/sample-data'
import { onSurface } from '../Chart/story-surface'

const SERIES = [
  { key: 'modelA', label: 'Model A' },
  { key: 'modelB', label: 'Model B' },
  { key: 'modelC', label: 'Model C' },
]

/**
 * **Radar**: several series across a few dimensions.
 *
 * Import it as the examples below do, `import { Radar } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Radar`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/radar` and import it from
 * `@/components/Radar`.
 *
 * **Do**
 *
 * - Use it to compare the shape of a few series across the same five or six dimensions.
 * - Put every dimension on the same scale. They share one, so a dimension counted in thousands
 *   flattens one scored out of ten.
 * - Leave `showScale` off unless the numbers matter. The shape is the message, and the scale runs
 *   through the middle of it.
 *
 * **Don't**
 *
 * - Don't go past about four series. The shapes overlap in every direction, and it turns into a
 *   knot.
 * - Don't go past about eight dimensions. The outline approaches a circle, and the dimensions stop
 *   being distinguishable.
 * - Don't use it when exact values are the point. Use a Horizontal Bar, where every value starts
 *   from one baseline.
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
 * Why each rule holds, and the decisions behind the props, are in `src/components/Radar/CLAUDE.md`.
 *
 * @summary several series across a few dimensions
 */
const meta = {
  title: 'Data Viz/Radar',
  component: Radar,
  argTypes: {
    showScale: { control: 'boolean' },
    legend: { control: 'inline-radio', options: ['horizontal', 'vertical', false] },
    interactiveLegend: { control: 'boolean' },
    height: { control: { type: 'range', min: 200, max: 520, step: 20 } },
  },
  args: {
    data: radarData(5),
    axisKey: 'dimension',
    series: SERIES,
    label: 'Three models compared across five dimensions',
    showScale: false,
    legend: 'horizontal',
    height: 340,
  },
  decorators: [onSurface],
} satisfies Meta<typeof Radar>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Figma's pentagon grid: five concentric rings in `Surface/Border`, with the
 * outermost in `Surface/Border Emphasized` — the same gridline-versus-baseline
 * distinction the cartesian charts make.
 *
 * That emphasis takes two elements. Recharts' `PolarGrid` paints every ring one
 * color, so the heavier boundary comes from `PolarAngleAxis`'s own `axisLine`
 * drawn as a polygon over the top.
 */
export const Playground: Story = {
  parameters: { surfaceWidth: 'w-100' },
  render: (args) => <Radar {...args} />,
}

/**
 * Five points and six — Figma's `_Radar Grid` offers exactly these two, and the
 * range is honest rather than arbitrary. Past about eight axes the polygon
 * approximates a circle and the dimensions stop being distinguishable.
 */
export const Points: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-8">
      <figure className="flex w-100 flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">5 points</figcaption>
        <Radar {...args} data={radarData(5)} />
      </figure>
      <figure className="flex w-100 flex-col gap-2">
        <figcaption className="text-content-subtle font-mono text-sm">6 points</figcaption>
        <Radar {...args} data={radarData(6)} label="Three models compared across six dimensions" />
      </figure>
    </div>
  ),
}

/**
 * `showScale` — Figma's `Polar Axis` boolean.
 *
 * Off by default: on a radar the *shape* is the message, and a ladder of numbers
 * running through the middle competes with the shapes for exactly the space they
 * need. Turn it on when a reader has to read values off the chart rather than
 * compare outlines.
 */
export const WithScale: Story = {
  args: { showScale: true },
  parameters: { surfaceWidth: 'w-100' },
  render: (args) => <Radar {...args} />,
}

/**
 * Why radar areas are translucent where `AreaSeries`'s `solid` fill is opaque.
 *
 * A cartesian area chart stacks front to back, so ordering the series largest
 * first keeps them all visible. A radar's shapes overlap in every direction at
 * once and **no paint order exists** that keeps them readable — translucency is
 * the only thing that works, which is also why a radar tolerates more
 * overlapping series than an area chart does.
 *
 * Figma sets `opacity: 0.4` on the whole area, fill and stroke alike. The
 * outline still reads stronger because the 2px stroke composites over the fill
 * beneath it, landing the edge near 0.64 while the interior stays at 0.4.
 */
export const Overlap: Story = {
  args: { interactiveLegend: true },
  parameters: { surfaceWidth: 'w-100' },
  render: (args) => <Radar {...args} />,
}
