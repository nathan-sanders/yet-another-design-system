import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'

import { HeatMap } from './HeatMap'
import { heatMapData } from '../Chart/sample-data'
import { onSurface } from '../Chart/story-surface'

const DATA = heatMapData()

/**
 * **HeatMap**: how much, across two dimensions.
 *
 * Import it as the examples below do, `import { HeatMap } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../HeatMap`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/heat-map` and import it from
 * `@/components/HeatMap`.
 *
 * **Do**
 *
 * - Use it for how much across two dimensions at once, such as day by hour.
 * - Pass `null` for a cell with no measurement. It is drawn as a gap, where a zero would claim that
 *   something was measured.
 * - Set the same `min` and `max` on two heat maps that will be compared. Each one otherwise scales
 *   its color to its own data.
 * - Use `columnLabelEvery` when the columns are narrow. The tooltip and the hidden table keep every
 *   name.
 *
 * **Don't**
 *
 * - Don't use it for kinds of thing. Color here is one hue getting stronger, which says more or
 *   less and never which.
 * - Don't use it when exact values are the point. Color gives the pattern, and the number is only
 *   in the tooltip and the hidden table.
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
 * `src/components/HeatMap/CLAUDE.md`.
 *
 * @summary how much, across two dimensions
 */
const meta = {
  title: 'Data Viz/HeatMap',
  component: HeatMap,
  argTypes: {
    scale: { control: 'inline-radio', options: ['a', 'b', 'c'] },
    cellHeight: { control: { type: 'range', min: 16, max: 56, step: 4 } },
    columnLabelEvery: { control: { type: 'number', min: 1, max: 12, step: 1 } },
  },
  args: {
    rows: DATA.rows,
    columns: DATA.columns,
    values: DATA.values,
    label: 'Sessions by day of week and hour',
    valueLabel: 'Sessions',
    scale: 'a',
    cellHeight: 32,
  },
  decorators: [onSurface],
} satisfies Meta<typeof HeatMap>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Figma's chart: a week by hour, with the gradient legend above it.
 *
 * That legend is `ChartLegend type="gradient"`, built in PR 1 and used here for
 * the first time — a continuous key for a continuous scale. Hover any cell for
 * its exact value; without that, a cell shows a color and nothing else.
 *
 * Note the empty cells. Figma draws nothing where there is no data, and so does
 * this: painting a missing value with the lightest step would claim a
 * measurement of "almost none" where there was no measurement at all.
 */
export const Playground: Story = {}

/**
 * The three sequential ramps.
 *
 * All three encode **magnitude** — one hue getting darker. The twelve
 * categorical colors would be wrong here whatever they looked like: they say
 * two things are different *kinds*, and 9am and 10am are the same kind of thing
 * in different amounts.
 */
export const Scales: Story = {
  render: (args) => (
    <div className="flex flex-col gap-8">
      {(['a', 'b', 'c'] as const).map((scale) => (
        <figure key={scale} className="flex flex-col gap-2">
          <figcaption className="text-content-subtle font-mono text-sm">scale {scale}</figcaption>
          <HeatMap {...args} scale={scale} cellHeight={24} />
        </figure>
      ))}
    </div>
  ),
}

/**
 * A small grid, and why the domain is computed once over the whole chart.
 *
 * Scaling per row would make every row's darkest cell equally dark and destroy
 * the comparison the chart exists for — the most common way a heat map is made
 * meaningless. `min` and `max` are the escape hatch, for holding the scale still
 * across two charts that have to be compared.
 */
export const SmallGrid: Story = {
  args: {
    rows: ['Q1', 'Q2', 'Q3', 'Q4'],
    columns: ['North', 'South', 'East', 'West'],
    values: [
      [120, 340, 210, 90],
      [180, 420, 260, 140],
      [210, 380, 300, null],
      [160, 460, 240, 110],
    ],
    label: 'Revenue by quarter and region',
    valueLabel: 'Revenue',
    cellHeight: 48,
    legend: { start: 'Quiet', end: 'Busy' },
  },
}

/**
 * Twenty-four hours in a card, labeled every fourth hour.
 *
 * At this width a column is about 12px, so labeling all 24 cut each one to its
 * cell and the axis read "1, 1, 1, 2…". `columnLabelEvery={4}` draws 12AM, 4, 8,
 * 12PM, 4, 8, as Figma's narrow card does, each centered on its own column and
 * free to run past it into the unlabeled ones beside it.
 *
 * The other 18 names are not gone: hover the 1am column and the tooltip still
 * says "1", and the hidden table keeps every column. The rule under the grid is
 * Figma's baseline, drawn at every width.
 */
