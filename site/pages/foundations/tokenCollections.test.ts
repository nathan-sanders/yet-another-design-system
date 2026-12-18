import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import {
  COLLECTIONS,
  EXAMPLE_TOKENS,
  NEUTRALS,
  RADIUS_MODES,
  ROOT_ONLY_SWITCHES,
  SECTION_SWITCHES,
} from './tokenCollections'

const root = path.join(import.meta.dirname, '../../..')
const read = (file: string) => readFileSync(path.join(root, file), 'utf8')
const theme = read('src/styles/theme.css')

type Row = Record<string, unknown> & { n: string }
const tokens = (file: string): Row[] => JSON.parse(read(`tokens/${file}.json`))
const modesOf = (rows: Row[]) =>
  new Set(rows.flatMap((r) => Object.keys(r).filter((k) => !['n', 't', 'v'].includes(k))))
const values = (attr: string) =>
  new Set([...theme.matchAll(new RegExp(`\\[${attr}="([a-z-]+)"\\]`, 'g'))].map((m) => m[1]))

describe('the All tokens page’s Collections table', () => {
  it.each(COLLECTIONS.filter((c) => c.file))('$name has $variables variables', (c) => {
    const rows = tokens(c.file!)
    expect(rows).toHaveLength(c.variables)
    expect(Math.max(1, modesOf(rows).size)).toBe(c.figmaModes)
  })

  it('counts the Neutral Palette as theme.css declares it', () => {
    const stone = theme.slice(theme.indexOf(':root[data-neutral="stone"]'))
    const block = stone.slice(0, stone.indexOf('}'))
    expect(block.match(/--neutral-[\w-]+:/g)).toHaveLength(11)
    expect(values('data-neutral').size).toBe(9)
  })

  it('counts the modes code ships beyond Figma’s plan cap', () => {
    expect(values('data-primary-theme').size).toBe(36)
    expect(values('data-nav-theme').size).toBe(37)
  })
})

describe('the All tokens page’s Theme switches', () => {
  it('lists every data-neutral value', () => {
    expect([...NEUTRALS].sort()).toEqual([...values('data-neutral')].sort())
  })

  it('lists every data-radius value', () => {
    expect([...RADIUS_MODES].sort()).toEqual([...values('data-radius')].sort())
  })

  it.each(SECTION_SWITCHES.filter((s) => s !== 'dark'))('%s works on any element', (attr) => {
    expect(theme).toMatch(new RegExp(`(^|,\\s*)\\[${attr}="[a-z-]+"\\]`, 'm'))
  })

  it('dark works on any element', () => {
    expect(theme).toContain('@custom-variant dark (&:where(.dark, .dark *));')
  })

  it.each(ROOT_ONLY_SWITCHES)('%s is read at the root only', (attr) => {
    expect(theme).not.toMatch(new RegExp(`(^|,\\s*)\\[${attr}=`, 'm'))
  })
})

describe('the All tokens page’s other claims', () => {
  it('names tokens that exist', () => {
    for (const token of EXAMPLE_TOKENS) expect(theme).toMatch(new RegExp(`^\\s*${token}:`, 'm'))
  })

  it('reference-only tokens hold the values it gives', () => {
    const widths = [...theme.matchAll(/^\s*--border-width-(\d+): (\d+)px;/gm)].map((m) =>
      Number(m[2]),
    )
    expect(widths).toEqual([0, 1, 2, 4, 6, 8])
    const opacities = [...theme.matchAll(/^\s*--opacity-(\d+):/gm)].map((m) => Number(m[1]))
    expect(opacities).toEqual(Array.from({ length: 21 }, (_, i) => i * 5))
  })

  it('nothing reads the reference-only tokens directly', () => {
    const readers = ['src', 'site', 'apps'].flatMap((dir) =>
      readdirSync(path.join(root, dir), { recursive: true, encoding: 'utf8' })
        .filter((f) => /\.(tsx?|css)$/.test(f) && !f.includes('node_modules'))
        .map((f) => path.join(dir, f))
        .filter((f) => f !== path.join('src', 'styles', 'theme.css'))
        .filter((f) => /var\(--(border-width|opacity)-/.test(read(f))),
    )
    expect(readers).toEqual([])
  })
})
