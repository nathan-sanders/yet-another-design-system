import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The NumberInput playground's state and the code it writes, as plain data so
 * `numberInputCode.test.ts` can check it without a browser.
 */
export const SIZES = ['small', 'default', 'large'] as const
export const APPEARANCES = ['default', 'ghost'] as const

export interface NumberInputValues {
  ariaLabel: string
  /** The number fields are as typed: empty, or not a number, means the prop is left out. */
  defaultValue: string
  min: string
  max: string
  step: string
  placeholder: string
  size: (typeof SIZES)[number]
  appearance: (typeof APPEARANCES)[number]
  steppers: boolean
  units: string
  scrubbable: boolean
  invalid: boolean
  disabled: boolean
  readOnly: boolean
}

/** The Behavior story's field: a quantity from 0 to 20, starting at 5. */
export const NUMBER_INPUT_DEFAULTS: NumberInputValues = {
  ariaLabel: 'Quantity',
  defaultValue: '5',
  min: '0',
  max: '20',
  step: '',
  placeholder: '',
  size: 'default',
  appearance: 'default',
  steppers: true,
  units: '',
  scrubbable: false,
  invalid: false,
  disabled: false,
  readOnly: false,
}

/**
 * The code for what the preview shows. The name and the numbers are written
 * whenever they hold something, since none has a default the reader would
 * leave alone; the rest only when they differ from the component's default.
 * `step` is left out at 1, which is Base UI's default.
 */
export function numberInputCode(values: NumberInputValues) {
  const defaultValue = typedNumber(values.defaultValue)
  const min = typedNumber(values.min)
  const max = typedNumber(values.max)
  const step = typedNumber(values.step)
  return jsxElement('NumberInput', [
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
    defaultValue !== undefined && `defaultValue={${defaultValue}}`,
    min !== undefined && `min={${min}}`,
    max !== undefined && `max={${max}}`,
    step !== undefined && step !== 1 && `step={${step}}`,
    values.placeholder && stringAttribute('placeholder', values.placeholder),
    values.size !== NUMBER_INPUT_DEFAULTS.size && `size="${values.size}"`,
    values.appearance !== NUMBER_INPUT_DEFAULTS.appearance && `appearance="${values.appearance}"`,
    !values.steppers && 'steppers={false}',
    values.units && stringAttribute('units', values.units),
    values.scrubbable && 'scrubbable',
    values.invalid && 'invalid',
    values.disabled && 'disabled',
    values.readOnly && 'readOnly',
  ])
}
