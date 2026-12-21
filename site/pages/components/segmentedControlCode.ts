import { jsxBlock, jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The SegmentedControl playground's state and the code it writes, as plain
 * data so `segmentedControlCode.test.ts` can check it without a browser.
 */
export const APPEARANCES = ['secondary', 'ghost'] as const
export const SIZES = ['small', 'default', 'large'] as const
export const LAYOUTS = ['hug', 'fill'] as const

/** The stories' three segments: a view-mode switch. */
export const SEGMENTS = [
  { value: 'grid', label: 'Grid', icon: 'LayoutGrid' },
  { value: 'list', label: 'List', icon: 'List' },
  { value: 'table', label: 'Table', icon: 'Table' },
] as const

export type SegmentValue = (typeof SEGMENTS)[number]['value']
export const SEGMENT_VALUES = SEGMENTS.map((segment) => segment.value)

/** What each segment holds: a label, an icon and a label, or an icon alone. */
export const CONTENTS = ['label', 'icon and label', 'icon only'] as const
export type Content = (typeof CONTENTS)[number]

export interface SegmentedControlValues {
  appearance: (typeof APPEARANCES)[number]
  size: (typeof SIZES)[number]
  layout: (typeof LAYOUTS)[number]
  defaultValue: SegmentValue
  ariaLabel: string
  disabled: boolean
  /** The items', not the group's: what each segment shows. */
  content: Content
  /** The items', not the group's: Table disabled on its own. */
  itemDisabled: boolean
}

export const SEGMENTED_CONTROL_DEFAULTS: SegmentedControlValues = {
  appearance: 'secondary',
  size: 'default',
  layout: 'hug',
  defaultValue: 'grid',
  ariaLabel: 'View mode',
  disabled: false,
  content: 'label',
  itemDisabled: false,
}

/**
 * The whole control the preview shows, defaults left out. `defaultValue` is
 * always written, since a segmented control always has one selected, and so
 * is the group's `aria-label` while it has one.
 */
export function segmentedControlCode(values: SegmentedControlValues) {
  const items = SEGMENTS.map((segment) => {
    const iconOnly = values.content === 'icon only'
    return jsxElement(
      'SegmentedControl.Item',
      [
        `value="${segment.value}"`,
        values.content !== 'label' && `startIcon={${segment.icon}}`,
        iconOnly && `aria-label="${segment.label}"`,
        values.itemDisabled && segment.value === 'table' && 'disabled',
      ],
      iconOnly ? undefined : segment.label,
    )
  })
  return jsxBlock(
    'SegmentedControl',
    [
      values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
      `defaultValue="${values.defaultValue}"`,
      values.appearance !== SEGMENTED_CONTROL_DEFAULTS.appearance &&
        `appearance="${values.appearance}"`,
      values.size !== SEGMENTED_CONTROL_DEFAULTS.size && `size="${values.size}"`,
      values.layout !== SEGMENTED_CONTROL_DEFAULTS.layout && `layout="${values.layout}"`,
      values.disabled && 'disabled',
    ],
    items,
  )
}
