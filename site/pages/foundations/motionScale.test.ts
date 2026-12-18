import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { DURATIONS, barPx, easeCss } from './motionScale'

const theme = readFileSync(path.join(import.meta.dirname, '../../../src/styles/theme.css'), 'utf8')

describe('the Motion page’s numbers', () => {
  it('lists every duration theme.css defines, at its value', () => {
    const declared = [...theme.matchAll(/^\s*--transition-duration-([a-z-]+):\s*(\d+)ms;/gm)].map(
      (m) => [m[1], Number(m[2])],
    )
    expect(DURATIONS.map((d) => [d.token, d.ms])).toEqual(declared)
  })

  it('draws the curve theme.css eases with', () => {
    expect(theme).toContain(`--ease-standard: ${easeCss};`)
  })

  it('draws the bars as the frame does', () => {
    expect([130, 175, 230, 1300].map(barPx)).toEqual([36, 48, 64, 360])
  })

  it('still clamps reduced motion to 1ms, which the page says', () => {
    const clamp = theme.slice(theme.indexOf('@media (prefers-reduced-motion: reduce)'))
    expect(clamp).toMatch(/transition-duration: 1ms !important/)
    expect(clamp).toMatch(/animation-duration: 1ms !important/)
  })
})
