import { useState } from 'react'
import { TrendingUp } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { Gauge } from './Gauge'
import { gaugeData } from '../Chart/sample-data'
import { Badge } from '../Badge'
import { onSurface } from '../Chart/story-surface'
import { sentiment } from '../Chart'
import { Text } from '../Text'

/**
 * **Gauge**: how far along.
 *
 * Import it as the examples below do, `import { Gauge } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Gauge`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/gauge` and import it from
 * `@/components/Gauge`.
 *
 * **Do**
 *
 * - Use it for how far along one thing is: a budget spent, a quota filled, a score out of a
 *   maximum.
 * - Give what is left a row of its own. The slices always fill the arch, so without it any amount
 *   draws as full.
 * - Put the figure in `center`. It sits under the arch, where the eye lands first.
 *
 * **Don't**
 *
 * - Don't use it to compare parts. Half a circle gives every slice half the arc a Donut would.
 * - Don't use it for a task that is still running. A Progress Bar announces its value and can say
 *   that the end isn't known.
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
 * Why each rule holds, and the decisions behind the props, are in `src/components/Gauge/CLAUDE.md`.
 *
 * @summary how far along
 */
const meta = {
  title: 'Data Viz/Gauge',
  component: Gauge,
  argTypes: {
    legend: { control: 'inline-radio', options: ['horizontal', 'vertical', false] },
    interactiveLegend: { control: 'boolean' },
    height: { control: { type: 'range', min: 120, max: 360, step: 20 } },
  },
  args: {
    data: gaugeData(),
    nameKey: 'stage',
    valueKey: 'amount',
    label: 'Quarterly target by stage',
    legend: 'horizontal',
    height: 200,
  },
  decorators: [onSurface],
} satisfies Meta<typeof Gauge>

export default meta
type Story = StoryObj<typeof meta>

/**
 * A donut folded into a half circle, with a thinner ring — 80% inner radius
 * against the donut's 72%, which is Figma's number.
 *
 * The same band stretched over half the sweep reads much heavier, so a gauge at
 * the donut's ratio looks like an arch rather than a gauge, and it crowds the
 * figure underneath.
 */
export const Playground: Story = {
  parameters: { surfaceWidth: 'w-100' },
  render: (args) => <Gauge {...args} />,
}

/**
 * The figure under the arch, which is the whole reason this is a separate
 * component rather than a `Donut` prop.
 *
 * Folding a donut in half turns the hole into a **shelf**: the arc's center sits
 * at the bottom edge, so the free space is the lower half of the box rather than
 * the middle of it. A donut centers its content; a gauge tucks it under. Those
 * are different components pretending to be one prop.
 */
export const WithMetric: Story = {
  parameters: { surfaceWidth: 'w-100' },
  render: (args) => (
    <Gauge
      {...args}
      center={
        <>
          <Text render={<span />} size="sm" color="subtle">Quarterly target</Text>
          <span className="flex items-center gap-2">
            <Text render={<span />} size="2xl" weight="bold" color="emphasized" mono className="tabular-nums">1,234</Text>
            <Badge color="green" startIcon={TrendingUp}>
              8%
            </Badge>
          </span>
        </>
      }
    />
  ),
}

/** The interactive legend works here too — see `Donut` for what it guarantees. */
export const InteractiveLegend: Story = {
  args: { interactiveLegend: true },
  parameters: { surfaceWidth: 'w-100' },
  render: (args) => <Gauge {...args} />,
}

/**
 * A slice that opens something — `onSliceClick`, the same three ways in as
 * `Donut`'s: click a slice; tab to the gauge and walk it with the arrow keys,
 * Home and End, then press Enter; or a screen reader's button in the hidden
 * table.
 */
export const SliceClick: Story = {
  render: function Render(args) {
    const [opened, setOpened] = useState<string>()
    return (
      <div className="flex flex-col gap-4">
        <Gauge {...args} onSliceClick={({ name, index }) => setOpened(`${name} (row ${index})`)} />
        <Text role="status" size="sm" color="subtle">
          {opened ? `Opened ${opened}` : 'Click a slice'}
        </Text>
      </div>
    )
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')

    await step('a click on a slice opens it', async () => {
      // Hover first and let the active shape render, then click the slice that
      // is there now. A click that moves and presses at once is lost under
      // load: Recharts re-renders the hovered sector between mousedown and
      // mouseup, and the browser fires no click.
      const slice = () => canvasElement.querySelectorAll('.recharts-pie-sector')[1]!
      await userEvent.hover(slice())
      await waitFor(() => expect(canvasElement.querySelector('.recharts-tooltip-wrapper')).toHaveTextContent('In progress'))
      await userEvent.click(slice())
      await waitFor(() => expect(status).toHaveTextContent('Opened In progress (row 1)'))
    })

    await step('End, then Enter, opens the last slice', async () => {
      canvasElement.querySelector<SVGElement>('.recharts-surface')!.focus()
      await userEvent.keyboard('{End}')
      await waitFor(() => expect(canvasElement.querySelector('.recharts-tooltip-wrapper')).toHaveTextContent('Remaining'))
      await userEvent.keyboard('{Enter}')
      await waitFor(() => expect(status).toHaveTextContent('Opened Remaining (row 2)'))
    })

    await step('the hidden table has a button per slice', async () => {
      await userEvent.click(within(canvasElement.querySelector('table')!).getByRole('button', { name: 'Committed' }))
      await waitFor(() => expect(status).toHaveTextContent('Opened Committed (row 0)'))
    })
  },
}

const SENTIMENT = [
  { tone: 'Positive', mentions: 612, color: sentiment.positive },
  { tone: 'Neutral', mentions: 431, color: sentiment.neutral },
  { tone: 'Negative', mentions: 188, color: sentiment.negative },
]

/**
 * `colorKey` names the property holding a slice's own color, for categories
 * that are a scale with colors of their own. Sentiment is the case: Positive
 * is green because it is positive, not because it came first. The legend
 * follows, because the slices and the swatches both read the series.
 */
export const Sentiment: Story = {
  args: {
    data: SENTIMENT,
    nameKey: 'tone',
    valueKey: 'mentions',
    colorKey: 'color',
    label: 'Brand sentiment this week',
  },
  play: async ({ canvasElement }) => {
    // Each slice is painted with its row's token, in the data's order.
    const fills = [...canvasElement.querySelectorAll('.recharts-pie-sector path')].map((p) => p.getAttribute('fill'))
    await expect(fills).toEqual([sentiment.positive, sentiment.neutral, sentiment.negative])
    // The legend's swatches follow the slices, since both read the series.
    const swatches = [...canvasElement.querySelectorAll('svg rect[fill^="var(--data-viz-sentiment"]')]
    await expect(swatches.map((r) => r.getAttribute('fill'))).toEqual([sentiment.positive, sentiment.neutral, sentiment.negative])
  },
}
