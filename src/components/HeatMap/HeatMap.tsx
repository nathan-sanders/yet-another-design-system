import { useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { cn } from '../../lib/cn'
import { focusRing } from '../../lib/focus'
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  formatFullNumber,
  type ChartMonoScale,
} from '../Chart'
import { heatScale } from './scale'

/**
 * HeatMap — how much, across two dimensions at once.
 *
 * Figma's `Heat Map` (`40004343:21701`), on `_Heat Map / Cell` (`40004343:21697`).
 *
 * ## It is a CSS grid, not a chart
 *
 * The only component in the data viz set that draws no SVG. Recharts has nothing
 * to offer a grid of rounded squares — no axis to scale, no path to compute, no
 * layout to solve — and forcing it through a `ScatterChart` with a custom shape,
 * which is the usual trick, would buy a harder version of `grid-template-columns`.
 *
 * It still goes through `ChartContainer` (with `responsive={false}`, since
 * `ResponsiveContainer` needs a Recharts child) because everything *else* the
 * container does is wanted here: the `role="img"` labeling, the hidden data
 * table, the legend header. `Spark` is the opposite call — it wants none of
 * them, so it uses no container at all.
 *
 * ## Color is a sequential ramp, and never a categorical one
 *
 * Cells encode **magnitude**, so they take one hue getting darker — one of
 * `monoScales`. The twelve categorical colors are for identity and would say
 * that Tuesday at 9am is a different *kind* of thing from Tuesday at 10am rather
 * than more of the same. The domain is computed once over the whole grid; see
 * `scale.ts` for why per-row scaling destroys the chart.
 *
 * ## An empty cell is drawn as nothing
 *
 * Figma leaves gaps where there is no data, and that is right: painting a
 * missing value with the lightest step claims a measurement of "almost none"
 * where there was no measurement. `null` in, nothing out.
 *
 * ## The tooltip
 *
 * A cell shows a color and nothing else, so without hover the only way to read
 * an exact value is the hidden table — which sighted readers never see. Figma
 * draws no hover state; this is a deliberate addition.
 *
 * It is `ChartTooltip` positioned from local state rather than Recharts' —
 * there is no Recharts here to provide one. One tooltip for the whole grid, not
 * one per cell: a 7 × 24 grid is 168 cells, and 168 mounted popups is a real
 * cost for a thing only ever visible once.
 */

export interface HeatMapProps {
  /** Row labels, top to bottom. Figma's example is days of the week. */
  rows: readonly string[]
  /**
   * Column names, left to right. Figma's example is hours. Every one is kept in
   * the tooltip and the hidden table, whichever of them `columnLabelEvery` draws.
   */
  columns: readonly string[]
  /**
   * Values as `[row][column]`, matching `rows` and `columns`. `null` for a cell
   * with no measurement, which is drawn as nothing.
   */
  values: readonly (readonly (number | null)[])[]
  /** What the chart shows, as a sentence. Becomes its accessible name. */
  label: string
  /** Which sequential ramp. */
  scale?: ChartMonoScale
  /** Hold the scale still across charts by fixing its ends. */
  min?: number
  max?: number
  /** Row height in px. Columns share the width equally. */
  cellHeight?: number
  /**
   * Draw the label of every *n*th column, starting with the first: `4` on 24
   * hours writes 12AM, 4, 8, 12PM, 4, 8, as Figma's narrow card does. A drawn
   * label is centered on its column and may run past it, so pick an `n` that
   * leaves each label the room of `n` columns. The default, `1`, labels every
   * column and cuts each label to its own cell.
   */
  columnLabelEvery?: number
  /** Labels for the two ends of the gradient legend, or `false` for no legend. */
  legend?: { start: string; end: string } | false
  /** How a value reads in the tooltip and the table. */
  formatValue?: (value: number) => string
  /** What the numbers are, named once for the tooltip row. */
  valueLabel?: string
  className?: string
}

/** Figma: `_Heat Map / Cell` corner radius. */
const CELL_RADIUS = 'rounded-xs'
/**
 * The gap between cells.
 *
 * Read out of Figma's own numbers rather than its `itemSpacing`, which its GRID
 * layout does not use as the visual gap: 24 columns of 39.3px in a 992px frame
 * leaves 2.1px per gap, and 7 rows of 32.3px in 240px leaves 2.0.
 */
const CELL_GAP = 2
/**
 * The rule under the grid: 1px clear of the last row, then 1px of line. Figma
 * draws it as an inside stroke on a frame 2px taller than its cells.
 */
