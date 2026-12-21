import { jsxElement, textChildren } from '../../docs/jsxCode'

/**
 * The Badge playground's state and the code it writes, as plain data so
 * `badgeCode.test.ts` can check it without a browser.
 */

/** All 18 Decorative hues, neutral first, in the order `Badge.tsx` lists them. */
export const COLORS = [
  'neutral',
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
] as const

export type BadgeColor = (typeof COLORS)[number]

/** The icon controls' empty choice. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'

export interface BadgeValues {
  children: string
  color: BadgeColor
  startIcon: string
  endIcon: string
}

export const BADGE_DEFAULTS: BadgeValues = {
  children: 'Badge',
  color: 'neutral',
  startIcon: NONE,
  endIcon: NONE,
}

/** The code for what the preview shows, with every default left out. */
export function badgeCode(values: BadgeValues) {
  return jsxElement(
    'Badge',
    [
      values.color !== BADGE_DEFAULTS.color && `color="${values.color}"`,
      values.startIcon !== NONE && `startIcon={${values.startIcon}}`,
      values.endIcon !== NONE && `endIcon={${values.endIcon}}`,
    ],
    values.children ? textChildren(values.children) : undefined,
  )
}
