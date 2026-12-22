import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Ellipsis } from 'lucide-react'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { Badge } from '../Badge'
import { Button } from '../Button'
import { Menu } from '../Menu'
import { ProgressBar } from '../ProgressBar'
import { Table } from './Table'
import { MIN_COLUMN_WIDTH, pixel, proportional } from './widths'
import { Text } from '../Text'
import { cn } from '../../lib/cn'
import { focusRing } from '../../lib/focus'
import { settled } from '../story-motion'

interface Row extends Record<string, unknown> {
  id: string
  name: string
  role: string
  region: string
  seats: number
  spend: string
  uptime: number
}

const rows: Row[] = [
  { id: '1', name: 'Alice Johnson', role: 'Engineer', region: 'Platform', seats: 30, spend: '$1.2M', uptime: 99.982 },
  { id: '2', name: 'Bob Smith', role: 'Designer', region: 'Product', seats: 25, spend: '$840K', uptime: 99.7 },
  { id: '3', name: 'Charlie Brown', role: 'Manager', region: 'Platform', seats: 5, spend: '$1.04M', uptime: 100 },
  { id: '4', name: 'Diana Prince', role: 'Engineer', region: 'Infrastructure', seats: 128, spend: '$96K', uptime: 98.4 },
]

const columns = [
  { key: 'name', header: 'Name' },
  { key: 'role', header: 'Role' },
  { key: 'seats', header: 'Seats' },
] as const

/*
  What a row's `:hover` rule paints, read from the stylesheet rather than from a
  hovered row. `userEvent.hover` dispatches pointer events but does not move a
  real cursor, so CSS `:hover` never matches inside a story — the limitation
  `ContextMenu`'s story records. The rules Tailwind emitted can still be read:
  the last flat `…:hover` rule whose selector, minus the `:hover`, matches the
  row is the one a real pointer gets (same specificity, so source order
  decides). Reading the rule and not the class name is what catches a class
  Tailwind never generated.
*/
function hoverFill(element: Element): string {
  let fill = ''
  const walk = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule && rule.selectorText.endsWith(':hover')) {
        const resting = rule.selectorText.slice(0, -':hover'.length)
        if (rule.style.backgroundColor && !resting.includes(':hover') && element.matches(resting)) {
          fill = rule.style.backgroundColor
        }
      }
      if ('cssRules' in rule) walk((rule as CSSGroupingRule).cssRules)
    }
  }
  for (const sheet of Array.from(document.styleSheets)) walk(sheet.cssRules)
  return fill
}

/** A color as the browser computes it, by painting a probe. Same serializer on both sides. */
function computed(color: string): string {
  const probe = document.createElement('div')
  probe.style.backgroundColor = color
  document.body.append(probe)
  const value = getComputedStyle(probe).backgroundColor
  probe.remove()
  return value
}

/*
  How light a fill actually looks, by painting it over the table's own surface
  and reading the pixel back. Comparing the color *strings* would not work: one
  of these is an opaque `oklch(...)` and another a translucent
  `oklab(... / 0.1)`, and the whole question is what they come to once
  composited.
*/
function lightness(color: string, surface: Element): number {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d')!
  context.fillStyle = getComputedStyle(surface).backgroundColor
  context.fillRect(0, 0, 1, 1)
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data
  return r + g + b
}

/**
 * **Table**: structured data in rows and columns.
 *
 * Import it as the examples below do, `import { Table } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Table`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/table` and import it from
 * `@/components/Table`.
 *
 * **Do**
 *
 * - Set numbers in the mono face so a column of figures lines up on the decimal. A cell holding a
 *   real number does it on its own; a column of formatted values like `$1.2M` has to be marked
 *   numeric.
 * - Match the density to the data. Compact suits a dense numeric table somebody scans down;
 *   spacious suits rows carrying a name and an avatar.
 * - Give a column a width when it should not just take an equal share. Columns are fixed rather
 *   than sized to their content, so an omitted width means one equal share with a 120px floor —
 *   right for most columns, wrong for a 64px icon column.
 * - Right-align a numeric column so the digits line up on the edge they are read from. Leave an
 *   identifier like an order number on the left — it reads as a label, not a quantity.
 * - Name every row checkbox after its row. Six boxes all called "Select row" is a list a screen
 *   reader cannot navigate.
 *
 * **Don't**
 *
 * - Don't reach for a table when the fields vary from one item to the next. A table promises that
 *   every row answers the same questions; use `Card` or a list when they don't.
 * - Don't turn on every feature at once. Sorting, selection, expansion and resizing each put
 *   another control in the row — add only the ones the table is actually for.
 * - Don't let the stripe carry meaning. It is a scanning aid, and it is deliberately quieter than
 *   hover and selection so those two still read on every other row.
 * - Don't reserve the sort spacer in a column that has no sort control. It holds the button's 32px
 *   open so a right-aligned value stays under its label; with no button above it the value just
 *   sits short of the edge.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Table/CLAUDE.md`.
 *
 * @summary structured data in rows and columns
 */
const meta = {
  title: 'Components/Table',
  component: Table,
  argTypes: {
    density: { control: 'inline-radio', options: ['compact', 'balanced', 'spacious'] },
    dividers: { control: 'inline-radio', options: ['rows', 'columns', 'grid', 'none'] },
    textOverflow: { control: 'inline-radio', options: ['wrap', 'truncate'] },
    verticalAlign: { control: 'inline-radio', options: ['top', 'middle', 'bottom'] },
    hasHover: { control: 'boolean' },
    isStriped: { control: 'boolean' },
  },
  args: {
    label: 'Team',
    idKey: 'id',
    columns: [...columns],
    data: rows,
  },
} satisfies Meta<typeof Table<Row>>

export default meta
// `component` is the bare `Table` so the Storybook manifest can find its file
// (it cannot read `Table<Row>`), and the stories get the row type back here.
type Story = StoryObj<Omit<typeof meta, 'component'> & { component: typeof Table<Row> }>

/** A table with controls — use the Theme switch in the toolbar for dark mode. */
export const Playground: Story = {}

/**
 * Figma's `Density` axis. Every height falls out of the padding plus the 24px
 * body line-height, with no explicit height anywhere: 32, 40 and 56.
 *
 * **Both axes move.** The side padding runs 8/12/16 alongside the 4/8/16 above
 * it, so a spacious table is roomier in both directions rather than being a
 * compact table with taller rows. The header takes the same three side values —
 * it has to, or every label sits out of line with the column under it — while
 * keeping its own 32px height at every density.
 *
 * The play function measures all of it, because that is the claim this story
 * makes and a screenshot cannot tell 32 from 33. A real `border-b` on the cell
 * would add exactly that pixel, which is why the rules are pseudo-elements.
 */