const BASELINE = 2

interface HoverState {
  row: number
  column: number
  x: number
  y: number
}

/**
 * Where a key moves focus in the grid, or `null` for a key the grid does not
 * take. Arrows move one cell and stop at the edges, Home and End go to the ends
 * of the row, and Ctrl (or ⌘) with Home or End to the grid's corners: the ARIA
 * grid pattern's keys, which Calendar takes too. No wrapping, because in two
 * dimensions a wrap lands somewhere nobody predicted.
 */
function heatMapKey(
  event: Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'metaKey'>,
  from: { row: number; column: number },
  size: { rows: number; columns: number },
): { row: number; column: number } | null {
  const lastRow = size.rows - 1
  const lastColumn = size.columns - 1
  const corner = event.ctrlKey || event.metaKey
  switch (event.key) {
    case 'ArrowRight':
      return { row: from.row, column: Math.min(from.column + 1, lastColumn) }
    case 'ArrowLeft':
      return { row: from.row, column: Math.max(from.column - 1, 0) }
    case 'ArrowDown':
      return { row: Math.min(from.row + 1, lastRow), column: from.column }
    case 'ArrowUp':
      return { row: Math.max(from.row - 1, 0), column: from.column }
    case 'Home':
      return corner ? { row: 0, column: 0 } : { row: from.row, column: 0 }
    case 'End':
      return corner ? { row: lastRow, column: lastColumn } : { row: from.row, column: lastColumn }
    default:
      return null
  }
}

