import { jsxBlock, jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Tabs playground's state and the code it writes, as plain data so
 * `tabsCode.test.ts` can check it without a browser.
 */
export const SIZES = ['small', 'default', 'large'] as const
export const LAYOUTS = ['hug', 'fill'] as const

/** The playground's three tabs, as the stories write them. */
export const TABS = [
  { value: 'overview', label: 'Overview', icon: 'LayoutGrid', panel: 'Everything at a glance.' },
  { value: 'activity', label: 'Activity', icon: 'Activity', panel: 'Who did what, and when.' },
  { value: 'settings', label: 'Settings', icon: 'Settings', panel: 'Knobs and switches.' },
] as const

export type TabValue = (typeof TABS)[number]['value']
export const TAB_VALUES = TABS.map((tab) => tab.value)

/** The count the `endSlot` control puts on Activity, as the stories' page header does. */
export const END_SLOT = '<Badge>12</Badge>'

export interface TabsValues {
  size: (typeof SIZES)[number]
  layout: (typeof LAYOUTS)[number]
  defaultValue: TabValue
  /** `Tabs.List`'s. */
  ariaLabel: string
  divider: boolean
  activateOnFocus: boolean
  /** `Tabs.Tab`'s: an icon on every tab. */
  startIcon: boolean
  /** `Tabs.Tab`'s: a count on Activity. */
  endSlot: boolean
  /** `Tabs.Tab`'s: Settings disabled. */
  disabled: boolean
}

export const TABS_DEFAULTS: TabsValues = {
  size: 'default',
  layout: 'hug',
  defaultValue: 'overview',
  ariaLabel: 'Project sections',
  divider: true,
  activateOnFocus: false,
  startIcon: false,
  endSlot: false,
  disabled: false,
}

/**
 * The whole composition the preview shows: the root, the strip, three tabs and
 * their panels. `defaultValue` and the strip's `aria-label` are always written
 * (the first names a tab to start on, the second names the strip); the rest
 * only when they differ from the default.
 */
export function tabsCode(values: TabsValues) {
  const tabs = TABS.map((tab) =>
    jsxElement(
      'Tabs.Tab',
      [
        `value="${tab.value}"`,
        values.startIcon && `startIcon={${tab.icon}}`,
        values.endSlot && tab.value === 'activity' && `endSlot={${END_SLOT}}`,
        values.disabled && tab.value === 'settings' && 'disabled',
      ],
      tab.label,
    ),
  )
  const list = jsxBlock(
    'Tabs.List',
    [
      stringAttribute('aria-label', values.ariaLabel),
      !values.divider && 'divider={false}',
      values.activateOnFocus && 'activateOnFocus',
    ],
    tabs,
  )
  const panels = TABS.map((tab) =>
    jsxBlock(
      'Tabs.Panel',
      [`value="${tab.value}"`, 'className="pt-4"'],
      [`<Text>${tab.panel}</Text>`],
    ),
  )
  return jsxBlock(
    'Tabs',
    [
      values.size !== TABS_DEFAULTS.size && `size="${values.size}"`,
      values.layout !== TABS_DEFAULTS.layout && `layout="${values.layout}"`,
      `defaultValue="${values.defaultValue}"`,
    ],
    [list, ...panels],
  )
}
