import { describe, expect, it } from 'vitest'

import { CHECKBOX_DEFAULTS, checkboxCode } from './checkboxCode'

describe('checkboxCode', () => {
  it('leaves every default out', () => {
    expect(checkboxCode(CHECKBOX_DEFAULTS)).toBe('<Checkbox label="Email me about updates" />')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(checkboxCode({ ...CHECKBOX_DEFAULTS, indeterminate: true, disabled: true })).toBe(
      '<Checkbox label="Email me about updates" indeterminate disabled />',
    )
  })

  it('names a checkbox whose label was cleared', () => {
    expect(checkboxCode({ ...CHECKBOX_DEFAULTS, label: '' })).toBe(
      '<Checkbox aria-label="Checkbox" />',
    )
  })

  it('writes the slot only inside a card', () => {
    const values = { ...CHECKBOX_DEFAULTS, label: 'Recurring', children: 'Next charge on 1 May.' }
    expect(checkboxCode(values)).toBe('<Checkbox label="Recurring" />')
    expect(checkboxCode({ ...values, inContainer: true })).toBe(
      '<Checkbox label="Recurring" inContainer>Next charge on 1 May.</Checkbox>',
    )
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      checkboxCode({
        ...CHECKBOX_DEFAULTS,
        description: 'Roughly one a month. Unsubscribe any time.',
        defaultChecked: true,
      }),
    ).toBe(`<Checkbox
  label="Email me about updates"
  description="Roughly one a month. Unsubscribe any time."
  defaultChecked
/>`)
  })
})