export const Density: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Table {...args} label="Compact" density="compact" />
      <Table {...args} label="Balanced" density="balanced" />
      <Table {...args} label="Spacious" density="spacious" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const expected = {
      Compact: { height: 32, side: '8px' },
      Balanced: { height: 40, side: '12px' },
      Spacious: { height: 56, side: '16px' },
    }

    for (const [label, { height, side }] of Object.entries(expected)) {
      const table = canvas.getByRole('table', { name: label })
      const firstCell = within(table).getAllByRole('cell')[0]
      const firstHeader = within(table).getAllByRole('columnheader')[0]

      await expect(Math.round(firstCell.getBoundingClientRect().height)).toBe(height)
      await expect(getComputedStyle(firstCell).paddingLeft).toBe(side)
      await expect(getComputedStyle(firstCell).paddingRight).toBe(side)

      // The header takes the cell's side padding, or every label sits out of
      // line with its column — but keeps its own height at every density.
      await expect(getComputedStyle(firstHeader).paddingLeft).toBe(side)
      await expect(Math.round(firstHeader.getBoundingClientRect().height)).toBe(32)
    }
  },
}

/**
 * Figma's `Align` axis — two values, because that is what the file draws.
 *
 * A right-aligned value lines up with its column's label. Where the column
 * sorts, the cell reserves the sort button's own 32 × 24 box so the value keeps
 * lining up with the *label* rather than sliding under the button — see
 * `Sorting`, which measures that case. Here there is no button and so no
 * spacer, and the play function asserts the two right edges agree.
 */
export const Alignment: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Alignment',
    columns: [
      { key: 'name', header: 'Name' },
      { key: 'seats', header: 'Seats', align: 'right' },
    ] as const,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const header = canvas.getByRole('columnheader', { name: 'Seats' })
    const value = canvas.getAllByRole('cell')[1]

    const headerLabel = header.querySelector('span > span > span')!
    const cellText = value.querySelector('span > span')!

    const drift = Math.abs(
      headerLabel.getBoundingClientRect().right - cellText.getBoundingClientRect().right,
    )
    await expect(drift).toBeLessThanOrEqual(1)
  },
}

/**
 * The four divider modes. Figma draws every rule as a 1px overlay rather than a
 * border, so `rows` is a cell's `::after` at its top edge and `columns` is a
 * `::before` at its right.
 *
 * The header draws no rule of its own: the line under it is the *first body
 * row's* top rule, which is why `Table Head` has no `rowBorder` in the file.
 */
export const Dividers: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Table {...args} label="Rows" dividers="rows" />
      <Table {...args} label="Columns" dividers="columns" />
      <Table {...args} label="Grid" dividers="grid" />
      <Table {...args} label="None" dividers="none" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const rule = (label: string, pseudo: '::after' | '::before') => {
      const table = canvas.getByRole('table', { name: label })
      const firstCell = within(table).getAllByRole('cell')[0]
      return getComputedStyle(firstCell, pseudo).content !== 'none'
    }

    await expect(rule('Rows', '::after')).toBe(true)
    await expect(rule('Rows', '::before')).toBe(false)
    await expect(rule('Columns', '::after')).toBe(false)
    await expect(rule('Columns', '::before')).toBe(true)
    await expect(rule('Grid', '::after')).toBe(true)
    await expect(rule('Grid', '::before')).toBe(true)
    await expect(rule('None', '::after')).toBe(false)
    await expect(rule('None', '::before')).toBe(false)

    // The line under the header belongs to the row below. The header carries
    // a copy laid exactly over it, for when it sticks and that row scrolls
    // away (see StickyHeader) — so it has one where rows have rules, and none
    // where they do not.
    const headRule = (label: string) => {
      const table = canvas.getByRole('table', { name: label })
      return getComputedStyle(within(table).getAllByRole('columnheader')[0], '::after').content !== 'none'
    }
    await expect(headRule('Rows')).toBe(true)
    await expect(headRule('Grid')).toBe(true)
    await expect(headRule('Columns')).toBe(false)
    await expect(headRule('None')).toBe(false)
  },
}

/**
 * The mono rule.
 *
 * `Seats` holds real numbers, so its cells go `font-mono tabular-nums` with
 * nothing declared — the value already said it was a number. `Spend` holds
 * formatted strings, which are strings, so the *column* says `numeric`. `Name`
 * is text and stays sans, and a cell holding a `Badge` stays sans too: the
 * element brought its own typography, and a rule that reached inside it would
 * one day restyle somebody's avatar.
 */
export const Numbers: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Numbers',
    columns: [
      { key: 'name', header: 'Name' },
      { key: 'role', header: 'Role', renderCell: (item) => <Badge color="blue">{item.role}</Badge> },
      { key: 'seats', header: 'Seats' },
      { key: 'spend', header: 'Spend', numeric: true },
      { key: 'uptime', header: 'Uptime %' },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const cells = canvas.getAllByRole('cell')
    const font = (index: number) => getComputedStyle(cells[index].querySelector('span > span')!).fontFamily

    await expect(font(0)).not.toMatch(/Geist Mono/) // "Alice Johnson" — text
    await expect(font(1)).not.toMatch(/Geist Mono/) // a Badge — its own type wins
    await expect(font(2)).toMatch(/Geist Mono/) // 30 — a real number, derived
    await expect(font(3)).toMatch(/Geist Mono/) // "$1.2M" — the column said so
    await expect(font(4)).toMatch(/Geist Mono/) // 99.982

    // And the pair is always a pair: mono without tabular figures would still
    // let the decimal points wander down the column.
    await expect(getComputedStyle(cells[4].querySelector('span > span')!).fontVariantNumeric).toMatch(
      /tabular-nums/,
    )

    // A numeric column right-aligns by default; a text column does not.
    await expect(getComputedStyle(cells[3]).textAlign).toBe('right')
    await expect(getComputedStyle(cells[0]).textAlign).toBe('left')
  },
}

/**
 * `truncate` clips a long value to one line; `wrap` lets the row grow. A header
 * label truncates either way — a wrapping header would change the height of the
 * one row whose height has to stay put as columns resize.
 */
export const Truncation: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Truncation',
    textOverflow: 'truncate',
    columns: [
      { key: 'name', header: 'Name', width: pixel(90) },
      { key: 'region', header: 'A deliberately long column heading', width: pixel(90) },
      { key: 'seats', header: 'Seats', width: proportional(1) },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const cellText = canvas.getAllByRole('cell')[0].querySelector('span > span')!
    await expect(cellText.scrollWidth).toBeGreaterThan(cellText.clientWidth)

    const headerLabel = canvas
      .getByRole('columnheader', { name: 'A deliberately long column heading' })
      .querySelector('span > span > span')!
    await expect(headerLabel.scrollWidth).toBeGreaterThan(headerLabel.clientWidth)
  },
}

