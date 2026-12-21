import { describe, expect, it } from 'vitest'

import { SWITCH_DEFAULTS, switchCode } from './switchCode'

describe('switchCode', () => {
  it('leaves every default out', () => {
    expect(switchCode(SWITCH_DEFAULTS)).toBe('<Switch label="Aeroplane mode" />')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(switchCode({ ...SWITCH_DEFAULTS, defaultChecked: true, disabled: true })).toBe(
      '<Switch label="Aeroplane mode" defaultChecked disabled />',
    )
  })

  it('names a switch whose label was cleared', () => {
    expect(switchCode({ ...SWITCH_DEFAULTS, label: '' })).toBe('<Switch aria-label="Switch" />')
  })

  it('writes the slot only inside a card', () => {
    const values = { ...SWITCH_DEFAULTS, children: 'Since 09:00.' }
    expect(switchCode(values)).toBe('<Switch label="Aeroplane mode" />')
    expect(switchCode({ ...values, inContainer: true })).toBe(
      '<Switch label="Aeroplane mode" inContainer>Since 09:00.</Switch>',
    )
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      switchCode({
        ...SWITCH_DEFAULTS,
        description: 'Turns off Wi-Fi, Bluetooth and mobile data.',
        invalid: true,
      }),
    ).toBe(`<Switch
  label="Aeroplane mode"
  description="Turns off Wi-Fi, Bluetooth and mobile data."
  invalid
/>`)
  })
})
