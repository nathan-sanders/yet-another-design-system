import { describe, expect, it } from 'vitest'

import { NUMBER_INPUT_DEFAULTS, numberInputCode } from './numberInputCode'

describe('numberInputCode', () => {
  it('writes the name and the numbers, and leaves every default out', () => {
    expect(numberInputCode(NUMBER_INPUT_DEFAULTS)).toBe(
      '<NumberInput aria-label="Quantity" defaultValue={5} min={0} max={20} />',
    )
  })

  it('leaves out a number that is empty or not a number, and a step of 1', () => {
    expect(numberInputCode({ ...NUMBER_INPUT_DEFAULTS, min: '', max: 'lots', step: '1' })).toBe(
      '<NumberInput aria-label="Quantity" defaultValue={5} />',
    )
  })

  it('writes the props a caller changed, one a line, in the order the table lists them', () => {
    expect(
      numberInputCode({
        ...NUMBER_INPUT_DEFAULTS,
        step: '5',
        size: 'small',
        steppers: false,
        units: '%',
        scrubbable: true,
        readOnly: true,
      }),
    ).toBe(`<NumberInput
  aria-label="Quantity"
  defaultValue={5}
  min={0}
  max={20}
  step={5}
  size="small"
  steppers={false}
  units="%"
  scrubbable
  readOnly
/>`)
  })
})