export function HeatMap({
  rows,
  columns,
  values,
  label,
  scale = 'a',
  min,
  max,
  cellHeight = 32,
  columnLabelEvery = 1,
  legend = { start: 'Low', end: 'High' },
  formatValue = formatFullNumber,
  valueLabel = 'Value',
  className,
}: HeatMapProps) {
  const [hover, setHover] = useState<HoverState | null>(null)
  // The one cell in the tab order: the last one the keyboard was on, so Tab
  // back into the grid lands where it left. Clamped, in case the data shrank.
  const [current, setCurrent] = useState({ row: 0, column: 0 })
  const focusRow = Math.min(current.row, rows.length - 1)
  const focusColumn = Math.min(current.column, columns.length - 1)
  const gridRef = useRef<HTMLDivElement>(null)

  // The tooltip sits over the middle of the cell's top edge, for a pointer and
  // for focus alike.
  const showAt = (cell: HTMLElement, row: number, column: number) => {
    const box = cell.getBoundingClientRect()
    const grid = cell.parentElement!.getBoundingClientRect()
    setHover({ row, column, x: box.left - grid.left + box.width / 2, y: box.top - grid.top })
  }

  const onGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = heatMapKey(
      event,
      { row: focusRow, column: focusColumn },
      { rows: rows.length, columns: columns.length },
    )
    if (!next) return
    event.preventDefault()
    gridRef.current
      ?.querySelector<HTMLElement>(`[data-heat-map-cell="${next.row}-${next.column}"]`)
      ?.focus()
  }

  const colorFor = useMemo(
    () =>
      heatScale(
        values.flat().filter((v): v is number => v !== null),
        { scale, min, max },
      ),
    [values, scale, min, max],
  )

  // Its height is its data, not a prop: rows times the row height plus the gaps
  // between them, the baseline under them, and the column labels underneath.
  const gridHeight = rows.length * cellHeight + (rows.length - 1) * CELL_GAP + BASELINE
  const height = gridHeight + 24

  // Below 1 means nothing; a fraction would label nothing past the first.
  const labelEvery = Math.max(1, Math.floor(columnLabelEvery))
  const sparse = labelEvery > 1

  const hovered = hover
    ? {
        row: rows[hover.row],
        column: columns[hover.column],
        value: values[hover.row]?.[hover.column],
      }
    : null

  const table = (
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <td />
          {/*
            Keyed by position, not by label, everywhere below. A heat map's axes
            are positional and its labels are display text with no obligation to
            be unique — a day-by-hour map runs 12AM, 1, 2 … 11, 12PM, 1, 2 … 11,
            so every hour but noon and midnight appears twice. Nothing here ever
            reorders, so the index *is* the identity.
          */}
          {columns.map((column, c) => (
            <th key={c} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={r}>
            <th scope="row">{row}</th>
            {columns.map((_column, c) => {
              const value = values[r]?.[c]
              return (
                <td key={c}>
                  {value === null || value === undefined ? 'No data' : formatValue(value)}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <ChartContainer
      // A heat map has no categorical series — its color is a magnitude ramp,
      // and its legend is the gradient rather than a list of names.
      series={[]}
      data={[]}
      xKey=""
      label={label}
      height={height}
      responsive={false}
      table={table}
      className={className}
      header={
        legend === false ? undefined : (
          <ChartLegend
            type="gradient"
            scale={scale}
            startLabel={legend.start}
            endLabel={legend.end}
          />
        )
      }
    >
      <div className="flex h-full w-full min-w-0 gap-2">
        {/* Row labels, right-aligned against the grid they belong to. */}
        <div
          className="flex shrink-0 flex-col justify-start"
          style={{ gap: CELL_GAP }}
          aria-hidden="true"
        >
          {rows.map((row, r) => (
            <span
              key={r}
              className="text-content-subtle flex items-center justify-end font-mono text-sm"
              style={{ height: cellHeight }}
            >
              {row}
            </span>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {/*
            The bottom rule is Figma's: a 1px inside stroke on the cell grid,
            1px clear of the last row. Its variable is Surface/Background
            Emphasized, which is Surface/Border Emphasized's value in both
            themes; the border role is the one a line takes, and it is the x
            baseline every other chart draws (`axisLine`).
          */}
          <div
            ref={gridRef}
            className="border-surface-border-emphasized relative grid min-w-0 border-b pb-px"
            data-testid="heat-map-grid"
            style={{
              gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
              gap: CELL_GAP,
            }}
            onMouseLeave={() => setHover(null)}
            onKeyDown={onGridKeyDown}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setHover(null)
            }}
          >
            {rows.map((_row, r) =>
              columns.map((_column, c) => {
                const value = values[r]?.[c] ?? null
                const color = colorFor(value)

                return (
                  <div
                    key={`${r}-${c}`}
                    data-heat-map-cell={`${r}-${c}`}
                    // A roving tab stop: one cell is in the tab order, the
                    // arrows move focus between them. The ring is the library's
                    // own, raised so the cells beside it do not paint over it.
                    tabIndex={r === focusRow && c === focusColumn ? 0 : -1}
                    className={cn(CELL_RADIUS, 'min-w-0', focusRing, 'focus-visible:z-10')}
                    style={{ height: cellHeight, background: color ?? 'transparent' }}
                    onMouseEnter={(event) => showAt(event.currentTarget, r, c)}
                    onFocus={(event) => {
                      setCurrent({ row: r, column: c })
                      showAt(event.currentTarget, r, c)
                    }}
                  />
                )
              }),
            )}

            {hovered && hovered.value !== null && hovered.value !== undefined ? (
              <div
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full pt-0"
                style={{ left: hover!.x, top: hover!.y - 8 }}
              >
                <ChartTooltip
                  active
                  label={`${hovered.row} · ${hovered.column}`}
                  // A cell is an area, not a point on a line, so its key is the
                  // plain color square — the same rule Area, Bar and Donut follow.
                  swatch="colorSwatch"
                  series={[
                    {
                      key: 'value',
                      label: valueLabel,
                      color: colorFor(hovered.value) ?? undefined,
                    },
                  ]}
                  payload={[{ dataKey: 'value', value: hovered.value }]}
                />
              </div>
            ) : null}
          </div>

          {/* Column labels under the grid, as Figma places them. */}
          <div
            className="grid min-w-0"
            style={{
              gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
              gap: CELL_GAP,
            }}
            aria-hidden="true"
            data-testid="heat-map-column-labels"
          >
            {columns.map((column, c) =>
              !sparse ? (
                <span
                  key={c}
                  className="text-content-subtle truncate text-center font-mono text-sm"
                >
                  {column}
                </span>
              ) : c % labelEvery === 0 ? (
                // Figma's x-label is a zero-width frame on the column's center
                // with the text centered on it, so a label wider than its column
                // spills both ways rather than being cut. A sparse label has the
                // empty cells beside it to spill into.
                <span key={c} className="flex min-w-0 justify-center">
                  <span className="text-content-subtle font-mono text-sm whitespace-nowrap">
                    {column}
                  </span>
                </span>
              ) : (
                <span key={c} />
              ),
            )}
          </div>
        </div>
      </div>
    </ChartContainer>
  )
}

HeatMap.displayName = 'HeatMap'
