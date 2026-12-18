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
  type: 'button',
  disabled: false,
}

export const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

/** A JSX attribute's value: a plain string in quotes, anything awkward in braces. */
const attribute = (value: string) =>
  /["\\]/.test(value) ? `{${JSON.stringify(value)}}` : `"${value}"`

/**
 * The code for what the preview shows, with every default left out, as
 * someone would write it. One line while it fits; past that, one attribute a
 * line.
 */
export function buttonCode(values: Values) {
  const attributes = [
    values.appearance !== DEFAULTS.appearance && `appearance="${values.appearance}"`,
    values.size !== DEFAULTS.size && `size="${values.size}"`,
    values.startIcon !== NONE && `startIcon={${values.startIcon}}`,
    values.endIcon !== NONE && `endIcon={${values.endIcon}}`,
    values.ariaLabel && `aria-label=${attribute(values.ariaLabel)}`,
    values.type !== DEFAULTS.type && `type="${values.type}"`,
    values.disabled && 'disabled',
  ].filter(Boolean) as string[]

  const label = /[{}<>]/.test(values.children)
    ? `{${JSON.stringify(values.children)}}`
    : values.children
  const open = ['Button', ...attributes].join(' ')

  const lines = attributes.map((a) => `  ${a}`).join('\n')
  if (!values.children) {
    const selfClosing = `<${open} />`
    return selfClosing.length <= 72 ? selfClosing : `<Button\n${lines}\n/>`
  }
  const oneLine = `<${open}>${label}</Button>`
  return oneLine.length <= 72 ? oneLine : `<Button\n${lines}\n>\n  ${label}\n</Button>`
}