/**
 * Sorting. The control is Figma's `_Table Column Sort` — a small ghost button
 * carrying one of three arrows, sitting after the label rather than wrapped
 * around it.
 *
 * A third click returns the table to its own order rather than sticking on
 * descending: a given order is often meaningful, and losing it with no way back
 * is losing information.
 *
 * This is also where the right-align spacer earns itself. `Seats` sorts, so its
 * cells hold the button's 30px open and the numbers stay under the *label*.
 */
export const Sorting: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Sorting',
    sortable: true,
    columns: [
      { key: 'name', header: 'Name' },
      { key: 'role', header: 'Role', sortable: false },
      { key: 'seats', header: 'Seats', align: 'right' },
    ],
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const firstCell = () => canvas.getAllByRole('cell')[0]

    await step('the frame rings when Tab lands on it, and hands the ring on', async () => {
      // A real Tab, not `.focus()`: a scripted focus never matches
      // `:focus-visible`, so the ring would measure as absent on a working frame.
      const frame = canvas.getByRole('region', { name: 'Sorting' })
      await userEvent.tab()
      await expect(frame).toHaveFocus()
      await expect(getComputedStyle(frame).boxShadow).toContain(
        computed('var(--focus-focus-outer-border)'),
      )
      // The next stop is the first sort button inside the frame. Only the
      // focused element matches `:focus-visible`, so the frame's ring goes as
      // the button's arrives — one ring at a time.
      await userEvent.tab()
      await expect(canvas.getByRole('button', { name: 'Sort by Name' })).toHaveFocus()
      await expect(getComputedStyle(frame).boxShadow).toBe('none')
    })

    await step('a column that opted out has no control and no aria-sort', async () => {
      const role = canvas.getByRole('columnheader', { name: 'Role' })
      await expect(role).not.toHaveAttribute('aria-sort')
      await expect(within(role).queryByRole('button')).toBeNull()
    })

    await step('the button names its column', async () => {
      await expect(canvas.getByRole('button', { name: 'Sort by Seats' })).toBeVisible()
    })

    await step('but the header is still named just "Seats"', async () => {
      // A <th>'s name is computed from its contents, and its contents include a
      // button that needs a name of its own. Left alone this column would
      // announce as "Seats Sort by Seats" — on every cell in it, because the
      // column header is what gets repeated as you move down a column.
      await expect(canvas.getByRole('columnheader', { name: 'Seats' })).toHaveAccessibleName('Seats')
    })

    await step('ascending puts the smallest first', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Sort by Seats' }))
      await expect(canvas.getByRole('columnheader', { name: 'Seats' })).toHaveAttribute(
        'aria-sort',
        'ascending',
      )
      // 5, not "10" beating "9" — the comparator sorts numbers as numbers.
      await expect(firstCell()).toHaveTextContent('Charlie Brown')
      await expect(canvas.getByRole('button', { name: 'Sorted by Seats, ascending' })).toBeVisible()
    })

    await step('descending flips it', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Sorted by Seats, ascending' }))
      await expect(canvas.getByRole('columnheader', { name: 'Seats' })).toHaveAttribute(
        'aria-sort',
        'descending',
      )
      await expect(firstCell()).toHaveTextContent('Diana Prince')
    })

    await step('a third click gives the data back its own order', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Sorted by Seats, descending' }))
      await expect(canvas.getByRole('columnheader', { name: 'Seats' })).toHaveAttribute('aria-sort', 'none')
      await expect(firstCell()).toHaveTextContent('Alice Johnson')
    })

    await step('only ever one column is sorted', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Sort by Name' }))
      await userEvent.click(canvas.getByRole('button', { name: 'Sort by Seats' }))
      const sortedHeaders = canvas
        .getAllByRole('columnheader')
        .filter((header) => (header.getAttribute('aria-sort') ?? 'none') !== 'none')
      await expect(sortedHeaders).toHaveLength(1)
    })

    await step('a sortable right-aligned value still lines up with its label', async () => {
      const header = canvas.getByRole('columnheader', { name: 'Seats' })
      const headerLabel = header.querySelector('span > span > span')!
      const cellText = canvas.getAllByRole('cell')[2].querySelector('span > span')!
      const drift = Math.abs(
        headerLabel.getBoundingClientRect().right - cellText.getBoundingClientRect().right,
      )
      await expect(drift).toBeLessThanOrEqual(1)
    })
  },
}

/**
 * Row selection. The checkbox goes in the row's *first cell*, which is what the
 * file's `checkbox` boolean on `Table Cell` means — and it means there is no
 * extra empty column header for a screen reader to walk through.
 *
 * A selected row takes the hover fill plus the emphasized rule on its cells,
 * which is `Card`'s split: the fill says "something is true of this row", the
 * stroke says which thing, and the two stay apart when both are true at once.
 *
 * `rowLabel` is the prop that matters here. Six boxes all called "Select row"
 * is a list a screen reader cannot navigate.
 */
