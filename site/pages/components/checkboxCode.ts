import { jsxElement, stringAttribute, textChildren } from '../../docs/jsxCode'

/**
 * The Checkbox playground's state and the code it writes, as plain data so
 * `checkboxCode.test.ts` can check it without a browser.
 */
export interface CheckboxValues {
  label: string
  description: string
  inContainer: boolean
  /** The container's slot, as text. Only drawn when `inContainer` is on. */
  children: string
  defaultChecked: boolean
  indeterminate: boolean
  invalid: boolean
  disabled: boolean
}

/** The name the preview gives a checkbox whose label was cleared, so it is never unnamed. */
export const UNLABELED = 'Checkbox'

export const CHECKBOX_DEFAULTS: CheckboxValues = {
  label: 'Email me about updates',
  description: '',
  inContainer: false,
  children: '',
  defaultChecked: false,
  indeterminate: false,
  invalid: false,
  disabled: false,
}

/**
 * The code for what the preview shows, with every default left out. The
 * slot is written only when the card is on, since that is the only place
 * Checkbox draws it.
 */
export function checkboxCode(values: CheckboxValues) {
  const slot = values.inContainer && values.children ? values.children : ''
  return jsxElement(
    'Checkbox',
    [
      values.label ? stringAttribute('label', values.label) : `aria-label="${UNLABELED}"`,
      values.description && stringAttribute('description', values.description),
      values.inContainer && 'inContainer',
      values.defaultChecked && 'defaultChecked',
      values.indeterminate && 'indeterminate',
      values.invalid && 'invalid',
      values.disabled && 'disabled',
    ],
    slot ? textChildren(slot) : undefined,
  )
}
