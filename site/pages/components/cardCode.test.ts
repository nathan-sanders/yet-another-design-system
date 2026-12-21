import { describe, expect, it } from 'vitest'

import { CARD_DEFAULTS, cardCode } from './cardCode'
import { jsxBlock } from '../../docs/jsxCode'

describe('cardCode', () => {
  it('leaves every default out', () => {
    expect(cardCode(CARD_DEFAULTS)).toBe(`<Card>
  <Text weight="semibold" color="inherit">Weekly digest</Text>
  <Text color="subtle">Twelve new posts and three replies since Monday.</Text>
</Card>`)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      cardCode({ ...CARD_DEFAULTS, floating: true, padding: '4', selected: true }).split('\n')[0],
    ).toBe('<Card floating padding={4} selected>')
  })

  it('lets the body inherit the inverse foreground on the accent', () => {
    expect(cardCode({ ...CARD_DEFAULTS, emphasis: 'accent' })).toContain(
      '<Text color="inherit">Twelve',
    )
  })

  it('braces a title holding JSX punctuation', () => {
    expect(cardCode({ ...CARD_DEFAULTS, title: 'a < b' })).toContain('{"a < b"}')
  })
})

describe('jsxBlock', () => {
  it('breaks a long opening tag one attribute a line', () => {
    expect(
      jsxBlock(
        'Card',
        ['emphasis="subtle"', 'floating', 'padding={4}', 'selected', 'aria-label="A long label"'],
        'x',
      ),
    ).toBe(`<Card
  emphasis="subtle"
  floating
  padding={4}
  selected
  aria-label="A long label"
>
  x
</Card>`)
  })
})
