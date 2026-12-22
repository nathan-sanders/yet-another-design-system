import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'

import { TreeMap } from './TreeMap'
import { treeMapData } from '../Chart/sample-data'
import { onSurface } from '../Chart/story-surface'

/**
 * **TreeMap**: parts of a whole, past a donut's limit.
 *
 * Import it as the examples below do, `import { TreeMap } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../TreeMap`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/tree-map` and import it from
 * `@/components/TreeMap`.
 *
 * **Do**
 *
 * - Use it for parts of a whole when there are too many for a Donut and a few of them dominate.
 * - Group the tiles by what the color should say. A group shares one hue, and the legend names the
 *   groups.
 * - Keep tile names short. A name that doesn't fit its tile is dropped, and stays in the tooltip
 *   and the hidden table.
 *
 * **Don't**
 *
 * - Don't use it when two close values have to be told apart. Areas are harder to compare than
 *   lengths; use a Horizontal Bar.
 * - Don't turn the legend off. The tiles carry their own names, and nothing else on the chart names
 *   the groups.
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
 * `src/components/TreeMap/CLAUDE.md`.
 *
 * @summary parts of a whole, past a donut's limit
 */
const meta = {
  title: 'Data Viz/TreeMap',
  component: TreeMap,
  argTypes: {
    legend: { control: 'inline-radio', options: ['horizontal', 'vertical', false] },
    showValues: { control: 'boolean' },
    height: { control: { type: 'range', min: 200, max: 520, step: 20 } },
  },
  args: {
    groups: treeMapData(),
    label: 'Sessions by channel',
    legend: 'horizontal',
    showValues: false,
    height: 320,
  },
  decorators: [onSurface],
} satisfies Meta<typeof TreeMap>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Figma's chart: three groups, each a block of tiles in one color.
 *
 * **Color belongs to the group, not the tile.** That is what lets a treemap
 * show eleven rectangles with three colors — and it is why this form keeps
 * working where a donut stops: past about six slices a donut's small arcs are
 * unreadable, while a treemap's small rectangles are merely small.
 */
export const Playground: Story = {}

/**
 * The only chart in the library whose marks carry their own text.
 *
 * Every other one keeps text outside the data, because several of the twelve
 * categorical hues are illegible underneath it. A treemap has nowhere else to
 * put a label, so Figma solves it with a **plate** — a translucent panel using
 * `Data Viz/Utility/Accessibility Overlay` at its own 55%.
 *
 * That token's first job is outlining a mark that cannot separate from its
 * ground. This is a second, and it works for the same reason: it is the neutral
 * at 55%, and it flips with the theme, so `content-inverse` is the right text
 * color in both. Switch to dark in the toolbar and watch the plate invert.
 */
export const WithValues: Story = {
  args: { showValues: true },
}

/**
 * Small tiles lose their label rather than clipping it.
 *
 * A label cut off by its own tile is worse than no label, and the value is still
 * in the tooltip and the accessibility table either way. This story has a long
 * tail of small channels to force the case.
 */
export const LongTail: Story = {
  args: {
    groups: [
      {
        key: 'organic',
        label: 'Organic',
        tiles: [
          { name: 'Search', value: 5200 },
          { name: 'Direct', value: 900 },
          { name: 'Referral', value: 220 },
          { name: 'Email', value: 110 },
          { name: 'Feed', value: 60 },
        ],
      },
      {
        key: 'paid',
        label: 'Paid',
        tiles: [
          { name: 'Display', value: 1800 },
          { name: 'Video', value: 300 },
          { name: 'Retarget', value: 120 },
          { name: 'Affiliate', value: 70 },
        ],
      },
    ],
    label: 'Sessions by channel, with a long tail',
  },
}

/**
 * Every tile, by keyboard. Tab to the chart and the first tile's tooltip shows;
 * the arrows walk the tiles in the order they are drawn, group by group, Home
 * and End go to either end, and it wraps — the same keys a donut's slices take.
 * The chart wears the library's focus ring while it has focus.
 */
export const Keyboard: Story = {
  play: async ({ canvasElement, step }) => {
    const plot = canvasElement.querySelector<HTMLElement>('[role="img"]')!
    const tooltip = () => canvasElement.querySelector('.recharts-tooltip-wrapper')
    const tiles = [...canvasElement.querySelectorAll<SVGElement>('[data-chart-mark]')]
    const names = tiles.map((tile) => tile.dataset.chartMark)

    await step('the chart is a tab stop, and focus shows the first tile', async () => {
      await userEvent.tab()
      await expect(document.activeElement).toBe(plot)
      await expect(getComputedStyle(plot).boxShadow).not.toBe('none')
      await waitFor(() => expect(tooltip()).toHaveTextContent(names[0]!))
    })

    await step('the arrows walk the tiles, and wrap', async () => {
      await userEvent.keyboard('{ArrowRight}')
      await waitFor(() => expect(tooltip()).toHaveTextContent(names[1]!))
      await userEvent.keyboard('{End}')
      await waitFor(() => expect(tooltip()).toHaveTextContent(names.at(-1)!))
      await userEvent.keyboard('{ArrowRight}')
      await waitFor(() => expect(tooltip()).toHaveTextContent(names[0]!))
      await userEvent.keyboard('{ArrowLeft}')
      await waitFor(() => expect(tooltip()).toHaveTextContent(names.at(-1)!))
    })

    await step('every tile is on the walk', async () => {
      await expect(names).toHaveLength(treeMapData().flatMap((group) => group.tiles).length)
    })

    await step('the tooltip goes when focus leaves', async () => {
      await userEvent.tab()
      await waitFor(() => expect(tooltip()?.textContent ?? '').toBe(''))
    })
  },
}