export const Selection: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Selection',
    selectable: true,
    hasHover: true,
    rowLabel: (item) => item.name,
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const selectAll = canvas.getByRole('checkbox', { name: 'Select all rows' })

    await step('a row checkbox is named after its row', async () => {
      // The assertion that catches the empty-name bug: `Checkbox` wraps itself
      // in a <label>, so an `aria-label` here would compute to nothing at all.
      await expect(canvas.getByRole('checkbox', { name: 'Select Alice Johnson' })).toBeVisible()
    })

    await step('one row makes the header indeterminate', async () => {
      await userEvent.click(canvas.getByRole('checkbox', { name: 'Select Alice Johnson' }))
      await expect(selectAll).toHaveAttribute('aria-checked', 'mixed')
    })

    await step('select-all fills from indeterminate rather than clearing', async () => {
      await userEvent.click(selectAll)
      await expect(selectAll).toBeChecked()
      for (const item of rows) {
        await expect(canvas.getByRole('checkbox', { name: `Select ${item.name}` })).toBeChecked()
      }
    })

    await step('and clears when everything is selected', async () => {
      await userEvent.click(selectAll)
      await expect(selectAll).not.toBeChecked()
      await expect(selectAll).toHaveAttribute('aria-checked', 'false')
    })

    await step('a selected row is not announced with aria-selected', async () => {
      // `aria-selected` is only valid on a row inside a `grid`; on a `table` row
      // axe fires `aria-allowed-attr`. The checkbox's own state is the state.
      await userEvent.click(canvas.getByRole('checkbox', { name: 'Select Bob Smith' }))
      const row = canvas.getByRole('checkbox', { name: 'Select Bob Smith' }).closest('tr')!
      await expect(row).not.toHaveAttribute('aria-selected')
    })

    await step('a plain table hovers in ClickableCard\'s fill, and selection stays louder', async () => {
      const surface = canvasElement.querySelector('table')!.parentElement!
      const plainRow = canvas.getByText('Alice Johnson').closest('tr')!
      const selectedRow = canvas.getByText('Bob Smith').closest('tr')!
      const subtle = computed('var(--surface-background-subtle)')

      // Not striped, so there is one resting fill to stay ahead of and the
      // house hover does it: the same Surface/Background Subtle as ClickableCard.
      await expect(computed(hoverFill(plainRow))).toBe(subtle)
      // The pointer cannot wash a selection off: a selected row keeps its fill.
      // The token, not the row's computed fill — Bob was selected a moment ago
      // and the row is still mid `transition-colors`.
      const selected = computed('var(--surface-overlay-subtle)')
      await expect(computed(hoverFill(selectedRow))).toBe(selected)

      // Order, in either theme: hover departs from a plain row, and a selected
      // row departs further. A distance, because the direction differs — in
      // dark the hover is a step darker and the selection wash a step lighter.
      // Alice was cleared a moment ago, and read mid-fade she is still the
      // selected color, which leaves nothing for a selected row to depart from.
      await settled()
      const plain = getComputedStyle(plainRow).backgroundColor
      const departure = (color: string) => Math.abs(lightness(color, surface) - lightness(plain, surface))
      await expect(departure(subtle)).toBeGreaterThan(0)
      await expect(departure(selected)).toBeGreaterThan(departure(subtle))
    })
  },
}

/**
 * Expandable rows. A row expands because `renderExpanded` returned something
 * for it — derived, rather than a second flag that could disagree with the
 * panel's own existence. `Charlie Brown` returns `null` here and so has no
 * chevron at all.
 *
 * The detail row is rendered only while it is open. `hidden` on a `<tr>` fights
 * `display: table-row` and leaves a row that is invisible but still in the
 * accessibility tree.
 */
export const ExpandableRows: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Expandable rows',
    rowLabel: (item) => item.name,
    renderExpanded: (item) =>
      item.name === 'Charlie Brown' ? null : (
        <Text render={<span />} color="subtle">
          {item.name} works in {item.region}.
        </Text>
      ),
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('a row with no panel has no control', async () => {
      await expect(canvas.queryByRole('button', { name: /Charlie Brown/ })).toBeNull()
    })

    await step('expanding opens the panel and points at it', async () => {
      const trigger = canvas.getByRole('button', { name: 'Expand Alice Johnson' })
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')
      await userEvent.click(trigger)

      const opened = canvas.getByRole('button', { name: 'Collapse Alice Johnson' })
      await expect(opened).toHaveAttribute('aria-expanded', 'true')

      // aria-controls has to resolve to something that is actually there.
      const panel = document.getElementById(opened.getAttribute('aria-controls')!)
      await expect(panel).toBeVisible()
      await expect(panel).toHaveTextContent('Alice Johnson works in Platform.')
    })

    await step('collapsing removes the row rather than hiding it', async () => {
      const opened = canvas.getByRole('button', { name: 'Collapse Alice Johnson' })
      const panelId = opened.getAttribute('aria-controls')!
      await userEvent.click(opened)
      await expect(document.getElementById(panelId)).toBeNull()
    })
  },
}

/**
 * Resizable columns. The grip is a 1px line in a 12px target straddling the
 * column's right edge, and it is a focusable `separator` rather than a button:
 * a button does one thing, and this does a continuous one.
 *
 * The keyboard path is the one the play function drives, and not out of
 * convenience — a drag is the interaction that has no keyboard equivalent
 * unless somebody writes one, so the keyboard path is the one that can actually
 * regress unnoticed. Arrows step 8px, Shift 40, Home returns to the floor.
 */
export const ColumnResizing: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Resizable columns',
    resizable: true,
    columns: [
      { key: 'name', header: 'Name' },
      { key: 'region', header: 'Region' },
      { key: 'seats', header: 'Seats', align: 'right', resizable: false },
    ],
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('a column that opted out has no grip', async () => {
      await expect(canvas.queryByRole('separator', { name: 'Resize Seats column' })).toBeNull()
    })

    const handle = canvas.getByRole('separator', { name: 'Resize Name column' })
    const nameColumn = () => canvasElement.querySelectorAll('col')[0] as HTMLElement

    await step('it announces the column it actually has, before anything is dragged', async () => {
      // Not the floor. Reading the header refs during render would give 120
      // here, because the ref callbacks have not run on the first paint — a
      // grip confidently wrong about a column, to the one user who cannot see
      // that it is. The measurement is a layout effect for that reason.
      const announced = Number(handle.getAttribute('aria-valuenow'))
      const actual = Math.round(
        canvas.getByRole('columnheader', { name: 'Name' }).getBoundingClientRect().width,
      )
      await expect(announced).toBe(actual)
      await expect(announced).toBeGreaterThan(MIN_COLUMN_WIDTH)
    })

    await step('the arrow keys widen it', async () => {
      const before = Number(handle.getAttribute('aria-valuenow'))
      handle.focus()
      await userEvent.keyboard('{ArrowRight}{ArrowRight}')
      await expect(Number(handle.getAttribute('aria-valuenow'))).toBe(before + 16)
      // And the width actually reached the layout, not just the attribute.
      await expect(nameColumn().style.width).toBe(`${before + 16}px`)
    })

    await step('Shift steps further', async () => {
      const before = Number(handle.getAttribute('aria-valuenow'))
      await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}')
      await expect(Number(handle.getAttribute('aria-valuenow'))).toBe(before + 40)
    })

    await step('and it will not shrink past its floor', async () => {
      await userEvent.keyboard('{Home}')
      await expect(handle).toHaveAttribute('aria-valuenow', String(MIN_COLUMN_WIDTH))
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
      await expect(handle).toHaveAttribute('aria-valuenow', String(MIN_COLUMN_WIDTH))
    })

    await step('resizing one column leaves the others alone', async () => {
      // The whole point of freezing every width on the first resize: without it
      // the untouched columns re-solve and the table breathes as you drag.
      const regionWidth = (canvasElement.querySelectorAll('col')[1] as HTMLElement).style.width
      await userEvent.keyboard('{ArrowRight}')
      await expect((canvasElement.querySelectorAll('col')[1] as HTMLElement).style.width).toBe(regionWidth)
    })
  },
}

