import { jsxElement, stringAttribute, textChildren } from '../../docs/jsxCode'

/**
 * The Link playground's state and the code it writes, as plain data so
 * `linkCode.test.ts` can check it without a browser.
 */

/** All thirteen steps of the type scale, as `LinkSize` lists them. */
export const SIZES = [
  'xs',
  'sm',
  'base',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
  '7xl',
  '8xl',
  '9xl',
] as const

/** The size control's empty choice: no `size`, so the link inherits the sentence's. */
export const NONE = 'None'

export const SIZE_CHOICES = [NONE, ...SIZES] as const

/** Link's own default for the hidden new-tab text. */
export const NEW_TAB_LABEL = '(opens in new tab)'

export interface LinkValues {
  children: string
  href: string
  size: (typeof SIZE_CHOICES)[number]
  external: boolean
  newTabLabel: string
  disabled: boolean
}

/**
 * The playground starts as the stories' Playground does: a standalone link,
 * pinned to `base` because it has no sentence to inherit from.
 */
export const LINK_DEFAULTS: LinkValues = {
  children: 'Documentation',
  href: '/docs',
  size: 'base',
  external: false,
  newTabLabel: NEW_TAB_LABEL,
  disabled: false,
}

/**
 * The code for what the preview shows. `href` and `size` are written whenever
 * they are set, since neither has a default; `newTabLabel` only when it is
 * changed and the link is external, the one case it is read.
 */
export function linkCode(values: LinkValues) {
  return jsxElement(
    'Link',
    [
      values.href && stringAttribute('href', values.href),
      values.size !== NONE && `size="${values.size}"`,
      values.external && 'external',
      values.external &&
        values.newTabLabel !== NEW_TAB_LABEL &&
        stringAttribute('newTabLabel', values.newTabLabel),
      values.disabled && 'disabled',
    ],
    textChildren(values.children),
  )
}
