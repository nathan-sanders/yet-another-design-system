import { describe, expect, it } from 'vitest'

import { TOKEN_DEFAULTS, tokenCode } from './tokenCode'

describe('tokenCode', () => {
  it('writes the removable token the playground starts with', () => {
    expect(tokenCode(TOKEN_DEFAULTS)).toBe('<Token onRemove={() => remove(token)}>Design</Token>')
  })

  it('leaves every default out of a view-only token', () => {
    expect(tokenCode({ ...TOKEN_DEFAULTS, removable: false })).toBe('<Token>Design</Token>')
  })

  it('writes removeLabel only beside onRemove', () => {
    expect(tokenCode({ ...TOKEN_DEFAULTS, removable: false, removeLabel: 'Drop it' })).toBe(
      '<Token>Design</Token>',
    )
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      tokenCode({
        ...TOKEN_DEFAULTS,
        children: 'Sarah Chen',
        size: 'small',
        avatar: true,
        removeLabel: 'Remove Sarah Chen from recipients',
      }),
    ).toBe(`<Token
  size="small"
  avatar={<Token.Avatar name="Sarah Chen" />}
  onRemove={() => remove(token)}
  removeLabel="Remove Sarah Chen from recipients"
>
  Sarah Chen
</Token>`)
  })
})
