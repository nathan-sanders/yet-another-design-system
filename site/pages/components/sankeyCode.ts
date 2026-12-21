import { sankeyData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Sankey playground's state and the code it writes, as plain data so
 * `sankeyCode.test.ts` can check it without a browser.
 */

/** The stories' four-stage funnel: six nodes, eight flows. */
export const FUNNEL = sankeyData()

/** The Too many nodes story: the same funnel split past twelve nodes. */
export const SPLIT = {
  nodes: [
    ...FUNNEL.nodes,
    { key: 'refund', label: 'Refunded' },
    { key: 'winback', label: 'Win-back' },
    { key: 'dormant', label: 'Dormant' },
    { key: 'reactivated', label: 'Reactivated' },
    { key: 'expired', label: 'Expired' },
    { key: 'archived', label: 'Archived' },
    { key: 'purged', label: 'Purged' },
  ],
  flows: [
    ...FUNNEL.flows,
    { source: 'churned', target: 'refund', value: 900 },
    { source: 'churned', target: 'dormant', value: 1600 },
    { source: 'dormant', target: 'winback', value: 500 },
    { source: 'dormant', target: 'expired', value: 700 },
    { source: 'winback', target: 'reactivated', value: 300 },
    { source: 'expired', target: 'archived', value: 400 },
    { source: 'archived', target: 'purged', value: 200 },
  ],
}

export const DATASETS = { funnel: FUNNEL, split: SPLIT } as const

export type SankeyDataset = keyof typeof DATASETS

/** The names the code gives each dataset's arrays. */
export const DATA_NAMES: Record<SankeyDataset, { nodes: string; flows: string }> = {
  funnel: { nodes: 'nodes', flows: 'flows' },
  split: { nodes: 'splitNodes', flows: 'splitFlows' },
}

export const FUNNEL_CODE = `const nodes = [
${FUNNEL.nodes.map((n) => `  { key: "${n.key}", label: "${n.label}" },`).join('\n')}
]

// By node key, not by position
const flows = [
${FUNNEL.flows.map((f) => `  { source: "${f.source}", target: "${f.target}", value: ${f.value} },`).join('\n')}
]`

export const LEGENDS = ['horizontal', 'vertical', 'false'] as const

export interface SankeyValues {
  data: SankeyDataset
  label: string
  height: string
  legend: (typeof LEGENDS)[number]
}

export const SANKEY_DEFAULTS: SankeyValues = {
  data: 'funnel',
  label: 'Signups by acquisition path',
  height: '320',
  legend: 'horizontal',
}

/**
 * The code for what the preview shows. `nodes`, `flows` and `label` are
 * required and always written; the rest only when they differ from the default.
 */
export function sankeyCode(values: SankeyValues) {
  const names = DATA_NAMES[values.data]
  const height = typedNumber(values.height)
  return jsxElement('Sankey', [
    `nodes={${names.nodes}}`,
    `flows={${names.flows}}`,
    stringAttribute('label', values.label),
    height !== undefined && height !== 320 && `height={${height}}`,
    values.legend !== 'horizontal' &&
      (values.legend === 'false' ? 'legend={false}' : `legend="${values.legend}"`),
  ])
}
