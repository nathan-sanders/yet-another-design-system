import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { SPACING_BASE_PX, SPACING_SCALE, figmaVariable, px } from './spacingScale'

const theme = readFileSync(path.join(import.meta.dirname, '../../../src/styles/theme.css'), 'utf8')

describe('the Spacing page’s scale table', () => {
  it('assumes the base theme.css sets', () => {
    const base = /^\s*--spacing:\s*([\d.]+)rem;/m.exec(theme)
    expect(base && parseFloat(base[1]) * 16).toBe(SPACING_BASE_PX)
  })

  it('draws each bar at its own step', () => {
    for (const { step, bar } of SPACING_SCALE) expect(bar).toBe(`w-${step}`)
  })

  it('names steps as Figma does', () => {
    expect(figmaVariable('2.5')).toBe('spacing/2-5')
    expect(figmaVariable('12')).toBe('spacing/12')
    expect(px('0.5')).toBe(2)
  })
})
