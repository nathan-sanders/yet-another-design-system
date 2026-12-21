import { heatMapData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The HeatMap playground's state and the code it writes, as plain data so
 * `heatMapCode.test.ts` can check it without a browser.
 */

/** The stories' week by hour: seven days, 24 hours, quiet hours left empty. */
export const WEEK = heatMapData()

/** The Small grid story: revenue by quarter and region, one cell with no data. */
export const QUARTERS = {
  rows: ['Q1', 'Q2', 'Q3', 'Q4'],
  columns: ['North', 'South', 'East', 'West'],
  values: [
    [120, 340, 210, 90],
    [180, 420, 260, 140],
    [210, 380, 300, null],
    [160, 460, 240, 110],
  ],
}

export const DATASETS = { week: WEEK, quarters: QUARTERS } as const

export type HeatMapDataset = keyof typeof DATASETS

/** The names the code gives each dataset's rows, columns and values. */
export const DATA_NAMES: Record<HeatMapDataset, { rows: string; columns: string; values: string }> =
  {
    week: { rows: 'days', columns: 'hours', values: 'sessions' },
    quarters: { rows: 'quarters', columns: 'regions', values: 'revenue' },
  }

/** What picking a dataset sets the label and value name to. */
export const DATASET_TEXT: Record<HeatMapDataset, { label: string; valueLabel: string }> = {
  week: { label: 'Sessions by day of week and hour', valueLabel: 'Sessions' },
  quarters: { label: 'Revenue by quarter and region', valueLabel: 'Revenue' },
}

export const QUARTERS_CODE = `const quarters = ${JSON.stringify(QUARTERS.rows).replace(/,/g, ', ')}
const regions = ${JSON.stringify(QUARTERS.columns).replace(/,/g, ', ')}
// [row][column]; null is a cell with no measurement
const revenue = [
${QUARTERS.values.map((row) => `  [${row.map(String).join(', ')}],`).join('\n')}
]`

/** The legend control's choices: the two ends' labels, or no legend. */
export const LEGENDS = {
  lowHigh: { start: 'Low', end: 'High' },
  fewerMore: { start: 'Fewer', end: 'More' },
  quietBusy: { start: 'Quiet', end: 'Busy' },
  false: false,
} as const

export type HeatMapLegend = keyof typeof LEGENDS

export const SCALES = ['a', 'b', 'c'] as const

export interface HeatMapValues {
  data: HeatMapDataset
  label: string
  scale: (typeof SCALES)[number]
  /** As typed: empty means the prop is left out. */
  min: string
  max: string
  cellHeight: string
  columnLabelEvery: string
  legend: HeatMapLegend
  valueLabel: string
}

export const HEAT_MAP_DEFAULTS: HeatMapValues = {
  data: 'week',
  ...DATASET_TEXT.week,
  scale: 'a',
  min: '',
  max: '',
  cellHeight: '32',
  columnLabelEvery: '1',
  legend: 'lowHigh',
}

/**
 * The code for what the preview shows. `rows`, `columns`, `values` and
 * `label` are always written (the first three are required, and `label` is
 * the accessible name); the rest only when they differ from the default.
 */
export function heatMapCode(values: HeatMapValues) {
  const names = DATA_NAMES[values.data]
  const min = typedNumber(values.min)
  const max = typedNumber(values.max)
  const cellHeight = typedNumber(values.cellHeight)
  const every = typedNumber(values.columnLabelEvery)
  const legend = LEGENDS[values.legend]
  return jsxElement('HeatMap', [
    `rows={${names.rows}}`,
    `columns={${names.columns}}`,
    `values={${names.values}}`,
    stringAttribute('label', values.label),
    values.scale !== 'a' && `scale="${values.scale}"`,
    min !== undefined && `min={${min}}`,
    max !== undefined && `max={${max}}`,
    cellHeight !== undefined && cellHeight !== 32 && `cellHeight={${cellHeight}}`,
    every !== undefined && every !== 1 && `columnLabelEvery={${every}}`,
    values.legend !== 'lowHigh' &&
      (legend === false
        ? 'legend={false}'
        : `legend={{ start: "${legend.start}", end: "${legend.end}" }}`),
    values.valueLabel &&
      values.valueLabel !== 'Value' &&
      stringAttribute('valueLabel', values.valueLabel),
  ])
}
