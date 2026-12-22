import type { Meta, StoryObj } from '@storybook/react-vite'

import { Radial } from './Radial'
import { radialData } from '../Chart/sample-data'
import { onSurface } from '../Chart/story-surface'
import { Text } from '../Text'

const DATA = radialData(5)

/**
 * **Radial**: how much, per category, on a common scale.
 *
 * Import it as the examples below do, `import { Radial } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Radial`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/radial` and import it from
 * `@/components/Radial`.
 *
 * **Do**
 *
 * - Keep the full-sweep track behind every ring, so values stay comparable from the inner ring to
 *   the outer one.
 * - Write `label` as a sentence. It becomes the chart's accessible name.
 *
 * **Don't**
 *
 * - Don't use it for parts of a whole. The rings don't add up to anything, so use Donut.
 * - Don't leave `max` out when there is a real target. The outer ring then fills by definition and
 *   reads as done.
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
 * `src/components/Radial/CLAUDE.md`.
 *
 * @summary how much, per category, on a common scale
 */
const meta = {
  title: 'Data Viz/Radial',
  component: Radial,
  argTypes: {
    legend: { control: 'inline-radio', options: ['horizontal', 'vertical', false] },
    interactiveLegend: { control: 'boolean' },
    height: { control: { type: 'range', min: 160, max: 480, step: 20 } },
    max: { control: { type: 'number' } },
    valueLabel: { control: 'text' },
  },
  args: {
    data: DATA,
    nameKey: 'team',
    valueKey: 'complete',
    label: 'Rollout completion by team',
    valueLabel: 'Complete',
    max: 100,
    legend: 'horizontal',
    interactiveLegend: false,
    height: 280,
  },
  decorators: [onSurface],
} satisfies Meta<typeof Radial>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Figma's radial: five rings starting at twelve o'clock and running clockwise,
 * each over a full-sweep track in the placeholder gray.
 *
 * The track is the part that makes the form honest. A radial bar's length is an
 * *angle*, and the same angle covers less ink at a small radius than at a large
 * one — so without a band showing each ring's full extent, an inner ring reads
 * as smaller than an outer ring holding exactly the same value.
 *
 * Hover a ring to see the highlight: a 1px outline in
 * `Data Viz/Utility/Accessibility Overlay`, which is the same token and the same
 * weight the line and area charts mark the pointer with. Nothing about the
 * ring's geometry moves — on a chart whose encoding is size, growing what you
 * point at makes pointing look like it changed the value.
 */
export const Playground: Story = {}

/**
 * `max` is the one prop `Donut` and `Gauge` do not need.
 *
 * Those two are parts of a whole, so their own sum is the scale. A radial bar's
 * rings are independent values against a shared ceiling, and here that ceiling
 * is 100% whatever the largest team happens to have reached. Leaving `max`
 * unset instead pins the scale to the largest value present, which fills the
 * outermost ring — right when there is no external target, and misleading when
 * there is.
 */
export const ScaledToTheData: Story = {
  args: { max: undefined, label: 'Rollout completion by team, scaled to the data' },
}

/**
 * The hole is where a headline figure goes, through `ChartContainer`'s `overlay`
 * — a sibling of the `role="img"` plot rather than SVG text inside it, so unlike
 * a number drawn into the chart it is something a screen reader can reach.
 */
export const WithCenter: Story = {
  args: {
    center: (
      <>
        <Text render={<span />} size="sm" color="subtle">Average</Text>
        <Text render={<span />} size="3xl" weight="semibold" color="emphasized">64%</Text>
      </>
    ),
  },
}

/**
 * Click a ring's key to switch it off.
 *
 * Two things are worth watching. The survivors keep the colors they already had
 * — color is assigned over the full series list and hiding is a filter applied
 * afterwards — and the remaining rings *thicken* to fill the space rather than
 * leaving a hole where the hidden one was, because the band count is what the
 * geometry is derived from.
 */
export const InteractiveLegend: Story = {
  args: { interactiveLegend: true },
}

/** A vertical legend beside the rings, which is what a long list wants. */
export const VerticalLegend: Story = {
  args: { legend: 'vertical', interactiveLegend: true },
}

/**
 * Where it stops working.
 *
 * At eight rings the bands are thin enough that the color is hard to match
 * against the legend, and the innermost arcs are short enough that comparing
 * them is guesswork. `HorizontalBar` stays readable at any count and puts every
 * named row on one baseline; reach for it when the exact comparison is the point
 * rather than the shape.
 */
export const TooManyRings: Story = {
  args: { data: radialData(8), label: 'Rollout completion by team, eight rings' },
}