/**
 * Striping, and the three fills it has to stay clear of.
 *
 * A plain table hovers in `surface-background-subtle`, the library's usual
 * hover fill. A striped table cannot: the stripe is that fill, so hover would
 * be invisible on half the rows — and a selected row, which shares hover's
 * fill, would be invisible on half the rows too. Three states, one color.
 *
 * They also have to stay in the right *order*: pointing at a row should add
 * ink, never take it away. So the stripe is the opaque whisper
 * (`surface-background-subtle`) and hover is the translucent wash
 * (`surface-overlay-subtle`), which darkens whatever it is laid over and so is
 * darker than its resting state at either parity.
 *
 * Selected takes hover's fill and is told apart by its *rule* — `Card`'s split,
 * where the fill says something is true of this row and the rule says which
 * thing.
 */
export const Striped: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Striped',
    isStriped: true,
    hasHover: true,
    selectable: true,
    defaultSelectedKeys: ['3'],
    rowLabel: (item) => item.name,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const rowFor = (name: string) => canvas.getByText(name).closest('tr')!
    const fill = (element: HTMLElement) => getComputedStyle(element).backgroundColor

    const surface = canvasElement.querySelector('table')!.parentElement!

    /*
      On a striped table the hover fill and the selected fill are the *same
      token* — that is `Card`'s split, where the fill says something is true of
      this row and the rule says which thing — so proving the selected fill
      differs from plain and from striped proves the hover fill does too. The
      hover rule is read below to hold that "same token" to account at both
      parities; `hoverFill` says why it is the rule and not a hovered row.
    */
    const plain = fill(rowFor('Alice Johnson')) // index 0 — no stripe
    const striped = fill(rowFor('Bob Smith')) // index 1 — striped
    const selected = fill(rowFor('Charlie Brown')) // index 2 — selected, and hover's fill

    await expect(new Set([plain, striped, selected]).size).toBe(3)
    await expect(computed(hoverFill(rowFor('Alice Johnson')))).toBe(selected)
    await expect(computed(hoverFill(rowFor('Bob Smith')))).toBe(selected)

    /*
      And in that order — the stripe a smaller departure from a plain row than
      hover is. This is the assertion that would have caught the first version
      of this component, where the stripe was the heavier of the two and
      hovering a striped row moved it *back toward* plain: the pointer reading
      as less attention rather than more, on every other row. Distinctness alone
      would have passed that happily.

      Stated as a distance rather than as "lighter", because the direction
      inverts between themes: an overlay wash darkens a light table and lightens
      a dark one. What has to hold in both is that hover departs further.
    */
    const departure = (color: string) => Math.abs(lightness(color, surface) - lightness(plain, surface))
    await expect(departure(selected)).toBeGreaterThan(departure(striped))
    await expect(departure(striped)).toBeGreaterThan(0)

    /*
      The stripe's translucency is not asserted, deliberately. It comes back
      from `getComputedStyle` as an `oklab(... / 0.1)` string whose exact shape
      is the browser's to change, and pattern-matching a color string is how you
      write a test that fails on a Chromium upgrade and passes on a broken
      token. The three distinct colors above are the property that actually
      matters; the translucency is the mechanism, and it is written down rather
      than measured.
    */
    // The selected row's rule steps up to the emphasized stroke. Without this
    // the two rows above would be told apart by fill alone, and a selected row
    // under the pointer would be indistinguishable from an unselected one.
    const ruleOf = (name: string) =>
      getComputedStyle(rowFor(name).querySelector('td')!, '::after').backgroundColor
    await expect(ruleOf('Charlie Brown')).not.toBe(ruleOf('Alice Johnson'))
  },
}

/**
 * `pixel` for a column that should not move, `proportional` for one that shares
 * what is left. Every column has a width whether you give it one or not,
 * because `table-fixed` means the browser has stopped sizing them to content.
 *
 * The floor is what makes the frame scroll instead of the columns collapsing:
 * the table refuses to go below the width at which every column still meets
 * its minimum. `ProportionalWidths` measures both.
 */
export const ColumnWidths: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Column widths',
    columns: [
      { key: 'name', header: 'Name', width: proportional(2) },
      { key: 'region', header: 'Region', width: proportional(1) },
      { key: 'seats', header: 'Seats', width: pixel(72), align: 'right' },
    ],
  },
  render: (args) => (
    <div className="max-w-md">
      <Table {...args} />
    </div>
  ),
}

/**
 * Unequal weights beside pixel columns, measured.
 *
 * `proportional(2)` has to come out twice as wide as `proportional(1)` after the
 * pixel columns are paid. This is the story the first implementation would have
 * failed: it wrote `calc((100% - 216px) * 0.667)` on the `<col>`, which Chromium
 * ignores under `table-fixed`, so both columns rendered at an equal half of the
 * leftover and nothing on screen looked broken.
 *
 * Then the frame is narrowed past the floors. The table stops at the width where
 * the 1-share column still gets its 120px — 576, not the 456 that summing the
 * floors gives — and the 2 : 1 ratio holds at that width too.
 */
export const ProportionalWidths: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Proportional widths',
    columns: [
      { key: 'name', header: 'Name', width: proportional(2) },
      { key: 'region', header: 'Region', width: proportional(1) },
      { key: 'seats', header: 'Seats', width: pixel(96), align: 'right' },
      { key: 'spend', header: 'Spend', width: pixel(120), numeric: true },
    ],
  },
  render: (args) => (
    <div data-testid="frame" style={{ width: 800 }}>
      <Table {...args} />
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const table = canvas.getByRole('table')
    const widthOf = (name: string) =>
      canvas.getByRole('columnheader', { name }).getBoundingClientRect().width
    const pixels = 96 + 120

    await step('the pixel columns get exactly their pixels', async () => {
      await expect(widthOf('Seats')).toBeCloseTo(96, 0)
      await expect(widthOf('Spend')).toBeCloseTo(120, 0)
    })

    await step('the proportional columns split what is left 2 : 1', async () => {
      const leftover = table.getBoundingClientRect().width - pixels
      await expect(widthOf('Name')).toBeCloseTo((leftover * 2) / 3, 0)
      await expect(widthOf('Region')).toBeCloseTo(leftover / 3, 0)
    })

    await step('the columns fill the table and do not overrun it', async () => {
      const sum = ['Name', 'Region', 'Seats', 'Spend'].reduce(
        (total, name) => total + widthOf(name),
        0,
      )
      await expect(sum).toBeCloseTo(table.getBoundingClientRect().width, 0)
    })

    await step('narrowed past the floors, the lightest share still gets its 120', async () => {
      canvas.getByTestId('frame').style.width = '300px'
      await expect(table.getBoundingClientRect().width).toBeCloseTo(
        MIN_COLUMN_WIDTH * 3 + pixels,
        0,
      )
      await expect(widthOf('Region')).toBeCloseTo(MIN_COLUMN_WIDTH, 0)
      await expect(widthOf('Name')).toBeCloseTo(MIN_COLUMN_WIDTH * 2, 0)
    })
  },
}

