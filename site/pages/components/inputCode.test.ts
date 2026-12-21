import { describe, expect, it } from 'vitest'

import { INPUT_DEFAULTS, inputCode } from './inputCode'

describe('inputCode', () => {
  it('writes the name and placeholder, and leaves every default out', () => {
    expect(inputCode(INPUT_DEFAULTS)).toBe(
      '<Input aria-label="Email" placeholder="ada@example.com" />',
    )
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      inputCode({
        ...INPUT_DEFAULTS,
        placeholder: '',
        type: 'email',
        size: 'small',
        invalid: true,
      }),
    ).toBe('<Input aria-label="Email" type="email" size="small" invalid />')
  })

  it('puts one attribute a line once it outgrows a line, and braces an awkward value', () => {
    expect(
      inputCode({
        ...INPUT_DEFAULTS,
        ariaLabel: 'Search',
        placeholder: 'Search "everything"',
        type: 'search',
        appearance: 'ghost',
        disabled: true,
      }),
    ).toBe(`<Input
  aria-label="Search"
  type="search"
  placeholder={"Search \\"everything\\""}
  appearance="ghost"
  disabled
/>`)
  })
})
