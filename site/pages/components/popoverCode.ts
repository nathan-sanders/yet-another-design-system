import { jsxBlock, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Popover playground's state and the code it writes, as plain data so
 * `popoverCode.test.ts` can check it without a browser.
 */
export const SIDES = ['top', 'right', 'bottom', 'left', 'inline-start', 'inline-end'] as const
export const ALIGNS = ['start', 'center', 'end'] as const
/** `modal`'s three values, as the code writes them. */
export const MODALS = ['false', 'true', 'trap-focus'] as const

export interface PopoverValues {
  /** On `Popover.Popup`. As typed: empty, or the default, leaves the prop out. */
  width: string
  side: (typeof SIDES)[number]
  align: (typeof ALIGNS)[number]
  sideOffset: string
  alignOffset: string
  /** Empty leaves it out, so the Title names the dialog. */
  label: string
  /** On `Popover`, the root. */
  modal: (typeof MODALS)[number]
}

export const POPOVER_DEFAULTS: PopoverValues = {
  width: '324',
  side: 'bottom',
  align: 'start',
  sideOffset: '8',
  alignOffset: '0',
  label: '',
  modal: 'false',
}

export const TRIGGER_CODE =
  '<Popover.Trigger render={<Button appearance="secondary">Share file</Button>} />'

export const CONTENT_CODE = `<div className="flex items-center justify-between gap-2">
  <Popover.Title>Share this file</Popover.Title>
  <Popover.Close />
</div>
<Popover.Description>
  Anyone with the link can view it. You can revoke access at any time.
</Popover.Description>
<div className="flex justify-end gap-2">
  <Popover.Close render={<Button appearance="secondary">Cancel</Button>} />
  <Popover.Close render={<Button>Copy link</Button>} />
</div>`

/** A number prop, written only when it was typed and differs from the default. */
const numberAttribute = (name: string, value: string, fallback: string) => {
  const number = typedNumber(value)
  return number !== undefined && number !== Number(fallback) && `${name}={${number}}`
}

/** `modal` as the root takes it. */
export const modalValue = (modal: PopoverValues['modal']) =>
  modal === 'trap-focus' ? 'trap-focus' : modal === 'true'

/** The code for what the preview shows: the whole composition, defaults left out. */
export function popoverCode(values: PopoverValues) {
  const popup = jsxBlock(
    'Popover.Popup',
    [
      numberAttribute('width', values.width, POPOVER_DEFAULTS.width),
      values.side !== POPOVER_DEFAULTS.side && `side="${values.side}"`,
      values.align !== POPOVER_DEFAULTS.align && `align="${values.align}"`,
      numberAttribute('sideOffset', values.sideOffset, POPOVER_DEFAULTS.sideOffset),
      numberAttribute('alignOffset', values.alignOffset, POPOVER_DEFAULTS.alignOffset),
      values.label && stringAttribute('label', values.label),
    ],
    CONTENT_CODE,
  )
  return jsxBlock(
    'Popover',
    [values.modal === 'true' && 'modal', values.modal === 'trap-focus' && 'modal="trap-focus"'],
    `${TRIGGER_CODE}\n${popup}`,
  )
}