/**
 * A windowed view. `rowCount` and `rowIndexStart` are what let a screen reader
 * say "row 43 of 200" while only ten rows are rendered — the row's ordinal is
 * an accessibility concern whether or not anything on screen shows a number.
 *
 * ARIA counts the header row, so the header is row 1 and the first body row is
 * row 2. That off-by-one is the kind nothing catches, because the only way to
 * notice it is to listen.
 */
export const Windowed: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Windowed',
    // Rows 41-44 of a 200-row set.
    rowCount: 200,
    rowIndexStart: 41,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('table')).toHaveAttribute('aria-rowcount', '201')
    await expect(canvas.getByText('Alice Johnson').closest('tr')).toHaveAttribute('aria-rowindex', '42')
    await expect(canvas.getByText('Diana Prince').closest('tr')).toHaveAttribute('aria-rowindex', '45')
    await expect(canvas.getAllByRole('columnheader')[0].closest('tr')).toHaveAttribute('aria-rowindex', '1')
  },
}

/**
 * The header stays at the top of the frame while the rows scroll under it.
 *
 * There is no prop. The frame is `overflow-x-auto`, which makes it a scroll
 * container on both axes, so it is what the header sticks to — and it scrolls
 * whenever a parent bounds its height. Here that parent is a 256px flex column:
 * a scroll container's automatic minimum height is zero, so the frame shrinks
 * to fit and scrolls inside, which is how Yet Social's Reports list came to
 * scroll in the first place. A frame nothing bounds never scrolls vertically,
 * and its header never moves.
 *
 * At rest it is pixel-identical to a table without it: the header's fill is the
 * frame's own, and its rule sits exactly on the first row's.
 */
export const StickyHeader: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Sticky header',
    selectable: true,
    rowLabel: (item) => item.name,
    data: Array.from({ length: 4 }, (_, round) =>
      rows.map((item) => ({ ...item, id: `${item.id}-${round}`, name: `${item.name} ${round + 1}` })),
    ).flat(),
  },
  render: (args) => (
    <div className="flex h-64 flex-col">
      <Table {...args} />
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const frame = canvas.getByRole('region', { name: 'Sticky header' })
    const head = canvasElement.querySelector('thead')!
    const firstRow = canvasElement.querySelector('tbody tr')!
    const frameTop = () => frame.getBoundingClientRect().top + frame.clientTop

    await step('the frame is the thing that scrolls', async () => {
      await expect(frame.scrollHeight).toBeGreaterThan(frame.clientHeight)
    })

    await step('at rest the header rule is the first row\'s rule, not a second one', async () => {
      // The head's rule hangs 1px below it, onto the pixel row the first body
      // row's top rule already paints. Two rules a pixel apart would read 2px.
      const th = head.querySelector('th')!
      await expect(getComputedStyle(th, '::after').bottom).toBe('-1px')
      await expect(head.getBoundingClientRect().bottom).toBe(firstRow.getBoundingClientRect().top)
      // And its fill is the frame's, so nothing changed under it either.
      await expect(getComputedStyle(th).backgroundColor).toBe(getComputedStyle(frame).backgroundColor)
    })

    await step('scrolled, the header holds at the top of the frame and paints over the rows', async () => {
      frame.scrollTop = 160
      // Chromium settles a sticky offset in the frame after a scripted scroll,
      // not in the layout a rect read forces.
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      await expect(frame.scrollTop).toBe(160)
      // The cells stick, not the <thead>: its box scrolls away with the rows
      // while the <th>s inside it hold, so measure a cell.
      const th = head.querySelector('th')!
      await expect(th.getBoundingClientRect().top).toBe(frameTop())
      await expect(firstRow.getBoundingClientRect().top).toBeLessThan(frameTop())
      // What a pointer at the header's middle lands on: the header, not the
      // row that has scrolled beneath it.
      const box = th.getBoundingClientRect()
      const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)!
      await expect(head.contains(hit)).toBe(true)
    })

    await step('a selected first row keeps its emphasized rule under the head\'s', async () => {
      frame.scrollTop = 0
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      await userEvent.click(canvas.getByRole('checkbox', { name: 'Select Alice Johnson 1' }))
      const th = head.querySelector('th')!
      const td = firstRow.querySelector('td')!
      await expect(getComputedStyle(th, '::after').backgroundColor).toBe(
        getComputedStyle(td, '::after').backgroundColor,
      )
      await expect(getComputedStyle(th, '::after').backgroundColor).toBe(
        computed('var(--surface-border-emphasized)'),
      )
    })
  },
}

/** A table with nothing in it. The message spans every column. */
export const Empty: Story = {
  parameters: { controls: { disable: true } },
  args: { label: 'Empty', data: [], emptyState: 'No team members yet.' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const cell = canvas.getByRole('cell')
    await expect(cell).toHaveTextContent('No team members yet.')
    await expect(cell).toHaveAttribute('colspan', '3')
  },
}

/**
 * `rowTarget` on a column: its cell holds the row's own control — here the
 * name, a button — and a pointer press anywhere else on the row presses it.
 * The button stays the keyboard and screen-reader path, which is why this is
 * not an `onRowClick`. Rows take the pointer cursor and the hover fill. A
 * press on another control in the row (Remove) is that control's — and so is
 * a press inside a popup that control opened (the ⋯ menu), although the popup
 * is portalled to `<body>`: React still bubbles its click through the row.
 */
