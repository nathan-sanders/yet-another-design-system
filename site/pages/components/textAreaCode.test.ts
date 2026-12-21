import { describe, expect, it } from 'vitest'

import { TEXT_AREA_DEFAULTS, textAreaCode } from './textAreaCode'

describe('textAreaCode', () => {
  it('writes the name and placeholder, and leaves every default out', () => {
    expect(textAreaCode(TEXT_AREA_DEFAULTS)).toBe(`<TextArea
  aria-label="Description"
  placeholder="Describe the change..."
/>`)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      textAreaCode({
        ...TEXT_AREA_DEFAULTS,
        placeholder: '',
        size: 'small',
        rows: '6',
        resize: 'none',
        invalid: true,
      }),
    ).toBe(`<TextArea
  aria-label="Description"
  size="small"
  rows={6}
  resize="none"
  invalid
/>`)
  })

  it('leaves out rows and maxLength when they are empty or not whole numbers', () => {
    const code = textAreaCode({ ...TEXT_AREA_DEFAULTS, rows: '', maxLength: '2.5' })
    expect(code).not.toContain('rows=')
    expect(code).not.toContain('maxLength=')
  })

  it('writes a counter and a starting value, braced when it needs escaping', () => {
    expect(
      textAreaCode({
        ...TEXT_AREA_DEFAULTS,
        placeholder: '',
        defaultValue: 'Shipped the "new" text area today.',
        maxLength: '80',
      }),
    ).toBe(`<TextArea
  aria-label="Description"
  defaultValue={"Shipped the \\"new\\" text area today."}
  maxLength={80}
/>`)
  })
})
