import { placeholder, sentiment } from '../../../src/components/Chart/palette'
import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The StackedBar playground's state and the code it writes, as plain data so
 * `stackedBarCode.test.ts` can check it without a browser. The segments are
 * the stories' own.
 */

/** The stories' campaign budget. */
export const BUDGET = [
  { label: 'Paid', value: 3200 },
  { label: 'Allocated', value: 4800 },
  { label: 'Unallocated', value: 2000 },
]

/** Nothing spent or allocated yet: `NothingToShow`'s. */
export const EMPTY_BUDGET = [
  { label: 'Paid', value: 0 },
  { label: 'Allocated', value: 0 },
]

/** `StatusColors`' portfolio health: a scale, so each part brings its own color. */
export const HEALTH = [
  { label: 'Off track', value: 0, color: sentiment.negative },
  { label: 'On track', value: 3, color: sentiment.positive },
  { label: 'Not started', value: 1, color: placeholder },
]

/** The segment choices, by the name the code calls them. */
export const SEGMENT_SETS = { budget: BUDGET, health: HEALTH, emptyBudget: EMPTY_BUDGET } as const

export const BUDGET_CODE = `const budget = [
${BUDGET.map((s) => `  { label: "${s.label}", value: ${s.value} },`).join('\n')}
]`

/** `StatusColors`' segments, with the sentiment and placeholder colors the chart family exports. */
export const HEALTH_CODE = `import { placeholder, sentiment } from "@/components/Chart"

const health = [
  { label: "Off track", value: 0, color: sentiment.negative },
  { label: "On track", value: 3, color: sentiment.positive },
  { label: "Not started", value: 1, color: placeholder },
]`

export const SIZES = ['default', 'small'] as const

export interface StackedBarValues {
  segments: keyof typeof SEGMENT_SETS
  label: string
  decorative: boolean
  size: (typeof SIZES)[number]
}

export const STACKED_BAR_DEFAULTS: StackedBarValues = {
  segments: 'budget',
  label: 'Campaign budget',
  decorative: false,
  size: 'default',
}

/**
 * The code for what the preview shows. `segments` is always written, then
 * either `label` or `decorative`, since the type takes exactly one of them.
 */
export function stackedBarCode(values: StackedBarValues) {
  return jsxElement('StackedBar', [
    values.decorative ? 'decorative' : stringAttribute('label', values.label),
    `segments={${values.segments}}`,
    values.size !== 'default' && `size="${values.size}"`,
  ])
}
