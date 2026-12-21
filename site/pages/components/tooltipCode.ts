import { jsxBlock, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Tooltip playground's state and the code it writes, as plain data so
 * `tooltipCode.test.ts` can check it without a browser.
 */
export const SIDES = ['top', 'right', 'bottom', 'left'] as const
export const ALIGNS = ['start', 'center', 'end'] as const

export interface TooltipValues {
  label: string
  side: (typeof SIDES)[number]
  align: (typeof ALIGNS)[number]
  /** As typed: empty, or the default, leaves the prop out. */
  sideOffset: string
  delay: string
  closeDelay: string
  disabled: boolean
}

export const TOOLTIP_DEFAULTS: TooltipValues = {
  label: 'Copy link',
  side: 'top',
  align: 'center',
  sideOffset: '4',
  delay: '600',
  closeDelay: '0',
  disabled: false,
}

/** The trigger the preview wraps, as the code writes it. */
export const TRIGGER_CODE = '<Button appearance="secondary" startIcon={Link}>Copy link</Button>'

/** A number prop, written only when it was typed and differs from the default. */
const numberAttribute = (name: string, value: string, fallback: string) => {
  const number = typedNumber(value)
  return number !== undefined && number !== Number(fallback) && `${name}={${number}}`
}

/**
 * The code for what the preview shows: the Tooltip round its trigger, with
 * every default left out. `label` is always written, since it is required.
 */
export function tooltipCode(values: TooltipValues) {
  return jsxBlock(
    'Tooltip',
    [
      stringAttribute('label', values.label),
      values.side !== TOOLTIP_DEFAULTS.side && `side="${values.side}"`,
      values.align !== TOOLTIP_DEFAULTS.align && `align="${values.align}"`,
      numberAttribute('sideOffset', values.sideOffset, TOOLTIP_DEFAULTS.sideOffset),
      numberAttribute('delay', values.delay, TOOLTIP_DEFAULTS.delay),
      numberAttribute('closeDelay', values.closeDelay, TOOLTIP_DEFAULTS.closeDelay),
      values.disabled && 'disabled',
    ],
    TRIGGER_CODE,
  )
}
