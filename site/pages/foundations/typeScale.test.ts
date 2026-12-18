import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { TYPE_SCALE } from './typeScale'

const theme = readFileSync(path.join(import.meta.dirname, '../../../src/styles/theme.css'), 'utf8')

/** A `--name: 1.5rem;` declaration from theme.css, in px. */
function px(name: string): number | undefined {
  const match = new RegExp(String.raw`^\s*${name}:\s*([\d.]+)rem;`, 'm').exec(theme)
  return match ? parseFloat(match[1]) * 16 : undefined
}

/** A `--name: -0.02em;` declaration from theme.css, as written, or undefined. */
function declared(name: string): string | undefined {
  return new RegExp(String.raw`^\s*${name}:\s*([^;]+);`, 'm').exec(theme)?.[1]
}

describe('the Typography page’s scale table', () => {
  it.each(TYPE_SCALE)('$token matches theme.css', ({ token, size, lineHeight }) => {
    expect(px(`--${token}`)).toBe(size)
    expect(px(`--${token}--line-height`)).toBe(lineHeight)
  })

  // The Scale note says −2% from 3xl up and none below, as Figma's text styles set it.
  it.each(TYPE_SCALE)('$token carries Figma’s letter spacing', ({ size, token }) => {
    expect(declared(`--${token}--letter-spacing`)).toBe(size >= 30 ? '-0.02em' : undefined)
  })
})
