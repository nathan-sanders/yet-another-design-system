import { dailyData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Spark playground's state and the code it writes, as plain data so
 * `sparkCode.test.ts` can check it without a browser.
 */

/** The stories' `dailyData(14)`, and a month of the same. */
export const DATASETS = { last14: dailyData(14), last31: dailyData(31) } as const

export type SparkDataset = keyof typeof DATASETS

export const DATA_KEYS = ['sessions', 'signups', 'conversions'] as const
export const TYPES = ['line', 'bar', 'area'] as const

/** The color control: the default (the first categorical color), or a sentiment. */
export const NONE = 'None'
export const COLORS = [NONE, 'positive', 'neutral', 'negative'] as const
export type SparkColor = (typeof COLORS)[number]

/** The tokens `sentiment.positive` and the rest resolve to. */
export const SENTIMENT_TOKENS: Record<Exclude<SparkColor, typeof NONE>, string> = {
  positive: 'var(--data-viz-sentiment-positive)',
  neutral: 'var(--data-viz-sentiment-neutral)',
  negative: 'var(--data-viz-sentiment-negative)',
}

export const ROWS_CODE = `// One row per point, in order. Other properties are ignored.
const last14 = [
${DATASETS.last14
  .slice(0, 3)
  .map(
    (row) =>
      `  { date: "${row.date.slice(0, 10)}", sessions: ${row.sessions}, signups: ${row.signups}, conversions: ${row.conversions} },`,
  )
  .join('\n')}
  // …eleven more days
]`

export interface SparkValues {
  data: SparkDataset
  dataKey: (typeof DATA_KEYS)[number]
  type: (typeof TYPES)[number]
  color: SparkColor
  height: string
  decorative: boolean
  label: string
}

/** The Playground story's args. */
export const SPARK_DEFAULTS: SparkValues = {
  data: 'last14',
  dataKey: 'sessions',
  type: 'line',
  color: NONE,
  height: '96',
  decorative: false,
  label: 'Sessions over 14 days',
}

/**
 * The code for what the preview shows. `data` and `dataKey` are required and
 * always written, then either `label` or `decorative`, one of which the
 * types require; the rest only when they differ from the default.
 */
export function sparkCode(values: SparkValues) {
  const height = typedNumber(values.height)
  return jsxElement('Spark', [
    `data={${values.data}}`,
    stringAttribute('dataKey', values.dataKey),
    values.type !== 'line' && `type="${values.type}"`,
    values.color !== NONE && `color={sentiment.${values.color}}`,
    height !== undefined && height !== 96 && `height={${height}}`,
    values.decorative ? 'decorative' : stringAttribute('label', values.label),
  ])
}
