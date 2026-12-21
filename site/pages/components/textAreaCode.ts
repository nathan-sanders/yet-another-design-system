import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The TextArea playground's state and the code it writes, as plain data so
 * `textAreaCode.test.ts` can check it without a browser.
 */
export const SIZES = ['small', 'default', 'large'] as const
export const RESIZES = ['vertical', 'none'] as const

export interface TextAreaValues {
  ariaLabel: string
  placeholder: string
  defaultValue: string
  size: (typeof SIZES)[number]
  /** As typed: empty, or 3, means the prop is left out. */
  rows: string
  resize: (typeof RESIZES)[number]
  /** As typed: empty means no counter. */
  maxLength: string
  invalid: boolean
  disabled: boolean
}

export const TEXT_AREA_DEFAULTS: TextAreaValues = {
  ariaLabel: 'Description',
  placeholder: 'Describe the change...',
  defaultValue: '',
  size: 'default',
  rows: '3',
  resize: 'vertical',
  maxLength: '',
  invalid: false,
  disabled: false,
}

/** A typed whole number, or nothing when the field is empty or not one. */
export const typedInteger = (value: string) => {
  const number = Number(value)
  return value.trim() !== '' && Number.isInteger(number) ? number : undefined
}

/**
 * The code for what the preview shows. `aria-label`, `placeholder` and
 * `defaultValue` are written whenever they hold something, since none has a
 * default; the rest only when they differ from it.
 */
export function textAreaCode(values: TextAreaValues) {
  const rows = typedInteger(values.rows)
  const maxLength = typedInteger(values.maxLength)
  return jsxElement('TextArea', [
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
    values.placeholder && stringAttribute('placeholder', values.placeholder),
    values.defaultValue && stringAttribute('defaultValue', values.defaultValue),
    values.size !== TEXT_AREA_DEFAULTS.size && `size="${values.size}"`,
    rows !== undefined && rows !== 3 && `rows={${rows}}`,
    values.resize !== TEXT_AREA_DEFAULTS.resize && `resize="${values.resize}"`,
    maxLength !== undefined && `maxLength={${maxLength}}`,
    values.invalid && 'invalid',
    values.disabled && 'disabled',
  ])
}
