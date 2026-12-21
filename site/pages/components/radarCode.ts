import { radarData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Radar playground's state and the code it writes, as plain data so
 * `radarCode.test.ts` can check it without a browser.
 */

/** The stories' `radarData(5)` and `radarData(6)`: three models across five or six dimensions. */
export const DATASETS = { fiveAxes: radarData(5), sixAxes: radarData(6) } as const

export type RadarDataset = keyof typeof DATASETS

/** The stories' three series, and the first two of them. */
export const SERIES_SETS = {
  threeModels: [
    { key: 'modelA', label: 'Model A' },
    { key: 'modelB', label: 'Model B' },
    { key: 'modelC', label: 'Model C' },
  ],
  twoModels: [
    { key: 'modelA', label: 'Model A' },
    { key: 'modelB', label: 'Model B' },
  ],
} as const

export type RadarSeriesSet = keyof typeof SERIES_SETS

export const FIVE_AXES_CODE = `const fiveAxes = [
${DATASETS.fiveAxes
  .map(
    (row) =>
      `  { dimension: "${row.dimension}", modelA: ${row.modelA}, modelB: ${row.modelB}, modelC: ${row.modelC} },`,
  )
  .join('\n')}
]

const threeModels = [
${SERIES_SETS.threeModels.map((s) => `  { key: "${s.key}", label: "${s.label}" },`).join('\n')}
]`

export const LEGENDS = ['horizontal', 'vertical', 'false'] as const

export interface RadarValues {
  data: RadarDataset
  axisKey: string
  series: RadarSeriesSet
  label: string
  height: string
  showScale: boolean
  legend: (typeof LEGENDS)[number]
  interactiveLegend: boolean
}

export const RADAR_DEFAULTS: RadarValues = {
  data: 'fiveAxes',
  axisKey: 'dimension',
  series: 'threeModels',
  label: 'Three models compared across five dimensions',
  height: '320',
  showScale: false,
  legend: 'horizontal',
  interactiveLegend: false,
}

/**
 * The code for what the preview shows. `data`, `axisKey`, `series` and
 * `label` are required and always written; the rest only when they differ
 * from the default.
 */
export function radarCode(values: RadarValues) {
  const height = typedNumber(values.height)
  return jsxElement('Radar', [
    `data={${values.data}}`,
    stringAttribute('axisKey', values.axisKey),
    `series={${values.series}}`,
    stringAttribute('label', values.label),
    height !== undefined && height !== 320 && `height={${height}}`,
    values.showScale && 'showScale',
    values.legend !== 'horizontal' &&
      (values.legend === 'false' ? 'legend={false}' : `legend="${values.legend}"`),
    values.interactiveLegend && 'interactiveLegend',
  ])
}
