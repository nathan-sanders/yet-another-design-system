import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Field playground's state and the code it writes, as plain data so
 * `fieldCode.test.ts` can check it without a browser.
 */
export const VALIDATION_MODES = ['onSubmit', 'onBlur', 'onChange'] as const

/** The control the preview wraps: required, so a validation mode has something to find. */
export const FIELD_CHILD = '<Input required placeholder="Ada Lovelace" />'

export interface FieldValues {
  label: string
  /** As typed: empty means the prop is left out. */
  description: string
  error: string
  invalid: boolean
  disabled: boolean
  validationMode: (typeof VALIDATION_MODES)[number]
  nativeLabel: boolean
}

export const FIELD_DEFAULTS: FieldValues = {
  label: 'Display name',
  description: 'Shown next to your comments',
  error: '',
  invalid: false,
  disabled: false,
  validationMode: 'onSubmit',
  nativeLabel: true,
}

/**
 * The code for what the preview shows: the Field's opening tag with every
 * default left out (one line while it fits, then one attribute a line), and
 * the Input inside it on a line of its own.
 */
export function fieldCode(values: FieldValues) {
  const open = jsxElement('Field', [
    stringAttribute('label', values.label),
    values.description && stringAttribute('description', values.description),
    values.error && stringAttribute('error', values.error),
    values.invalid && 'invalid',
    values.disabled && 'disabled',
    values.validationMode !== FIELD_DEFAULTS.validationMode &&
      `validationMode="${values.validationMode}"`,
    !values.nativeLabel && 'nativeLabel={false}',
  ]).replace(/ ?\/>$/, '>')
  return `${open}\n  ${FIELD_CHILD}\n</Field>`
}
