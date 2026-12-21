import { dailyData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The LineSeries playground's state and the code it writes, as plain data so
 * `lineSeriesCode.test.ts` can check it without a browser. The data is the
 * stories' own: `dailyData`, three series from 1 January.
 */

/** The stories' three series, in the order that gives them their colors. */
export const SERIES = [
  { key: 'sessions', label: 'Sessions' },
  { key: 'signups', label: 'Signups' },
  { key: 'conversions', label: 'Conversions' },
]

/** One series, for a chart whose title already names it. */
export const SESSIONS = [{ key: 'sessions', label: 'Sessions' }]

/** Two series and a target: `WithBenchmark`'s, which takes no categorical slot. */
export const WITH_TARGET = [
  { key: 'sessions', label: 'Sessions' },
  { key: 'signups', label: 'Signups' },
  { key: 'conversions', label: 'Target', benchmark: true },
]

/** The data control's choices, by the name the code calls them. */
export const DATASETS = {
  daily: dailyData(31),
  fortnight: dailyData(14),
  quarter: dailyData(90),
} as const

/** The series control's choices, by the name the code calls them. */
export const SERIES_SETS = { series: SERIES, sessions: SESSIONS, withTarget: WITH_TARGET } as const

/**
 * A data array as someone would declare it: every row, or the first three and
 * a comment for the rest when there are more than `shown`.
 */
export function rowsCode(
  name: string,
  rows: readonly Record<string, unknown>[],
  { shown = 3, each = 'one a day' }: { shown?: number; each?: string } = {},
) {
  const line = (row: Record<string, unknown>) =>
    `  { ${Object.entries(row)
      .map(([key, value]) => `${key}: ${typeof value === 'string' ? `"${value}"` : String(value)}`)
      .join(', ')} },`
  const rest = rows.length - shown
  return `const ${name} = [
${rows.slice(0, shown).map(line).join('\n')}${rest > 0 ? `\n  // … ${rest} more rows, ${each}` : ''}
]`
}

/** A series array as someone would declare it. */
export function seriesCode(name: string, series: readonly Record<string, unknown>[]) {
  return `const ${name} = [
${series
  .map(
    (s) =>
      `  { ${Object.entries(s)
        .map(
          ([key, value]) => `${key}: ${typeof value === 'string' ? `"${value}"` : String(value)}`,
        )
        .join(', ')} },`,
  )
  .join('\n')}
]`
}

export const DAILY_CODE = rowsCode('daily', DATASETS.daily)
export const SERIES_CODE = seriesCode('series', SERIES)

export const INTERPOLATIONS = ['curve', 'linear'] as const
export const LEGENDS = ['horizontal', 'vertical', 'false'] as const
/** `xPreset`'s values, with `None` for leaving it to the data. */
export const NONE = 'None'
export const X_PRESETS = [NONE, 'hours', 'days', 'months', 'categories'] as const
export const Y_LINES = ['2', '3', '4', '5', '6', '7', '8'] as const

export interface LineSeriesValues {
  data: keyof typeof DATASETS
  xKey: string
  series: keyof typeof SERIES_SETS
  label: string
  /** As typed: empty means the prop is left out. */
  height: string
  interpolation: (typeof INTERPOLATIONS)[number]
  showPoints: boolean
  yLines: (typeof Y_LINES)[number]
  legend: (typeof LEGENDS)[number]
  interactiveLegend: boolean
  xPreset: (typeof X_PRESETS)[number]
  timeZone: string
}

export const LINE_SERIES_DEFAULTS: LineSeriesValues = {
  data: 'daily',
  xKey: 'date',
  series: 'series',
  label: 'Sessions, signups and conversions over 31 days',
  height: '280',
  interpolation: 'curve',
  showPoints: true,
  yLines: '5',
  legend: 'horizontal',
  interactiveLegend: false,
  xPreset: NONE,
  timeZone: '',
}

/** `legend`'s attribute, or nothing at its default. */
export const legendAttribute = (legend: (typeof LEGENDS)[number]) =>
  legend !== 'horizontal' && (legend === 'false' ? 'legend={false}' : `legend="${legend}"`)

/** `height`'s attribute, or nothing when it is empty or the default. */
export const heightAttribute = (value: string, fallback = 280) => {
  const height = typedNumber(value)
  return height !== undefined && height !== fallback && `height={${height}}`
}

/**
 * The code for what the preview shows. `data`, `xKey`, `series` and `label`
 * are always written (they are required, and `label` is the accessible name);
 * the rest only when they differ from the default.
 */
export function lineSeriesCode(values: LineSeriesValues) {
  return jsxElement('LineSeries', [
    `data={${values.data}}`,
    stringAttribute('xKey', values.xKey),
    `series={${values.series}}`,
    stringAttribute('label', values.label),
    heightAttribute(values.height),
    values.interpolation !== 'curve' && `interpolation="${values.interpolation}"`,
    !values.showPoints && 'showPoints={false}',
    values.yLines !== '5' && `yLines={${values.yLines}}`,
    legendAttribute(values.legend),
    values.interactiveLegend && 'interactiveLegend',
    values.xPreset !== NONE && `xPreset="${values.xPreset}"`,
    values.timeZone && values.timeZone !== 'UTC' && stringAttribute('timeZone', values.timeZone),
  ])
}

/** A height being typed passes through 2 and 28 on its way to 280; below 120 the plot waits. */
export const previewHeight = (value: string, fallback = 280) => {
  const height = typedNumber(value)
  return height !== undefined && height >= 120 ? height : fallback
}

/** A time zone being typed is not one until `Intl` accepts it; until then the chart stays on UTC. */
export const previewTimeZone = (value: string) => {
  if (!value) return undefined
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value })
    return value
  } catch {
    return undefined
  }
}

/** The legend control's label: the value as the code writes it, capitalized. */
export const legendLabel = (legend: string) =>
  legend === 'false' ? 'false' : legend.charAt(0).toUpperCase() + legend.slice(1)
