import { dailyData, monthlyData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute } from '../../docs/jsxCode'
import {
  LEGENDS,
  NONE,
  X_PRESETS,
  Y_LINES,
  heightAttribute,
  legendAttribute,
  rowsCode,
  seriesCode,
} from './lineSeriesCode'

/**
 * The AreaSeries playground's state and the code it writes, as plain data so
 * `areaSeriesCode.test.ts` can check it without a browser. The data is the
 * stories' own `dailyData` and `monthlyData`.
 */

/** The stories' two series, largest first: an opaque `solid` fill paints back to front. */
export const SERIES = [
  { key: 'sessions', label: 'Sessions' },
  { key: 'signups', label: 'Signups' },
]

/** The same two the wrong way round, as `PaintOrder` draws them: the larger one is buried. */
export const SMALLEST_FIRST = [...SERIES].reverse()

export const SESSIONS = [{ key: 'sessions', label: 'Sessions' }]

export const DATASETS = {
  daily: dailyData(31),
  fortnight: dailyData(14),
  monthly: monthlyData(),
} as const

export const SERIES_SETS = {
  series: SERIES,
  smallestFirst: SMALLEST_FIRST,
  sessions: SESSIONS,
} as const

export const DAILY_CODE = rowsCode('daily', DATASETS.daily)
export const SERIES_CODE = seriesCode('series', SERIES)

export const INTERPOLATIONS = ['curve', 'linear'] as const
export const FILLS = ['solid', 'gradient'] as const
export { LEGENDS, NONE, X_PRESETS, Y_LINES }

export interface AreaSeriesValues {
  data: keyof typeof DATASETS
  xKey: string
  series: keyof typeof SERIES_SETS
  label: string
  height: string
  interpolation: (typeof INTERPOLATIONS)[number]
  fill: (typeof FILLS)[number]
  yLines: (typeof Y_LINES)[number]
  legend: (typeof LEGENDS)[number]
  interactiveLegend: boolean
  xPreset: (typeof X_PRESETS)[number]
  timeZone: string
}

export const AREA_SERIES_DEFAULTS: AreaSeriesValues = {
  data: 'daily',
  xKey: 'date',
  series: 'series',
  label: 'Sessions and signups over 31 days',
  height: '280',
  interpolation: 'curve',
  fill: 'solid',
  yLines: '5',
  legend: 'horizontal',
  interactiveLegend: false,
  xPreset: NONE,
  timeZone: '',
}

/**
 * The code for what the preview shows. `data`, `xKey`, `series` and `label`
 * are always written; the rest only when they differ from the default.
 */
export function areaSeriesCode(values: AreaSeriesValues) {
  return jsxElement('AreaSeries', [
    `data={${values.data}}`,
    stringAttribute('xKey', values.xKey),
    `series={${values.series}}`,
    stringAttribute('label', values.label),
    heightAttribute(values.height),
    values.interpolation !== 'curve' && `interpolation="${values.interpolation}"`,
    values.fill !== 'solid' && `fill="${values.fill}"`,
    values.yLines !== '5' && `yLines={${values.yLines}}`,
    legendAttribute(values.legend),
    values.interactiveLegend && 'interactiveLegend',
    values.xPreset !== NONE && `xPreset="${values.xPreset}"`,
    values.timeZone && values.timeZone !== 'UTC' && stringAttribute('timeZone', values.timeZone),
  ])
}
