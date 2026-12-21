import { describe, expect, it } from 'vitest'

import { FIELD_DEFAULTS, fieldCode } from './fieldCode'

describe('fieldCode', () => {
  it('writes the label and sub-label, and leaves every default out', () => {
    expect(fieldCode(FIELD_DEFAULTS))
      .toBe(`<Field label="Display name" description="Shown next to your comments">
  <Input required placeholder="Ada Lovelace" />
</Field>`)
  })

  it('breaks the opening tag once it outgrows a line', () => {
    expect(fieldCode({ ...FIELD_DEFAULTS, invalid: true })).toBe(
      `<Field
  label="Display name"
  description="Shown next to your comments"
  invalid
>
  <Input required placeholder="Ada Lovelace" />
</Field>`,
    )
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      fieldCode({
        ...FIELD_DEFAULTS,
        description: '',
        error: 'That name is "taken"',
        disabled: true,
        validationMode: 'onBlur',
        nativeLabel: false,
      }),
    ).toBe(`<Field
  label="Display name"
  error={"That name is \\"taken\\""}
  disabled
  validationMode="onBlur"
  nativeLabel={false}
>
  <Input required placeholder="Ada Lovelace" />
</Field>`)
  })
})