export const EveryFourthHour: Story = {
  args: {
    label: 'Engagement by day of the week and hour of the day',
    valueLabel: 'Engagements',
    cellHeight: 34,
    columnLabelEvery: 4,
    legend: { start: 'Fewer', end: 'More' },
  },
  parameters: { surfaceWidth: 'w-96' },
  play: async ({ canvasElement, step }) => {
    const grid = canvasElement.querySelector<HTMLElement>('[data-testid="heat-map-grid"]')!
    const strip = canvasElement.querySelector<HTMLElement>(
      '[data-testid="heat-map-column-labels"]',
    )!

    await step('every fourth column is labeled, in full', async () => {
      const drawn = [...strip.querySelectorAll<HTMLElement>(':scope > span > span')]
      await expect(drawn.map((label) => label.textContent)).toEqual([
        '12AM',
        '4',
        '8',
        '12PM',
        '4',
        '8',
      ])
      // Untruncated: the label is wider than its ~12px column and not clipped to it.
      const twelve = drawn[0]!
      await expect(twelve.getBoundingClientRect().width).toBeGreaterThan(
        twelve.parentElement!.getBoundingClientRect().width,
      )
      await expect(getComputedStyle(twelve).textOverflow).not.toBe('ellipsis')
    })

    await step('each label is centered on its column', async () => {
      const cells = [...strip.children] as HTMLElement[]
      for (const c of [0, 4, 8, 12, 16, 20]) {
        const cell = cells[c]!.getBoundingClientRect()
        const label = cells[c]!.firstElementChild!.getBoundingClientRect()
        await expect(
          Math.abs(label.left + label.width / 2 - (cell.left + cell.width / 2)),
        ).toBeLessThan(1)
      }
    })

    await step("the tooltip keeps an unlabeled column's name", async () => {
      // Row 2 (Tue), hour 10: the sample data's busiest stretch, never empty.
      const cell = grid.children[2 * 24 + 10] as HTMLElement
      await userEvent.hover(cell)
      await waitFor(() => expect(grid).toHaveTextContent('Tue · 10'))
    })

    await step('a baseline rule sits under the grid', async () => {
      const style = getComputedStyle(grid)
      await expect(style.borderBottomWidth).toBe('1px')
      await expect(style.borderBottomStyle).toBe('solid')
      await expect(style.paddingBottom).toBe('1px')
    })
  },
}

/**
 * Every value, by keyboard. Tab lands on one cell; the arrows move a cell at a
 * time, Home and End go to the ends of the row, and Ctrl+Home and Ctrl+End to
 * the corners of the grid. The focused cell wears the library's focus ring and
 * shows the same tooltip a pointer does.
 *
 * One tab stop for the whole grid, not 168: the grid is one control to Tab
 * past, as a calendar is. An empty cell takes focus too, and its ring around
 * nothing says "no data here" the way the gap does for a pointer.
 */
export const Keyboard: Story = {
  play: async ({ canvasElement, step }) => {
    const grid = canvasElement.querySelector<HTMLElement>('[data-testid="heat-map-grid"]')!
    const cells = [...grid.querySelectorAll<HTMLElement>('[data-heat-map-cell]')]
    const at = (row: number, column: number) => cells[row * 24 + column]!

    await step('the grid is one tab stop, on its first cell', async () => {
      await expect(cells.filter((cell) => cell.tabIndex === 0)).toHaveLength(1)
      await userEvent.tab()
      await expect(document.activeElement).toBe(at(0, 0))
    })

    await step('the arrows move focus, and the tooltip follows', async () => {
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      for (let i = 0; i < 10; i++) await userEvent.keyboard('{ArrowRight}')
      await expect(document.activeElement).toBe(at(2, 10))
      await waitFor(() => expect(grid).toHaveTextContent('Tue · 10'))
      await expect(getComputedStyle(at(2, 10)).boxShadow).not.toBe('none')
    })

    await step('Home and End go to the ends of the row', async () => {
      await userEvent.keyboard('{End}')
      await expect(document.activeElement).toBe(at(2, 23))
      await userEvent.keyboard('{Home}')
      await expect(document.activeElement).toBe(at(2, 0))
    })

    await step('Ctrl+End and Ctrl+Home go to the corners, and the edges stop', async () => {
      await userEvent.keyboard('{Control>}{End}{/Control}')
      await expect(document.activeElement).toBe(at(6, 23))
      await userEvent.keyboard('{ArrowDown}{ArrowRight}')
      await expect(document.activeElement).toBe(at(6, 23))
      await userEvent.keyboard('{Control>}{Home}{/Control}')
      await expect(document.activeElement).toBe(at(0, 0))
    })

    await step('Tab leaves the grid, and comes back to the cell it left', async () => {
      await userEvent.keyboard('{ArrowRight}')
      await userEvent.tab()
      await expect(grid.contains(document.activeElement)).toBe(false)
      await waitFor(() => expect(grid).not.toHaveTextContent('Sessions'))
      await userEvent.tab({ shift: true })
      await expect(document.activeElement).toBe(at(0, 1))
    })
  },
}
