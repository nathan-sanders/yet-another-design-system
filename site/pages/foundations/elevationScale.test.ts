import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { BLUR_SCALE, DIRECTIONAL, HEIGHTS, INSET_SHADOWS, SHADOWS } from './elevationScale'

const theme = readFileSync(path.join(import.meta.dirname, '../../../src/styles/theme.css'), 'utf8')

const declared = (prefix: string) =>
  [...theme.matchAll(new RegExp(`^\\s*--${prefix}-([a-z0-9-]+):\\s*([^;]+);`, 'gm'))].map(
    (m) => [m[1], m[2]] as const,
  )

describe('the Elevation page’s tables', () => {
  it.each(SHADOWS)('--shadow-$token is $x $y · $blur', ({ token, x, y, blur, className }) => {
    const value = new RegExp(`--shadow-${token}:\\s*([^;]+);`).exec(theme)?.[1]
    expect(value).toBe(`${x}px ${y}px ${blur}px 0px var(--surface-drop-shadow)`)
    expect(className).toBe(`shadow-${token}`)
  })

  it('lists every shadow theme.css defines, and shows each once', () => {
    expect(SHADOWS.map((s) => s.token)).toEqual(declared('shadow').map(([name]) => name))
    expect([...HEIGHTS, ...DIRECTIONAL].sort()).toEqual(SHADOWS.map((s) => s.token).sort())
  })

  it('shows every inset shadow, each painted with the inner shadow color', () => {
    const insets = declared('inset-shadow')
    expect(INSET_SHADOWS.map((s) => s.side)).toEqual(insets.map(([name]) => name))
    for (const [, value] of insets) expect(value).toContain('var(--surface-inner-shadow)')
    for (const { side, className } of INSET_SHADOWS) expect(className).toBe(`inset-shadow-${side}`)
  })

  it('lists every blur step at its value', () => {
    expect(BLUR_SCALE.map((b) => [b.step, `${b.px}px`])).toEqual(declared('blur'))
  })
})
