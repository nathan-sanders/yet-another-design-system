import { jsxElement, stringAttribute, textChildren } from '../../docs/jsxCode'

/**
 * The Switch playground's state and the code it writes, as plain data so
 * `switchCode.test.ts` can check it without a browser.
 */
export interface SwitchValues {
  label: string
  description: string
  inContainer: boolean
  /** The container's slot, as text. Only drawn when `inContainer` is on. */
  children: string
  defaultChecked: boolean
  invalid: boolean
  disabled: boolean
}

/** The name the preview gives a switch whose label was cleared, so it is never unnamed. */
export const UNLABELED = 'Switch'

export const SWITCH_DEFAULTS: SwitchValues = {
  label: 'Aeroplane mode',
  description: '',
  inContainer: false,
  children: '',
  defaultChecked: false,
  invalid: false,
  disabled: false,
}

/**
 * The code for what the preview shows, with every default left out. The
 * slot is written only when the card is on, since that is the only place
 * Switch draws it.
 */
export function switchCode(values: SwitchValues) {
  const slot = values.inContainer && values.children ? values.children : ''
  return jsxElement(
    'Switch',
    [
      values.label ? stringAttribute('label', values.label) : `aria-label="${UNLABELED}"`,
      values.description && stringAttribute('description', values.description),
      values.inContainer && 'inContainer',
      values.defaultChecked && 'defaultChecked',
      values.invalid && 'invalid',
      values.disabled && 'disabled',
    ],
    slot ? textChildren(slot) : undefined,
  )
}
