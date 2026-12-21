import { describe, expect, it } from 'vitest'

import { DEFAULTS, themeControlCode } from './themeControlCode'

describe('themeControlCode', () => {
  it('leaves every default out', () => {
    expect(themeControlCode(DEFAULTS)).toBe('<ThemeControl />')
  })

  it('writes a controlled button with the handler that keeps it in step', () => {
    expect(themeControlCode({ ...DEFAULTS, theme: 'dark' })).toBe(
      '<ThemeControl theme="dark" onThemeChange={setTheme} />',
    )
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(themeControlCode({ ...DEFAULTS, defaultTheme: 'dark', disabled: true })).toBe(
      '<ThemeControl defaultTheme="dark" disabled />',
    )
  })
})
