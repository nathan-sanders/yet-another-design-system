import { describe, expect, it } from 'vitest'

import { OTP_INPUT_DEFAULTS, otpInputCode } from './otpInputCode'

describe('otpInputCode', () => {
  it('writes the length and the name, and leaves every default out', () => {
    expect(otpInputCode(OTP_INPUT_DEFAULTS)).toBe(
      '<OTPInput length={6} aria-label="Verification code" />',
    )
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      otpInputCode({
        ...OTP_INPUT_DEFAULTS,
        ariaLabel: '',
        length: '4',
        size: 'small',
        mask: true,
      }),
    ).toBe('<OTPInput length={4} size="small" mask />')
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      otpInputCode({
        ...OTP_INPUT_DEFAULTS,
        size: 'large',
        validationType: 'alphanumeric',
        invalid: true,
        disabled: true,
      }),
    ).toBe(`<OTPInput
  length={6}
  aria-label="Verification code"
  size="large"
  validationType="alphanumeric"
  invalid
  disabled
/>`)
  })
})
