import { describe, expect, it } from 'vitest'

import { DEFAULTS, textCode, truncateValue } from './textCode'

describe('textCode', () => {
  it('leaves every default out', () => {
    expect(textCode({ ...DEFAULTS, children: 'Body copy' })).toBe('<Text>Body copy</Text>')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(textCode({ ...DEFAULTS, children: 'sk_live_4eC3', render: 'span', mono: true })).toBe(
      '<Text render={<span />} mono>sk_live_4eC3</Text>',
    )
  })

  it('writes truncate as a boolean for one line and a number for several', () => {
    expect(textCode({ ...DEFAULTS, children: 'Long', truncate: 'true' })).toBe(
      '<Text truncate>Long</Text>',
    )
    expect(textCode({ ...DEFAULTS, children: 'Long', truncate: '3' })).toBe(
      '<Text truncate={3}>Long</Text>',
    )
    expect(truncateValue('false')).toBeUndefined()
    expect(truncateValue('true')).toBe(true)
    expect(truncateValue('2')).toBe(2)
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      textCode({
        ...DEFAULTS,
        size: 'sm',
        weight: 'semibold',
        color: 'subtle',
        italic: true,
        truncate: '2',
      }),
    ).toBe(`<Text
  size="sm"
  weight="semibold"
  color="subtle"
  italic
  truncate={2}
>
  Everyone you invite can view and edit every project in this workspace.
</Text>`)
  })

  it('braces children that hold JSX punctuation', () => {
    expect(textCode({ ...DEFAULTS, children: 'a {b}' })).toBe('<Text>{"a {b}"}</Text>')
  })
})
