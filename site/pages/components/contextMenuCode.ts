import { jsxBlock, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The ContextMenu playground's state and the code it writes, as plain data so
 * `contextMenuCode.test.ts` can check it without a browser.
 */

/** `side`'s empty choice: left out, so the menu opens at the pointer. */
export const AT_POINTER = 'None'

export const SIDES = [
  AT_POINTER,
  'top',
  'right',
  'bottom',
  'left',
  'inline-start',
  'inline-end',
] as const
export const ALIGNS = ['start', 'center', 'end'] as const

export interface ContextMenuValues {
  /** On `ContextMenu.Popup`. */
  side: (typeof SIDES)[number]
  align: (typeof ALIGNS)[number]
  /** As typed: empty leaves the prop out, and Base UI hugs the pointer. */
  sideOffset: string
  alignOffset: string
  label: string
  /** On `ContextMenu`, the root. */
  loopFocus: boolean
  disabled: boolean
}

export const CONTEXT_MENU_DEFAULTS: ContextMenuValues = {
  side: AT_POINTER,
  align: 'start',
  sideOffset: '',
  alignOffset: '',
  label: 'Context menu',
  loopFocus: true,
  disabled: false,
}

/** The class list on the preview's right-click area, as the code writes it. */
export const AREA_CLASSES =
  'flex h-40 w-80 items-center justify-center rounded-container-outer border border-dashed border-surface-border text-content-subtle select-none'

export const TRIGGER_CODE = `<ContextMenu.Trigger className="${AREA_CLASSES}">
  Right-click this area
</ContextMenu.Trigger>`

export const ROWS_CODE = `<ContextMenu.Group>
  <ContextMenu.Item startIcon={Scissors}>Cut</ContextMenu.Item>
  <ContextMenu.Item startIcon={Copy}>Copy</ContextMenu.Item>
  <ContextMenu.Item startIcon={ClipboardPaste}>Paste</ContextMenu.Item>
</ContextMenu.Group>
<ContextMenu.Group>
  <ContextMenu.Item startIcon={Trash} destructive>Delete</ContextMenu.Item>
</ContextMenu.Group>`

/** A number prop, written only when one was typed. */
const numberAttribute = (name: string, value: string) => {
  const number = typedNumber(value)
  return number !== undefined && `${name}={${number}}`
}

/**
 * The code for what the preview shows: the whole composition, defaults left
 * out. `align="start"` is what Base UI uses when `align` is left out, so it is
 * left out too.
 */
export function contextMenuCode(values: ContextMenuValues) {
  const popup = jsxBlock(
    'ContextMenu.Popup',
    [
      values.side !== AT_POINTER && `side="${values.side}"`,
      values.align !== CONTEXT_MENU_DEFAULTS.align && `align="${values.align}"`,
      numberAttribute('sideOffset', values.sideOffset),
      numberAttribute('alignOffset', values.alignOffset),
      values.label !== CONTEXT_MENU_DEFAULTS.label && stringAttribute('label', values.label),
    ],
    ROWS_CODE,
  )
  return jsxBlock(
    'ContextMenu',
    [!values.loopFocus && 'loopFocus={false}', values.disabled && 'disabled'],
    `${TRIGGER_CODE}\n${popup}`,
  )
}
