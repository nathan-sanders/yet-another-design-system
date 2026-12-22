import { jsxElement, stringAttribute, textChildren } from '../../docs/jsxCode'

/**
 * The Button playground's state and the code it writes, as plain data so
 * `buttonCode.test.ts` can check it without a browser.
 */
export const APPEARANCES = ['primary', 'secondary', 'destructive', 'ghost', 'overlay'] as const
export const SIZES = ['small', 'default', 'large'] as const
export const TYPES = ['button', 'submit', 'reset'] as const

/** The icon controls' empty choice. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'

export interface Values {
  children: string
  appearance: (typeof APPEARANCES)[number]
  size: (typeof SIZES)[number]
  startIcon: string
  endIcon: string
  ariaLabel: string
  href: string
  type: (typeof TYPES)[number]
  disabled: boolean
}

export const DEFAULTS: Values = {
  children: 'Button',
  appearance: 'primary',
  size: 'default',
  startIcon: NONE,
  endIcon: NONE,
  ariaLabel: '',
  href: '',
  type: 'button',
  disabled: false,
}

/**
 * The code for what the preview shows, with every default left out, as
 * someone would write it. One line while it fits; past that, one attribute a
 * line.
 */
export function buttonCode(values: Values) {
  return jsxElement(
    'Button',
    [
      values.appearance !== DEFAULTS.appearance && `appearance="${values.appearance}"`,
      values.size !== DEFAULTS.size && `size="${values.size}"`,
      values.startIcon !== NONE && `startIcon={${values.startIcon}}`,
      values.endIcon !== NONE && `endIcon={${values.endIcon}}`,
      values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
      values.href && stringAttribute('href', values.href),
      // A link has no type, so Button leaves it off and the code does too.
      !values.href && values.type !== DEFAULTS.type && `type="${values.type}"`,
      values.disabled && 'disabled',
    ],
    values.children ? textChildren(values.children) : undefined,
  )
}
