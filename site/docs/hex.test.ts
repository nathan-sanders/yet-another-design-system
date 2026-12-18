import { describe, expect, it } from 'vitest'

import { toHex } from './hex'

describe('toHex', () => {
  it('reads rgb() in both syntaxes', () => {
    expect(toHex('rgb(255, 255, 255)')).toBe('#FFFFFF')
    expect(toHex('rgba(0, 0, 0, 0.5)')).toBe('#00000080')
    expect(toHex('rgb(0 0 0 / 10%)')).toBe('#0000001A')
  })

  it('reads oklch() as Tailwind writes it and as the browser computes it', () => {
    // stone-100 and red-600, the Figma page's light canvas and danger hues
    expect(toHex('oklch(97% 0.001 106.424)')).toBe('#F5F5F4')
    expect(toHex('oklch(0.97 0.001 106.424)')).toBe('#F5F5F4')
    expect(toHex('oklch(0.577 0.245 27.325)')).toBe('#E7000B')
  })

  it('keeps the color of a fully transparent value, as Figma prints it', () => {
    expect(toHex('oklab(0.97 0 0.001 / 0)')).toBe('#F5F5F400')
    expect(toHex('oklch(100% 0 none / 0)')).toBe('#FFFFFF00')
  })

  it('reads color(srgb …)', () => {
    expect(toHex('color(srgb 1 0 0 / 0.25)')).toBe('#FF000040')
  })

  it('gives up on anything else rather than guess', () => {
    expect(toHex('transparent')).toBeNull()
    expect(toHex('lab(50 20 20)')).toBeNull()
  })
})
