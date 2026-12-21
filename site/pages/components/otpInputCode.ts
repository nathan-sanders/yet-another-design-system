import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The OTPInput playground's state and the code it writes, as plain data so
 * `otpInputCode.test.ts` can check it without a browser.
 */
export const SIZES = ['small', 'default', 'large'] as const
/** Base UI's `validationType` values, `numeric` the default. */
export const VALIDATION_TYPES = ['numeric', 'alpha', 'alphanumeric', 'none'] as const
/** The counts anybody sends, as Figma's `Length` axis draws them, and one longer. */
export const LENGTHS = ['4', '6', '8'] as const

export interface OTPInputValues {
  length: (typeof LENGTHS)[number]
  ariaLabel: string
  size: (typeof SIZES)[number]
  validationType: (typeof VALIDATION_TYPES)[number]
  mask: boolean
  invalid: boolean
  disabled: boolean
}

export const OTP_INPUT_DEFAULTS: OTPInputValues = {
  length: '6',
  ariaLabel: 'Verification code',
  size: 'default',
  validationType: 'numeric',
  mask: false,
  invalid: false,
  disabled: false,
}

/**
 * The code for what the preview shows. `length` is always written, since it
 * is required, and `aria-label` whenever it holds something; the rest only
 * when they differ from the default.
 */
export function otpInputCode(values: OTPInputValues) {
  return jsxElement('OTPInput', [
    `length={${values.length}}`,
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
    values.size !== OTP_INPUT_DEFAULTS.size && `size="${values.size}"`,
    values.validationType !== OTP_INPUT_DEFAULTS.validationType &&
      `validationType="${values.validationType}"`,
    values.mask && 'mask',
    values.invalid && 'invalid',
    values.disabled && 'disabled',
  ])
}
