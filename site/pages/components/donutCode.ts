import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Donut playground's state and the code it writes, as plain data so
 * `donutCode.test.ts` can check it without a browser.
 */

/** The stories' `sliceData(6)`: sessions by browser. */
export const BROWSERS = [
  { browser: 'Chrome', sessions: 4820 },
  { browser: 'Safari', sessions: 2140 },
  { browser: 'Firefox', sessions: 980 },
  { browser: 'Edge', sessions: 620 },
  { browser: 'Opera', sessions: 310 },
  { browser: 'Brave', sessions: 180 },
]

/** `sliceData(8)`: two more, past where a donut stops working. */
export const BROWSERS_ALL = [
  ...BROWSERS,
  { browser: 'Vivaldi', sessions: 90 },
  { browser: 'Arc', sessions: 40 },
]

/**
 * The Sentiment story's rows, each with its own color. In code the colors are
 * `sentiment.positive` and so on from the library; here they are the tokens
 * those resolve to, so the file needs no import to run in node.
 */
export const SENTIMENT = [
  { tone: 'Positive', mentions: 612, color: 'var(--data-viz-sentiment-positive)' },
  { tone: 'Neutral', mentions: 431, color: 'var(--data-viz-sentiment-neutral)' },
  { tone: 'Negative', mentions: 188, color: 'var(--data-viz-sentiment-negative)' },
]

/** The data control's choices, by the name the code calls them. */
export const DATASETS = {
  browsers: BROWSERS,
  browsersAll: BROWSERS_ALL,
  sentiment: SENTIMENT,
} as const

export type DonutDataset = keyof typeof DATASETS

/** What picking a dataset sets the keys and label to, so the chart still draws. */
export const DATASET_KEYS: Record<
  DonutDataset,
  { nameKey: string; valueKey: string; colorKey: string; label: string }
> = {
  browsers: {
    nameKey: 'browser',
    valueKey: 'sessions',
    colorKey: '',
    label: 'Sessions by browser',
  },
  browsersAll: {
    nameKey: 'browser',
    valueKey: 'sessions',
    colorKey: '',
    label: 'Sessions by browser, eight slices',
  },
  sentiment: {
    nameKey: 'tone',
    valueKey: 'mentions',
    colorKey: 'color',
    label: 'Brand sentiment this week',
  },
}

export const BROWSERS_CODE = `const browsers = [
${BROWSERS.map((row) => `  { browser: "${row.browser}", sessions: ${row.sessions} },`).join('\n')}
]`

export const SENTIMENT_CODE = `import { sentiment } from "@/components/Chart"

const sentimentRows = [
  { tone: "Positive", mentions: 612, color: sentiment.positive },
  { tone: "Neutral", mentions: 431, color: sentiment.neutral },
  { tone: "Negative", mentions: 188, color: sentiment.negative },
]`

export const LEGENDS = ['horizontal', 'vertical', 'false'] as const

export interface DonutValues {
  data: DonutDataset
  nameKey: string
  valueKey: string
  /** As typed: empty means the prop is left out. */
  colorKey: string
  label: string
  center: boolean
  height: string
  legend: (typeof LEGENDS)[number]
  interactiveLegend: boolean
}

export const DONUT_DEFAULTS: DonutValues = {
  data: 'browsers',
  ...DATASET_KEYS.browsers,
  center: false,
  height: '280',
  legend: 'horizontal',
  interactiveLegend: false,
}

/** The hole's figure for a dataset: its total, and what it counts. */
export function centerFigure(data: DonutDataset) {
  const rows: readonly Record<string, unknown>[] = DATASETS[data]
  const { valueKey } = DATASET_KEYS[data]
  const total = rows.reduce((sum, row) => sum + (row[valueKey] as number), 0)
  return {
    caption: data === 'sentiment' ? 'Total mentions' : 'Total sessions',
    total: new Intl.NumberFormat('en-US').format(total),
  }
}

/** The hole's figure, as the code writes it. */
export function centerCode(data: DonutDataset) {
  const { caption, total } = centerFigure(data)
  return `<>
  <Text size="sm" color="subtle">${caption}</Text>
  <Text size="3xl" weight="semibold" color="emphasized">${total}</Text>
</>`
}

/** The name the code gives each dataset's array. */
const DATA_NAME: Record<DonutDataset, string> = {
  browsers: 'browsers',
  browsersAll: 'browsersAll',
  sentiment: 'sentimentRows',
}

/**
 * The code for what the preview shows. `data`, `nameKey`, `valueKey` and
 * `label` are always written (the first three are required, and `label` is
 * the accessible name); the rest only when they differ from the default.
 */
export function donutCode(values: DonutValues) {
  const height = typedNumber(values.height)
  return jsxElement('Donut', [
    `data={${DATA_NAME[values.data]}}`,
    stringAttribute('nameKey', values.nameKey),
    stringAttribute('valueKey', values.valueKey),
    values.colorKey && stringAttribute('colorKey', values.colorKey),
    stringAttribute('label', values.label),
    values.center && `center={\n  ${centerCode(values.data).replace(/\n/g, '\n  ')}\n}`,
    height !== undefined && height !== 280 && `height={${height}}`,
    values.legend !== 'horizontal' &&
      (values.legend === 'false' ? 'legend={false}' : `legend="${values.legend}"`),
    values.interactiveLegend && 'interactiveLegend',
  ])
}
