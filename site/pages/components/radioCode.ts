import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Radio playground's state and the code it writes, as plain data so
 * `radioCode.test.ts` can check it without a browser. A Radio does nothing
 * outside a `Radio.Group`, so the preview and the code are a group of three:
 * `label` and `description` set the first option, the rest set all three.
 */
export const OPTIONS = [
  { value: 'date', label: 'Date' },
  { value: 'name', label: 'Name' },
  { value: 'type', label: 'Type' },
] as const

export const ORIENTATIONS = ['vertical', 'horizontal'] as const

export interface RadioValues {
  label: string
  description: string
  inContainer: boolean
  invalid: boolean
  disabled: boolean
  /** `Radio.Group`'s, so the code shows where it goes. */
  orientation: (typeof ORIENTATIONS)[number]
}

export const RADIO_DEFAULTS: RadioValues = {
  label: OPTIONS[0].label,
  description: '',
  inContainer: false,
  invalid: false,
  disabled: false,
  orientation: 'vertical',
}

/** The name the preview gives the first option when its label is cleared. */
export const UNLABELED = 'Date'

/** One option's code, at the first option's label and description or its own. */
function optionCode(values: RadioValues, index: number) {
  const option = OPTIONS[index]
  const first = index === 0
  const label = first ? values.label : option.label
  return jsxElement('Radio', [
    `value="${option.value}"`,
    label ? stringAttribute('label', label) : `aria-label="${UNLABELED}"`,
    first && values.description && stringAttribute('description', values.description),
    values.inContainer && 'inContainer',
    values.invalid && 'invalid',
    values.disabled && 'disabled',
  ])
}

/** The whole group, every default left out, each option indented inside it. */
export function radioCode(values: RadioValues) {
  const open = [
    'Radio.Group',
    values.orientation !== RADIO_DEFAULTS.orientation && `orientation="${values.orientation}"`,
    'aria-label="Sort by"',
    `defaultValue="${OPTIONS[0].value}"`,
  ]
    .filter(Boolean)
    .join(' ')
  const options = OPTIONS.map((_, i) => optionCode(values, i).replace(/^/gm, '  ')).join('\n')
  return `<${open}>\n${options}\n</Radio.Group>`
}
