import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { RADIUS_MODES, RADIUS_ROLES, RADIUS_SCALE } from './radiusScale'

const theme = readFileSync(path.join(import.meta.dirname, '../../../src/styles/theme.css'), 'utf8')

/** The body of the `[data-radius="mode"]` block. */
function modeBlock(mode: string) {
  const start = theme.indexOf(`[data-radius="${mode}"] {`)
  expect(start, `no data-radius="${mode}" block`).toBeGreaterThan(-1)
  return theme.slice(start, theme.indexOf('}', start))
}

describe('the Radius page’s tables', () => {
  it.each(RADIUS_SCALE)('--radius-$step is $px px', ({ step, px, sample }) => {
    const value = new RegExp(`--radius-${step}:\\s*([^;]+);`).exec(theme)?.[1]
    const parsed =
      value === '0' ? 0 : value?.endsWith('rem') ? parseFloat(value) * 16 : parseFloat(value ?? '')
    expect(parsed).toBe(px)
    expect(sample).toBe(`rounded-tl-${step}`)
  })

  it('lists every step theme.css defines', () => {
    // The role aliases (`--radius-button: var(--shape-button)`) are not steps.
    const defined = [...theme.matchAll(/^\s*--radius-([a-z0-9]+):\s*([^;]+);/gm)]
      .filter((m) => !m[2].startsWith('var('))
      .map((m) => m[1])
    expect(RADIUS_SCALE.map((s) => s.step)).toEqual(defined)
  })

  it.each(RADIUS_MODES)('points each role where theme.css does in %s', (mode) => {
    const block = modeBlock(mode)
    for (const role of RADIUS_ROLES) {
      expect(block, role.token).toContain(
        `--shape-${role.token}: var(--radius-${role.steps[mode]});`,
      )
    }
    expect(block.match(/--shape-/g)).toHaveLength(RADIUS_ROLES.length)
  })
})