export const ClickableRows: Story = {
  parameters: { controls: { disable: true } },
  render: function ClickableRowsStory() {
    const [opened, setOpened] = useState('nothing')
    return (
      <div className="flex flex-col gap-3">
        <Table<Row>
          label="Team"
          idKey="id"
          data={rows}
          columns={[
            {
              key: 'name',
              header: 'Name',
              rowTarget: true,
              renderCell: (item) => (
                <button
                  type="button"
                  className={cn('rounded-xs text-left font-semibold', focusRing)}
                  onClick={() => setOpened(item.name)}
                >
                  {item.name}
                </button>
              ),
            },
            { key: 'role', header: 'Role' },
            { key: 'seats', header: 'Seats' },
            {
              key: 'actions',
              header: <span className="sr-only">Actions</span>,
              sortable: false,
              renderCell: (item) => (
                <span className="flex items-center gap-1">
                  <Button appearance="ghost" size="small" onClick={() => setOpened(`removed ${item.name}`)}>
                    Remove
                  </Button>
                  <Menu>
                    <Menu.Trigger
                      render={
                        <Button
                          appearance="ghost"
                          size="small"
                          startIcon={Ellipsis}
                          aria-label={`More for ${item.name}`}
                        />
                      }
                    />
                    <Menu.Popup aria-label={`More for ${item.name}`}>
                      <Menu.Group>
                        <Menu.Item onClick={() => setOpened(`duplicated ${item.name}`)}>
                          Duplicate
                        </Menu.Item>
                      </Menu.Group>
                    </Menu.Popup>
                  </Menu>
                </span>
              ),
            },
          ]}
        />
        <Text size="sm" color="subtle" data-testid="opened">
          Opened: {opened}
        </Text>
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const opened = canvas.getByTestId('opened')
    const rowFor = (name: string) => canvas.getByRole('button', { name }).closest('tr')!

    // A press on a plain cell goes to the row's own button.
    await userEvent.click(within(rowFor('Bob Smith')).getByText('Designer'))
    await expect(opened).toHaveTextContent('Opened: Bob Smith')

    // A press on another control is that control's, and only that.
    await userEvent.click(within(rowFor('Diana Prince')).getByRole('button', { name: 'Remove' }))
    await expect(opened).toHaveTextContent('Opened: removed Diana Prince')

    // A press inside a popup a row's control opened is the popup's. The menu
    // is portalled to <body>, but React bubbles its click through the row, and
    // without the containment check the row's own button fired as well.
    await userEvent.click(canvas.getByRole('button', { name: 'More for Diana Prince' }))
    const duplicate = await waitFor(() =>
      within(document.body).getByRole('menuitem', { name: 'Duplicate' }),
    )
    await userEvent.click(duplicate)
    await expect(opened).toHaveTextContent('Opened: duplicated Diana Prince')
    await waitFor(() => expect(within(document.body).queryByRole('menu')).toBeNull())

    // The keyboard path is the button itself.
    canvas.getByRole('button', { name: 'Charlie Brown' }).focus()
    await userEvent.keyboard('{Enter}')
    await expect(opened).toHaveTextContent('Opened: Charlie Brown')

    // Rows say they are targets: the pointer, and the hover fill.
    await expect(getComputedStyle(rowFor('Alice Johnson')).cursor).toBe('pointer')
    await expect(hoverFill(rowFor('Alice Johnson'))).not.toBe('')
    // The header row is not one.
    await expect(getComputedStyle(canvasElement.querySelector('thead tr')!).cursor).not.toBe('pointer')
  },
}

/**
 * The escape hatch, for a layout the column definitions cannot describe — here,
 * a footer with a total in it.
 *
 * The columns API renders through these same parts, which is the thing to keep:
 * two renderers would drift, and the drift would show up as a composed table
 * that looks subtly unlike a generated one.
 *
 * Every row goes inside a `Header`, `Body` or `Footer`. A `<tr>` directly
 * inside a `<table>` is invalid: the HTML parser inserts an implied `<tbody>`
 * for server-rendered markup and React does not on the client, so unwrapped
 * rows mismatch on hydration.
 */
export const Composable: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    // The frame is the caller's in children mode, and so are its label and its ring.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div
      tabIndex={0}
      role="region"
      aria-label="Composed"
      className={cn(
        'isolate overflow-x-auto rounded-lg border border-surface-border bg-surface-background-primary',
        focusRing,
      )}
    >
      <table className="w-full table-fixed border-separate border-spacing-0 font-sans">
        <caption className="sr-only">Composed</caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
            <Table.Head align="right">Seats</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell>{item.name}</Table.Cell>
              <Table.Cell align="right">{item.seats}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            <Table.Cell>Total</Table.Cell>
            <Table.Cell align="right">{rows.reduce((sum, item) => sum + item.seats, 0)}</Table.Cell>
          </Table.Row>
        </Table.Footer>
      </table>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // The mono rule reaches a hand-composed cell too: it is the cell's own
    // derivation, not something the columns API sprinkles on from outside.
    const total = canvas.getByText('188').closest('td')!
    await expect(getComputedStyle(total.querySelector('span > span')!).fontFamily).toMatch(/Geist Mono/)
  },
}

/** A row's share of the largest team, as a whole percent, for the bars below. */
const share = (item: Row) => Math.round((item.seats / 128) * 100)

/**
 * `layout="fill"` — the cell's content takes the cell's width instead of
 * hugging itself.
 *
 * A cell wraps its children in a span, and by default that span is only as
 * wide as what is in it. That is right for a value and wrong for anything that
 * spreads: a `flex-1` ProgressBar beside its percent had nothing to grow into
 * and measured **0px**, and a count meant for the far edge sat straight after
 * the name (Yet Project's FINDINGS 4). With `fill`, the span runs from the
 * cell's controls to its padding, so a child that is a flex row spreads across
 * it.
 *
 * The play function measures both claims: the bar has the width the percent
 * leaves it, and the count's right edge sits on the cell's right padding.
 */
export const FillCells: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Fill cells',
    columns: [
      {
        key: 'name',
        header: 'Name',
        layout: 'fill',
        renderCell: (item) => (
          <span className="flex min-w-0 items-center gap-2">
            <span className="min-w-0 flex-1 truncate">{item.name}</span>
            <span className="shrink-0 text-sm text-content-subtle" data-meta>
              {item.region}
            </span>
          </span>
        ),
      },
      {
        key: 'seats',
        header: 'Share of seats',
        width: pixel(220),
        layout: 'fill',
        renderCell: (item) => (
          <span className="flex min-w-0 items-center gap-2">
            <ProgressBar
              value={share(item)}
              label={`${item.name} share`}
              labelHidden
              className="min-w-0 flex-1"
            />
            <span aria-hidden className="shrink-0 text-sm text-content-subtle">
              {share(item)}%
            </span>
          </span>
        ),
      },
    ],
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('the bar takes the room the percent leaves', async () => {
      const bar = canvas.getByRole('progressbar', { name: 'Alice Johnson share' })
      const td = bar.closest('td')!
      const style = getComputedStyle(td)
      const content =
        td.getBoundingClientRect().width -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight)
      const percent = bar.nextElementSibling!.getBoundingClientRect().width
      // 220 less 12 + 12 of padding is 196; less "23%" and the 8px gap.
      await expect(bar.getBoundingClientRect().width).toBeCloseTo(content - percent - 8, 0)
      await expect(bar.getBoundingClientRect().width).toBeGreaterThan(100)
    })

    await step("the meta sits on the cell's right padding", async () => {
      for (const meta of canvasElement.querySelectorAll('[data-meta]')) {
        const td = meta.closest('td')!
        const edge =
          td.getBoundingClientRect().right - parseFloat(getComputedStyle(td).paddingRight)
        await expect(meta.getBoundingClientRect().right).toBeCloseTo(edge, 0)
      }
    })
  },
}

