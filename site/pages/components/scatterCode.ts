import { scatterData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute } from '../../docs/jsxCode'
import { LEGENDS, NONE, Y_LINES, heightAttribute, legendAttribute } from './lineSeriesCode'

/**
 * The Scatter playground's state and the code it writes, as plain data so
 * `scatterCode.test.ts` can check it without a browser. The data is the
 * stories' own `scatterData()`: three campaigns, spend against signups.
 */

export const SAMPLE = scatterData()

/** `QUADRANT_LABELS` in the stories, the file's own words. */
export const QUADRANT_LABELS = {
  top: 'High impact',
  bottom: 'Low impact',
  left: 'Low effort',
  right: 'High effort',
}

/** The series control's choices, by the name the code calls them. */
export const SERIES_SETS = {
  campaigns: SAMPLE,
  emailAndSearch: [SAMPLE[2], SAMPLE[0]],
  search: [SAMPLE[0]],
} as const

/** The quadrant control: none, through the middle of the plot, or at `QuadrantThresholds`' lines. */
export const QUADRANTS = [NONE, 'center', 'thresholds'] as const

export const QUADRANT_OPTIONS = {
  center: { labels: QUADRANT_LABELS },
  thresholds: { x: 1000, y: 300, labels: QUADRANT_LABELS },
} as const

/** A series as someone would declare it: the first points, then a count of the rest. */
export function scatterSeriesCode(name: string, series: readonly (typeof SAMPLE)[number][]) {
  const point = (p: { x: number; y: number; label?: string }) =>
    `{ x: ${p.x}, y: ${p.y}${p.label ? `, label: "${p.label}"` : ''} }`
  return `const ${name} = [
${series
  .map((s) => {
    const shown = s.points.slice(0, 2).map(point).join(', ')
    const rest = s.points.length - 2
    return `  {
    key: "${s.key}",
    label: "${s.label}",
    points: [${shown}${rest > 0 ? `, /* … ${rest} more */` : ''}],
  },`
  })
  .join('\n')}
]`
}

export const CAMPAIGNS_CODE = scatterSeriesCode('campaigns', SAMPLE)

export const QUADRANT_LABELS_CODE = `const quadrantLabels = {
${Object.entries(QUADRANT_LABELS)
  .map(([end, text]) => `  ${end}: "${text}",`)
  .join('\n')}
}`

export { LEGENDS, NONE, Y_LINES }

export interface ScatterValues {
  series: keyof typeof SERIES_SETS
  label: string
  xLabel: string
  yLabel: string
  height: string
  yLines: (typeof Y_LINES)[number]
  legend: (typeof LEGENDS)[number]
  interactiveLegend: boolean
  quadrant: (typeof QUADRANTS)[number]
}

export const SCATTER_DEFAULTS: ScatterValues = {
  series: 'campaigns',
  label: 'Signups against spend, by campaign',
  xLabel: 'Spend',
  yLabel: 'Signups',
  height: '280',
  yLines: '5',
  legend: 'horizontal',
  interactiveLegend: false,
  quadrant: NONE,
}

/** `quadrant`'s attribute, or nothing when the plain form is drawn. */
const quadrantAttribute = (quadrant: ScatterValues['quadrant']) =>
  quadrant === 'center'
    ? 'quadrant={{ labels: quadrantLabels }}'
    : quadrant === 'thresholds' &&
      `quadrant={{ x: ${QUADRANT_OPTIONS.thresholds.x}, y: ${QUADRANT_OPTIONS.thresholds.y}, labels: quadrantLabels }}`

/**
 * The code for what the preview shows. `series`, `label`, `xLabel` and
 * `yLabel` are required and always written; the rest only when they differ
 * from the default.
 */
export function scatterCode(values: ScatterValues) {
  return jsxElement('Scatter', [
    `series={${values.series}}`,
    stringAttribute('label', values.label),
    stringAttribute('xLabel', values.xLabel),
    stringAttribute('yLabel', values.yLabel),
    heightAttribute(values.height),
    values.quadrant === NONE && values.yLines !== '5' && `yLines={${values.yLines}}`,
    legendAttribute(values.legend),
    values.interactiveLegend && 'interactiveLegend',
    quadrantAttribute(values.quadrant),
  ])
}
