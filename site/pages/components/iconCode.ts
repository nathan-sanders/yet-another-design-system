import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Icon playground's state and the code it writes, as plain data so
 * `iconCode.test.ts` can check it without a browser.
 */

/** The Gallery story's glyphs, by the name they are imported as. */
export const GLYPHS = [
  'Star',
  'Plus',
  'Search',
  'Settings',
  'Trash2',
  'Heart',
  'Bell',
  'Check',
  'ArrowRight',
  'AlertTriangle',
] as const

export const SIZES = ['small', 'base', 'large', 'x-large'] as const

export const SIZE_LABELS: Record<(typeof SIZES)[number], string> = {
  small: 'Small · 14px',
  base: 'Base · 16px',
  large: 'Large · 20px',
  'x-large': 'X-Large · 24px',
}

export interface Values {
  icon: (typeof GLYPHS)[number]
  size: (typeof SIZES)[number]
  label: string
}

export const DEFAULTS: Values = {
  icon: 'Star',
  size: 'base',
  label: '',
}

/** The code for what the preview shows. `icon` is required, so it is always written. */
export function iconCode(values: Values) {
  return jsxElement('Icon', [
    `icon={${values.icon}}`,
    values.size !== DEFAULTS.size && `size="${values.size}"`,
    values.label && stringAttribute('label', values.label),
  ])
}