interface Group {
  key: string
  label: string
  note?: string
}

/** Declared in the order they should read, which is not the alphabet's. */
const regionGroups: Group[] = [
  { key: 'Platform', label: 'Platform', note: '35 seats between them' },
  { key: 'Infrastructure', label: 'Infrastructure' },
  { key: 'Product', label: 'Product' },
]

/**
 * Rows in groups: `groupBy` says which group a row is in, `groups` gives the
 * groups their order, names and notes. Each group is its own `<tbody>`, headed
 * by the file's `Group /` row — a fold chevron, the name in sm semibold, a
 * neutral count and a subtle note, on `Surface/Background Subtle` under a 1px
 * rule, 36px tall (Yet Project's `Project - List`, `40006268:6554`).
 *
 * The heading is a `<th scope="rowgroup">` spanning every column, and the whole
 * of it is the fold button. Folded rows are not rendered at all, like an
 * expanded row's panel when it closes. Sorting still works, inside each group.
 */
export const Grouped: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Grouped',
    sortable: true,
    columns: [...columns, { key: 'region', header: 'Region' }],
    groupBy: (item) => item.region,
    groups: regionGroups,
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const table = canvasElement.querySelector('table')!

    await step('one body per group, in the declared order, each headed by its group', async () => {
      const bodies = table.querySelectorAll('tbody')
      await expect(bodies).toHaveLength(3)
      const heads = [...bodies].map((body) => body.querySelector('tr:first-child > th')!)
      await expect(heads.map((th) => th.getAttribute('scope'))).toEqual([
        'rowgroup',
        'rowgroup',
        'rowgroup',
      ])
      await expect(heads.map((th) => (th as HTMLTableCellElement).colSpan)).toEqual([4, 4, 4])
      await expect(heads[0]).toHaveTextContent(/^Platform, 2 items, 35 seats between them$/)
    })

    await step("the heading row is the file's 36px, subtle fill, 1px rule on top", async () => {
      const th = table.querySelector('th[scope="rowgroup"]')!
      await expect(th.getBoundingClientRect().height).toBe(36)
      await expect(getComputedStyle(th).backgroundColor).toBe(
        computed('var(--surface-background-subtle)'),
      )
      const rule = getComputedStyle(th, '::after')
      await expect(rule.height).toBe('1px')
      await expect(rule.top).toBe('0px')
      await expect(rule.backgroundColor).toBe(computed('var(--surface-border)'))
    })

    await step('the chevron folds the group, and its rows leave the table', async () => {
      const toggle = canvas.getByRole('button', { name: /^Platform/ })
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(document.getElementById(toggle.getAttribute('aria-controls')!)).toContainElement(
        toggle,
      )
      await userEvent.click(toggle)
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(canvas.queryByText('Alice Johnson')).toBeNull()
      await expect(canvas.queryByText('Charlie Brown')).toBeNull()
      await expect(canvas.getByText('Bob Smith')).toBeVisible()

      await userEvent.click(toggle)
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(canvas.getByText('Alice Johnson')).toBeVisible()
    })

    await step('sorting reorders rows inside their group, not across groups', async () => {
      const platform = table.querySelectorAll('tbody')[0]
      const names = () =>
        [...platform.querySelectorAll('td:first-child')].map((td) => td.textContent)
      await expect(names()).toEqual(['Alice Johnson', 'Charlie Brown'])
      await userEvent.click(canvas.getByRole('button', { name: /Sort by Seats/ }))
      await expect(names()).toEqual(['Charlie Brown', 'Alice Johnson'])
      await expect(table.querySelectorAll('tbody')[0].querySelector('th')).toHaveTextContent(
        /^Platform/,
      )
    })
  },
}

/**
 * `Table.GroupRow` in children mode. It is presentation only, like every part:
 * the caller holds the fold state and leaves the folded rows out, and says how
 * many columns the heading spans.
 */
export const GroupedComposable: Story = {
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [folded, setFolded] = useState<readonly string[]>([])
    return (
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      <div
        tabIndex={0}
        role="region"
        aria-label="Composed groups"
        className={cn(
          'isolate overflow-x-auto rounded-lg border border-surface-border bg-surface-background-primary',
          focusRing,
        )}
      >
        <table className="w-full table-fixed border-separate border-spacing-0 font-sans">
          <caption className="sr-only">Composed groups</caption>
          <Table.Header>
            <Table.Row>
              <Table.Head>Name</Table.Head>
              <Table.Head align="right">Seats</Table.Head>
            </Table.Row>
          </Table.Header>
          {regionGroups.map((group) => {
            const items = rows.filter((item) => item.region === group.key)
            const open = !folded.includes(group.key)
            return (
              <Table.Body key={group.key}>
                <Table.GroupRow
                  colSpan={2}
                  label={group.label}
                  count={items.length}
                  open={open}
                  onOpenChange={(next) =>
                    setFolded((current) =>
                      next ? current.filter((key) => key !== group.key) : [...current, group.key],
                    )
                  }
                />
                {open
                  ? items.map((item) => (
                      <Table.Row key={item.id}>
                        <Table.Cell>{item.name}</Table.Cell>
                        <Table.Cell align="right">{item.seats}</Table.Cell>
                      </Table.Row>
                    ))
                  : null}
              </Table.Body>
            )
          })}
        </table>
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const toggle = canvas.getByRole('button', { name: /^Infrastructure/ })
    await expect(toggle.closest('th')!.getBoundingClientRect().height).toBe(36)
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByText('Diana Prince')).toBeNull()
  },
}

/**
 * A table doing the job it exists for, at the default density and with the
 * default Button size, composing what the library already has.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  args: {
    label: 'Accounts',
    sortable: true,
    hasHover: true,
    selectable: true,
    rowLabel: (item) => item.name,
    columns: [
      { key: 'name', header: 'Account', width: proportional(2) },
      {
        key: 'role',
        header: 'Plan',
        sortable: false,
        renderCell: (item) => <Badge color={item.role === 'Engineer' ? 'blue' : 'neutral'}>{item.role}</Badge>,
      },
      { key: 'region', header: 'Region' },
      { key: 'seats', header: 'Seats', align: 'right' },
      { key: 'spend', header: 'Spend', numeric: true, sortValue: (item) => item.seats },
      { key: 'uptime', header: 'Uptime %', align: 'right' },
    ],
  },
}
