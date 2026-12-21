import { describe, expect, it } from 'vitest'

import { DIVIDER_DEFAULTS, dividerCode } from './dividerCode'

describe('dividerCode', () => {
  it('leaves every default out', () => {
    expect(dividerCode(DIVIDER_DEFAULTS)).toBe('<Divider />')
  })

  it('writes the props a caller changed, one a line once they outgrow a line', () => {
    expect(dividerCode({ orientation: 'vertical', lineStyle: 'dashed', emphasis: 'emphasized' }))
      .toBe(`<Divider
  orientation="vertical"
  lineStyle="dashed"
  emphasis="emphasized"
/>`)
  })

  it('writes one changed prop alone', () => {
    expect(dividerCode({ ...DIVIDER_DEFAULTS, emphasis: 'emphasized' })).toBe(
      '<Divider emphasis="emphasized" />',
    )
  })
})
