import { describe, expect, it } from 'vitest'

import { DEFAULTS, codeCode } from './codeCode'

describe('codeCode', () => {
  it('leaves every default out', () => {
    expect(codeCode(DEFAULTS)).toBe('<Code>useState</Code>')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(codeCode({ children: 'node 20', color: 'secondary', size: 'base' })).toBe(
      '<Code color="secondary" size="base">node 20</Code>',
    )
  })

  it('braces children that hold JSX punctuation', () => {
    expect(codeCode({ ...DEFAULTS, children: '<Button>' })).toBe('<Code>{"<Button>"}</Code>')
  })

  it('self-closes when there is nothing to show', () => {
    expect(codeCode({ ...DEFAULTS, children: '' })).toBe('<Code />')
  })
})
