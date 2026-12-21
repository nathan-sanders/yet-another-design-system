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
 * The VerticalBar playground's state and the code it writes, as plain data so
 * `verticalBarCode.test.ts` can check it without a browser. The data and the
 * series order are the stories' own.
 */

/** The stories' three series: the smallest at the bottom of a stack. */
export const SERIES = [
  { key: 'conversions', label: 'Conversions' },
  { key: 'signups', label: 'Signups' },
  { key: 'sessions', label: 'Sessions' },
]

export const SESSIONS = [{ key: 'sessions', label: 'Sessions' }]

export const DATASETS = {
  daily: dailyData(31),
  fortnight: dailyData(14),
  monthly: monthlyData(),
} as const

export const SERIES_SETS = { series: SERIES, sessions: SESSIONS } as const

export const DAILY_CODE = rowsCode('daily', DATASETS.daily)
export const SERIES_CODE = seriesCode('series', SERIES)

/** `showTotal`'s choices: `None` leaves it to follow `stacked`. */
export const SHOW_TOTALS = [NONE, 'true', 'false'] as const
export { LEGENDS, NONE, X_PRESETS, Y_LINES }

export interface VerticalBarValues {
  data: keyof typeof DATASETS
  xKey: string
  series: keyof typeof SERIES_SETS
  label: string
  height: string
  stacked: boolean
  showTotal: (typeof SHOW_TOTALS)[number]
  accessibilityOverlay: boolean
  yLines: (typeof Y_LINES)[number]
  legend: (typeof LEGENDS)[number]
  interactiveLegend: boolean
  xPreset: (typeof X_PRESETS)[number]
  timeZone: string
}

/** The Storybook Playground's: stacked, because there the three series sum to something. */
export const VERTICAL_BAR_DEFAULTS: VerticalBarValues = {
  data: 'daily',
  xKey: 'date',
  series: 'series',
  label: 'Sessions, signups and conversions over 31 days',
  height: '280',
  stacked: true,
  showTotal: NONE,
  accessibilityOverlay: false,
  yLines: '5',
  legend: 'horizontal',
  interactiveLegend: false,
  xPreset: NONE,
  timeZone: '',
}

/**
 * The code for what the preview shows. `data`, `xKey`, `series` and `label`
 * are always written; the rest only when they differ from the component's
 * default, so `stacked` is written when it is on.
 */
export function verticalBarCode(values: VerticalBarValues) {
  return jsxElement('VerticalBar', [
    `data={${values.data}}`,
    stringAttribute('xKey', values.xKey),
    `series={${values.series}}`,
    stringAttribute('label', values.label),
    heightAttribute(values.height),
    values.stacked && 'stacked',
    values.showTotal !== NONE && (values.showTotal === 'true' ? 'showTotal' : 'showTotal={false}'),
    values.accessibilityOverlay && 'accessibilityOverlay',
    values.yLines !== '5' && `yLines={${values.yLines}}`,
    legendAttribute(values.legend),
    values.interactiveLegend && 'interactiveLegend',
    values.xPreset !== NONE && `xPreset="${values.xPreset}"`,
    values.timeZone && values.timeZone !== 'UTC' && stringAttribute('timeZone', values.timeZone),
  ])
}
