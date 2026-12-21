import { describe, expect, it } from 'vitest'

import { NONE, OUTLINE_DEFAULTS, itemsCode, outlineCode } from './outlineCode'

describe('outlineCode', () => {
  it('writes items and the first active heading, and leaves every default out', () => {
    expect(outlineCode(OUTLINE_DEFAULTS)).toBe('<Outline items={docs} defaultActiveId="theming" />')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      outlineCode({
        ...OUTLINE_DEFAULTS,
        items: 'nested',
        size: 'small',
        defaultActiveId: NONE,
        offset: '64',
        scrollOnClick: false,
        ariaLabel: 'On this page',
      }),
    ).toBe(`<Outline
  items={nested}
  size="small"
  offset={64}
  scrollOnClick={false}
  aria-label="On this page"
/>`)
  })

  it('leaves out an offset of 0, one that is not a number, and an empty label', () => {
    for (const offset of ['0', '', 'abc']) {
      expect(outlineCode({ ...OUTLINE_DEFAULTS, offset, ariaLabel: '' })).toBe(
        '<Outline items={docs} defaultActiveId="theming" />',
      )
    }
  })
})

describe('itemsCode', () => {
  it('declares a dataset, leaving out the default level', () => {
    expect(itemsCode('docs')).toBe(`const docs = [
  { id: "overview", label: "Overview" },
  { id: "installation", label: "Installation" },
  { id: "theming", label: "Theming" },
  { id: "tokens", label: "Tokens", level: 3 },
  { id: "accessibility", label: "Accessibility" },
]`)
  })
})
