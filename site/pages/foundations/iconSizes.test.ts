import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { ICON_SIZES, STROKE_WEIGHT } from './iconSizes'

const read = (file: string) =>
  readFileSync(path.join(import.meta.dirname, '../../..', file), 'utf8')
const icon = read('src/components/Icon/Icon.tsx')
const theme = read('src/styles/theme.css')

describe('the Icons page’s Sizes table', () => {
  it.each(ICON_SIZES)('$name is $utility, $px px', ({ prop, px, utility }) => {
    expect(icon).toMatch(new RegExp(`'?${prop}'?: '${utility.replace('.', '\\.')}'`))
    expect(parseFloat(utility.slice('size-'.length)) * 4).toBe(px)
  })

  it('lists every size Icon has', () => {
    const block = icon.slice(icon.indexOf('size: {'), icon.indexOf('}', icon.indexOf('size: {')))
    expect(block.match(/'size-[\d.]+'/g)).toHaveLength(ICON_SIZES.length)
  })

  it('describes the stroke weight theme.css sets', () => {
    expect(theme).toContain(`--icon-stroke-weight: ${STROKE_WEIGHT};`)
    expect(icon).toContain('[stroke-width:var(--icon-stroke-weight)]')
    expect(icon).toContain('[vector-effect:non-scaling-stroke]')
  })
})
