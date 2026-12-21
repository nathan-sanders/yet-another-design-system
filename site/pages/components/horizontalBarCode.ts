import { channelData, longLabelData, sliceData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'
import { LEGENDS, NONE, Y_LINES, legendAttribute, rowsCode, seriesCode } from './lineSeriesCode'

/**
 * The HorizontalBar playground's state and the code it writes, as plain data
 * so `horizontalBarCode.test.ts` can check it without a browser. The data is
 * the stories' own: `sliceData(8)`, `channelData()` and `longLabelData()`.
 */

export const SESSIONS = [{ key: 'sessions', label: 'Sessions' }]

/** `StackedAndGrouped`'s three series: the smallest nearest the baseline. */
export const CHANNEL_SERIES = [
  { key: 'conversions', label: 'Conversions' },
  { key: 'signups', label: 'Signups' },
  { key: 'sessions', label: 'Sessions' },
]

export const RESPONSES = [{ key: 'responses', label: 'Responses' }]

export const DATASETS = {
  browsers: sliceData(8),
  channels: channelData(),
  questions: longLabelData(),
} as const

export const SERIES_SETS = {
  sessions: SESSIONS,
  channelSeries: CHANNEL_SERIES,
  responses: RESPONSES,
} as const

/** What each data choice is keyed by, so picking one keeps the chart drawable. */
export const DATASET_KEYS: Record<
  keyof typeof DATASETS,
  { yKey: string; series: keyof typeof SERIES_SETS; label: string }
> = {
  browsers: { yKey: 'browser', series: 'sessions', label: 'Sessions by browser' },
  channels: {
    yKey: 'channel',
    series: 'channelSeries',
    label: 'Sessions, signups and conversions by channel',
  },
  questions: {
    yKey: 'question',
    series: 'responses',
    label: 'Help center questions by number of responses',
  },
}

export const BROWSERS_CODE = rowsCode('browsers', DATASETS.browsers, { shown: Infinity })
export const CHANNELS_CODE = rowsCode('channels', DATASETS.channels, { shown: Infinity })
export const CHANNEL_SERIES_CODE = seriesCode('channelSeries', CHANNEL_SERIES)

/** `showTotal`'s choices: `None` leaves it to follow `stacked`. */
export const SHOW_TOTALS = [NONE, 'true', 'false'] as const
export { LEGENDS, NONE, Y_LINES as X_LINES }

export interface HorizontalBarValues {
  data: keyof typeof DATASETS
  yKey: string
  series: keyof typeof SERIES_SETS
  label: string
  /** As typed: empty means the prop is left out and the height follows the rows. */
  height: string
  stacked: boolean
  showTotal: (typeof SHOW_TOTALS)[number]
  accessibilityOverlay: boolean
  xLines: (typeof Y_LINES)[number]
  legend: (typeof LEGENDS)[number]
  interactiveLegend: boolean
}

/** The Storybook Playground's chart: eight browsers, one series. */
export const HORIZONTAL_BAR_DEFAULTS: HorizontalBarValues = {
  data: 'browsers',
  yKey: 'browser',
  series: 'sessions',
  label: 'Sessions by browser',
  height: '',
  stacked: false,
  showTotal: NONE,
  accessibilityOverlay: false,
  xLines: '5',
  legend: 'horizontal',
  interactiveLegend: false,
}

/**
 * The code for what the preview shows. `data`, `yKey`, `series` and `label`
 * are always written; the rest only when they differ from the default.
 * `height` has no fixed default, so any number typed is written.
 */
export function horizontalBarCode(values: HorizontalBarValues) {
  const height = typedNumber(values.height)
  return jsxElement('HorizontalBar', [
    `data={${values.data}}`,
    stringAttribute('yKey', values.yKey),
    `series={${values.series}}`,
    stringAttribute('label', values.label),
    height !== undefined && `height={${height}}`,
    values.stacked && 'stacked',
    values.showTotal !== NONE && (values.showTotal === 'true' ? 'showTotal' : 'showTotal={false}'),
    values.accessibilityOverlay && 'accessibilityOverlay',
    values.xLines !== '5' && `xLines={${values.xLines}}`,
    legendAttribute(values.legend),
    values.interactiveLegend && 'interactiveLegend',
  ])
}
