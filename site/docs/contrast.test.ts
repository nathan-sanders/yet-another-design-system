import { describe, expect, it } from 'vitest'

import { contrastRatio, formatRatio } from './contrast'

describe('contrastRatio', () => {
  it('is 21:1 for black on white either way round', () => {
    expect(contrastRatio('#000000', '#FFFFFF', '#FFFFFF')).toBeCloseTo(21, 5)
    expect(contrastRatio('#FFFFFF', '#000000', '#FFFFFF')).toBeCloseTo(21, 5)
  })

  it('lays a translucent foreground over its background', () => {
    // 50% black over white is #7F7F7F: 4.0:1 against white.
    expect(contrastRatio('#00000080', '#FFFFFF', '#FFFFFF')).toBeCloseTo(4.0, 1)
  })

  it('lays a translucent background over the base', () => {
    expect(contrastRatio('#000000', '#FFFFFF00', '#000000')).toBeCloseTo(1, 5)
  })
})

describe('formatRatio', () => {
  it('rounds down, so a fail never reads as a pass', () => {
    expect(formatRatio(4.49)).toBe('4.4:1')
    expect(formatRatio(21)).toBe('21.0:1')
  })
})
