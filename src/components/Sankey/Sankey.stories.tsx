import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'

import { Sankey } from './Sankey'
import { sankeyData } from '../Chart/sample-data'
import { onSurface } from '../Chart/story-surface'

const { nodes, flows } = sankeyData()

/**
 * **Sankey**: where a quantity went, stage to stage.
 *
 * Import it as the examples below do, `import { Sankey } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Sankey`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/sankey` and import it from
 * `@/components/Sankey`.
 *
 * **Do**
 *
 * - Use it for where a quantity went, from one stage to the next, such as a signup funnel.
 * - List the nodes in the order the colors and the legend should follow. The chart sets their
 *   vertical order itself, to keep crossings few.
 * - Keep the legend on where the chart can get narrow. A node's name is dropped when it has no
 *   room, and the legend still has it.
 *
 * **Don't**
 *
 * - Don't go past twelve nodes. Color runs out and the rest turn gray; group the small paths into
 *   Other first.
 * - Don't send a flow to its own node, or to one that isn't in `nodes`. Neither is drawn.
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
 * `src/components/Sankey/CLAUDE.md`.
 *
 * @summary where a quantity went, stage to stage
 */
const meta = {
  title: 'Data Viz/Sankey',
  component: Sankey,
  argTypes: {
    legend: { control: 'inline-radio', options: ['horizontal', 'vertical', false] },
    height: { control: { type: 'range', min: 200, max: 560, step: 20 } },
  },
  args: {
    nodes,
    flows,
    label: 'Signups by acquisition path',
    legend: 'horizontal',
    height: 320,
  },
  decorators: [onSurface],
} satisfies Meta<typeof Sankey>

export default meta
type Story = StoryObj<typeof meta>

/**
 * A ribbon takes the color of the node it **left**, not the one it arrives at.
 *
 * That is what makes the mix visible: `Trial` is fed by both Search and Social,
 * and the two ribbons arriving there stay different colors, so the proportion
 * each contributed can be read off the node rather than inferred from the
 * legend. Follow a color rightward and you are following where that source went.
 *
 * The ribbons are translucent for `Radar`'s reason rather than as a style — they
 * cross, and no paint order keeps crossing shapes all readable, so an overlap
 * simply reads darker.
 */
export const Playground: Story = {}

/**
 * The legend off, which is a reasonable thing to want here.
 *
 * The library's rule is that a legend stays on for every chart, with one escape
 * hatch: when something else already names the series. A Sankey's node labels do
 * exactly that, so this is the one chart where the hatch is the *expected* call
 * rather than an unusual one. It is still not the default, because a label that
 * will not fit is dropped, and a diagram narrow enough to drop them needs the
 * key back.
 */
export const NoLegend: Story = {
  args: { legend: false },
}

/**
 * Narrow, where the labels start dropping.
 *
 * A label with room on neither side is **dropped rather than clipped** — SVG
 * text neither wraps nor clips to a box, so a label that is merely narrowed runs
 * on over whatever is beside it. `TreeMap` found this first and its record has
 * the detail. Every name is still in the legend and in the hidden table.
 *
 * Four of six survive here. The plate is 16px wider than its text, so labels
 * start going about a column earlier than they used to — the first drops at
 * roughly 450px and only "Paid" is left by 256.
 */
export const Narrow: Story = {
  args: { legend: 'vertical' },
  parameters: { surfaceWidth: 'max-w-96' },
}

/**
 * Where it stops working.
 *
 * A Sankey is right for a few stages and a modest number of nodes. Past twelve
 * nodes the categorical scale has run out and `categorical()` starts returning
 * the placeholder gray by design — which is the honest answer, not a shortfall:
 * two flows sharing a color cannot be told apart, and a gray at least says so.
 * Past a few stages the ribbons cross into a knot whatever the opacity. Group
 * the small paths into an "Other" node before reaching for more color.
 */
export const TooManyNodes: Story = {
  args: {
    label: 'Signups by acquisition path, split too far',
    nodes: [
      ...nodes,
      { key: 'refund', label: 'Refunded' },
      { key: 'winback', label: 'Win-back' },
      { key: 'dormant', label: 'Dormant' },
      { key: 'reactivated', label: 'Reactivated' },
      { key: 'expired', label: 'Expired' },
      { key: 'archived', label: 'Archived' },
      { key: 'purged', label: 'Purged' },
    ],
    flows: [
      ...flows,
      { source: 'churned', target: 'refund', value: 900 },
      { source: 'churned', target: 'dormant', value: 1600 },
      { source: 'dormant', target: 'winback', value: 500 },
      { source: 'dormant', target: 'expired', value: 700 },
      { source: 'winback', target: 'reactivated', value: 300 },
      { source: 'expired', target: 'archived', value: 400 },
      { source: 'archived', target: 'purged', value: 200 },
    ],
    height: 440,
  },
}

/**
 * Every flow and every node, by keyboard. Tab to the diagram and the first
 * flow's tooltip shows; the arrows walk the flows, then the nodes, Home and End
 * go to either end, and it wraps — the same keys a donut's slices take.
 *
 * Recharts makes the diagram a tab stop on its own, but its arrows step through
 * an axis a sankey does not have, so before this the tab stop showed one flow
 * and went no further.
 */
export const Keyboard: Story = {
  play: async ({ canvasElement, step }) => {
    const surface = canvasElement.querySelector<SVGElement>('.recharts-surface')!
    const tooltip = () => canvasElement.querySelector('.recharts-tooltip-wrapper')
    const marks = () =>
      [...canvasElement.querySelectorAll<SVGElement>('[data-chart-mark]')].sort(
        (a, b) => Number(a.dataset.chartMarkOrder) - Number(b.dataset.chartMarkOrder),
      )
    const names = marks().map((mark) => mark.dataset.chartMark!)
    const { nodes, flows } = sankeyData()

    await step('every flow and every node is on the walk', async () => {
      await expect(names).toHaveLength(flows.length + nodes.length)
    })

    await step('the diagram is a tab stop, and focus shows the first flow', async () => {
      await userEvent.tab()
      await expect(document.activeElement).toBe(surface)
      await waitFor(() => expect(tooltip()).toHaveTextContent(names[0]!))
    })

    await step('the arrows walk the marks, and wrap', async () => {
      await userEvent.keyboard('{ArrowRight}')
      await waitFor(() => expect(tooltip()).toHaveTextContent(names[1]!))
      await userEvent.keyboard('{End}')
      await waitFor(() => expect(tooltip()).toHaveTextContent(names.at(-1)!))
      await userEvent.keyboard('{ArrowDown}')
      await waitFor(() => expect(tooltip()).toHaveTextContent(names[0]!))
    })

    await step('the tooltip goes when focus leaves', async () => {
      await userEvent.tab()
      await waitFor(() => expect(tooltip()?.textContent ?? '').toBe(''))
    })
  },
}
