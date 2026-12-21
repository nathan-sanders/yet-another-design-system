import { jsxElement, textChildren } from '../../docs/jsxCode'

/**
 * The Code playground's state and the code it writes, as plain data so
 * `codeCode.test.ts` can check it without a browser.
 */
export const COLORS = ['primary', 'secondary'] as const
export const SIZES = ['sm', 'base', 'lg'] as const

export interface Values {
  children: string
  color: (typeof COLORS)[number]
  size: (typeof SIZES)[number]
}

export const DEFAULTS: Values = {
  children: 'useState',
  color: 'primary',
  size: 'sm',
}

/** The code for what the preview shows, with every default left out. */
export function codeCode(values: Values) {
  return jsxElement(
    'Code',
    [
      values.color !== DEFAULTS.color && `color="${values.color}"`,
      values.size !== DEFAULTS.size && `size="${values.size}"`,
    ],
    values.children ? textChildren(values.children) : undefined,
  )
}
