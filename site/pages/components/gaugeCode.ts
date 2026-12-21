import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Gauge playground's state and the code it writes, as plain data so
 * `gaugeCode.test.ts` can check it without a browser.
 */

/** The stories' `gaugeData()`: a quarter's target by stage. */
export const STAGES = [
  { stage: 'Committed', amount: 62 },
  { stage: 'In progress', amount: 24 },
  { stage: 'Remaining', amount: 14 },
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
export const DATASETS = { stages: STAGES, sentiment: SENTIMENT } as const

export type GaugeDataset = keyof typeof DATASETS

/** What picking a dataset sets the keys and label to, so the chart still draws. */
export const DATASET_KEYS: Record<
  GaugeDataset,
  { nameKey: string; valueKey: string; colorKey: string; label: string }
> = {
  stages: {
    nameKey: 'stage',
    valueKey: 'amount',
    colorKey: '',
    label: 'Quarterly target by stage',
  },
  sentiment: {
    nameKey: 'tone',
    valueKey: 'mentions',
    colorKey: 'color',
    label: 'Brand sentiment this week',
  },
}

const DATA_NAME: Record<GaugeDataset, string> = {
  stages: 'stages',
  sentiment: 'sentimentRows',
}

export const STAGES_CODE = `const stages = [
${STAGES.map((row) => `  { stage: "${row.stage}", amount: ${row.amount} },`).join('\n')}
]`

export const SENTIMENT_CODE = `import { sentiment } from "@/components/Chart"

const sentimentRows = [
  { tone: "Positive", mentions: 612, color: sentiment.positive },
  { tone: "Neutral", mentions: 431, color: sentiment.neutral },
  { tone: "Negative", mentions: 188, color: sentiment.negative },
]`

export const LEGENDS = ['horizontal', 'vertical', 'false'] as const

export interface GaugeValues {
  data: GaugeDataset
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

export const GAUGE_DEFAULTS: GaugeValues = {
  data: 'stages',
  ...DATASET_KEYS.stages,
  center: false,
  height: '200',
  legend: 'horizontal',
  interactiveLegend: false,
}

/** The figure under the arch, as the With metric story draws it. */
export const CENTER_CODE = `<>
  <Text size="sm" color="subtle">Quarterly target</Text>
  <span className="flex items-center gap-2">
    <Text size="2xl" weight="bold" color="emphasized" mono className="tabular-nums">
      1,234
    </Text>
    <Badge color="green" startIcon={TrendingUp}>8%</Badge>
  </span>
</>`

/**
 * The code for what the preview shows. `data`, `nameKey`, `valueKey` and
 * `label` are always written (the first three are required, and `label` is
 * the accessible name); the rest only when they differ from the default.
 */
export function gaugeCode(values: GaugeValues) {
  const height = typedNumber(values.height)
  return jsxElement('Gauge', [
    `data={${DATA_NAME[values.data]}}`,
    stringAttribute('nameKey', values.nameKey),
    stringAttribute('valueKey', values.valueKey),
    values.colorKey && stringAttribute('colorKey', values.colorKey),
    stringAttribute('label', values.label),
    values.center && `center={\n  ${CENTER_CODE.replace(/\n/g, '\n  ')}\n}`,
    height !== undefined && height !== 200 && `height={${height}}`,
    values.legend !== 'horizontal' &&
      (values.legend === 'false' ? 'legend={false}' : `legend="${values.legend}"`),
    values.interactiveLegend && 'interactiveLegend',
  ])
}
