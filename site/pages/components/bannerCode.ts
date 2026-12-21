import { jsxElement, stringAttribute, textChildren } from '../../docs/jsxCode'

/**
 * The Banner playground's state and the code it writes, as plain data so
 * `bannerCode.test.ts` can check it without a browser.
 */
export const TYPES = ['info', 'success', 'warning', 'danger'] as const

/** The icon control's empty choice: the type's own glyph. */
export const NONE = 'None'

export interface BannerValues {
  type: (typeof TYPES)[number]
  floating: boolean
  title: string
  /** The description, as children. */
  children: string
  icon: string
  /** The action button's label; empty leaves the slot out. */
  action: string
  dismissable: boolean
  dismissLabel: string
}

export const BANNER_DEFAULTS: BannerValues = {
  type: 'info',
  floating: false,
  title: 'New feature available',
  children: 'Try the new dashboard layout in Settings.',
  icon: NONE,
  action: '',
  dismissable: false,
  dismissLabel: 'Dismiss',
}

/** The action slot as the stories fill it: a small overlay Button. */
export const actionCode = (label: string) =>
  `action={<Button appearance="overlay" size="small">${textChildren(label)}</Button>}`

/**
 * The code for what the preview shows. `title` is always written, since it is
 * required; the rest only when they differ from the default.
 */
export function bannerCode(values: BannerValues) {
  return jsxElement(
    'Banner',
    [
      values.type !== BANNER_DEFAULTS.type && `type="${values.type}"`,
      values.floating && 'floating',
      stringAttribute('title', values.title),
      values.icon !== NONE && `icon={${values.icon}}`,
      values.action && actionCode(values.action),
      values.dismissable && 'onDismiss={() => setOpen(false)}',
      values.dismissable &&
        values.dismissLabel !== BANNER_DEFAULTS.dismissLabel &&
        stringAttribute('dismissLabel', values.dismissLabel),
    ],
    values.children ? textChildren(values.children) : undefined,
  )
}
