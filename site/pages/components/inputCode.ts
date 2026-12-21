import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Input playground's state and the code it writes, as plain data so
 * `inputCode.test.ts` can check it without a browser.
 */
export const SIZES = ['small', 'default', 'large'] as const
export const APPEARANCES = ['default', 'ghost'] as const
/** The native types a text field really takes; `type` itself is any HTML input type. */
export const TYPES = ['text', 'email', 'password', 'search', 'url', 'tel'] as const

export interface InputValues {
  ariaLabel: string
  type: (typeof TYPES)[number]
  placeholder: string
  size: (typeof SIZES)[number]
  appearance: (typeof APPEARANCES)[number]
  invalid: boolean
  disabled: boolean
}

export const INPUT_DEFAULTS: InputValues = {
  ariaLabel: 'Email',
  type: 'text',
  placeholder: 'ada@example.com',
  size: 'default',
  appearance: 'default',
  invalid: false,
  disabled: false,
}

/**
 * The code for what the preview shows. `aria-label` and `placeholder` are
 * written whenever they hold something, since neither has a default; the rest
 * only when they differ from it.
 */
export function inputCode(values: InputValues) {
  return jsxElement('Input', [
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
    values.type !== INPUT_DEFAULTS.type && `type="${values.type}"`,
    values.placeholder && stringAttribute('placeholder', values.placeholder),
    values.size !== INPUT_DEFAULTS.size && `size="${values.size}"`,
    values.appearance !== INPUT_DEFAULTS.appearance && `appearance="${values.appearance}"`,
    values.invalid && 'invalid',
    values.disabled && 'disabled',
  ])
}
