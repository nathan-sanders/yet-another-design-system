import { jsxBlock, typedNumber } from '../../docs/jsxCode'

/**
 * The Menu playground's state and the code it writes, as plain data so
 * `menuCode.test.ts` can check it without a browser.
 */
export const SIDES = ['top', 'right', 'bottom', 'left', 'inline-start', 'inline-end'] as const
export const ALIGNS = ['start', 'center', 'end'] as const

export interface MenuValues {
  /** On `Menu.Popup`. */
  side: (typeof SIDES)[number]
  align: (typeof ALIGNS)[number]
  /** As typed: empty, or the default, leaves the prop out. */
  sideOffset: string
  alignOffset: string
  /** On `Menu`, the root. */
  modal: boolean
  loopFocus: boolean
  disabled: boolean
}

export const MENU_DEFAULTS: MenuValues = {
  side: 'bottom',
  align: 'start',
  sideOffset: '4',
  alignOffset: '0',
  modal: true,
  loopFocus: true,
  disabled: false,
}

/** The trigger and rows every preview uses, as the code writes them. */
export const TRIGGER_CODE = `<Menu.Trigger
  render={<Button appearance="secondary" endIcon={ChevronDown}>Actions</Button>}
/>`

export const ROWS_CODE = `<Menu.Group>
  <Menu.Item startIcon={Pencil}>Rename</Menu.Item>
  <Menu.Item startIcon={Copy}>Duplicate</Menu.Item>
  <Menu.Item startIcon={FolderInput} disabled>Move to folder</Menu.Item>
</Menu.Group>
<Menu.Group>
  <Menu.Item startIcon={Archive}>Archive</Menu.Item>
  <Menu.Item startIcon={Trash} destructive>Delete</Menu.Item>
</Menu.Group>`

/** A number prop, written only when it was typed and differs from the default. */
const numberAttribute = (name: string, value: string, fallback: string) => {
  const number = typedNumber(value)
  return number !== undefined && number !== Number(fallback) && `${name}={${number}}`
}

/**
 * The code for what the preview shows: the whole composition, with every
 * default left out. The root's props go on `Menu`, the positioning on
 * `Menu.Popup`.
 */
export function menuCode(values: MenuValues) {
  const popup = jsxBlock(
    'Menu.Popup',
    [
      values.side !== MENU_DEFAULTS.side && `side="${values.side}"`,
      values.align !== MENU_DEFAULTS.align && `align="${values.align}"`,
      numberAttribute('sideOffset', values.sideOffset, MENU_DEFAULTS.sideOffset),
      numberAttribute('alignOffset', values.alignOffset, MENU_DEFAULTS.alignOffset),
    ],
    ROWS_CODE,
  )
  return jsxBlock(
    'Menu',
    [
      !values.modal && 'modal={false}',
      !values.loopFocus && 'loopFocus={false}',
      values.disabled && 'disabled',
    ],
    `${TRIGGER_CODE}\n${popup}`,
  )
}
