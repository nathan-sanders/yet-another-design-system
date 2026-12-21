import { describe, expect, it } from 'vitest'

import { DEFAULTS, SAMPLE_SETUP, codeBlockCode, typedLines } from './codeBlockCode'

describe('codeBlockCode', () => {
  it('writes the sample, its language and its title, and leaves the defaults out', () => {
    expect(codeBlockCode(DEFAULTS)).toBe(
      '<CodeBlock code={counter} language="tsx" title="Counter.tsx" />',
    )
  })

  it('writes the headerless command as the record spells it', () => {
    expect(codeBlockCode({ ...DEFAULTS, code: 'install', ...SAMPLE_SETUP.install })).toBe(
      '<CodeBlock code={install} language="bash" languageLabel={false} />',
    )
  })

  it('leaves plaintext out, since it is the default language', () => {
    expect(codeBlockCode({ ...DEFAULTS, language: 'plaintext', title: '' })).toBe(
      '<CodeBlock code={counter} />',
    )
  })

  it('reads typed numbers and line lists, and drops what is not one', () => {
    expect(typedLines('2, 4 x 0 7')).toEqual([2, 4, 7])
    expect(
      codeBlockCode({
        ...DEFAULTS,
        title: '',
        lineNumbers: true,
        startLineNumber: '1',
        highlightLines: '4',
        maxHeight: 'tall',
      }),
    ).toBe(`<CodeBlock
  code={counter}
  language="tsx"
  lineNumbers
  highlightLines={[4]}
/>`)
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      codeBlockCode({
        ...DEFAULTS,
        code: 'themeDiff',
        ...SAMPLE_SETUP.themeDiff,
        split: true,
        lineNumbers: true,
        collapsible: true,
        defaultOpen: false,
      }),
    ).toBe(`<CodeBlock
  code={themeDiff}
  language="css"
  title="theme.css"
  lineNumbers
  diff
  split
  collapsible
  defaultOpen={false}
/>`)
  })
})
