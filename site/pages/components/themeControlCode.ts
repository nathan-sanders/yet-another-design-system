import { jsxElement } from '../../docs/jsxCode'

/**
 * The ThemeControl playground's state and the code it writes, as plain data
 * so `themeControlCode.test.ts` can check it without a browser.
 */
export const THEMES = ['light', 'dark'] as const

/** The `theme` control's empty choice: left out, the button keeps its own state. */
export const NONE = 'None'

export const THEME_CHOICES = [NONE, ...THEMES] as const

export interface Values {
  theme: (typeof THEME_CHOICES)[number]
  defaultTheme: (typeof THEMES)[number]
  disabled: boolean
}

export const DEFAULTS: Values = {
  theme: NONE,
  defaultTheme: 'light',
  disabled: false,
}

/**
 * The code for what the preview shows, defaults left out. A controlled
 * button is written with the handler that keeps it in step, since `theme`
 * alone would never change.
 */
export function themeControlCode(values: Values) {
  const controlled = values.theme !== NONE
  return jsxElement('ThemeControl', [
    controlled && `theme="${values.theme}"`,
    controlled && 'onThemeChange={setTheme}',
    values.defaultTheme !== DEFAULTS.defaultTheme && `defaultTheme="${values.defaultTheme}"`,
    values.disabled && 'disabled',
  ])
}
