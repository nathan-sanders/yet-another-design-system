import { describe, expect, it } from 'vitest'

import { contrastRatio } from '../../docs/contrast'
import {
  CATEGORICAL,
  CHANNELS_CODE,
  TREE_MAP_DEFAULTS,
  blend,
  treeMapCode,
  worstOver,
} from './treeMapCode'

describe('treeMapCode', () => {
  it('writes the required props for the defaults', () => {
    expect(treeMapCode(TREE_MAP_DEFAULTS)).toBe(
      '<TreeMap groups={channels} label="Sessions by channel" />',
    )
  })

  it('writes the changes, and leaves out the default height', () => {
    const code = treeMapCode({
      ...TREE_MAP_DEFAULTS,
      data: 'longTail',
      height: '400',
      legend: 'vertical',
      showValues: true,
    })
    expect(code).toContain('  groups={longTail}')
    expect(code).toContain('  height={400}\n  legend="vertical"\n  showValues')
    expect(treeMapCode({ ...TREE_MAP_DEFAULTS, height: '320' })).not.toContain('height=')
  })

  it('writes each group with its tiles', () => {
    expect(CHANNELS_CODE).toContain('    key: "organic",\n    label: "Organic",')
    expect(CHANNELS_CODE).toContain('      { name: "Search", value: 4200 },')
  })
})

describe('the plate’s contrast', () => {
  it('names the twelve categorical tokens', () => {
    expect(CATEGORICAL[0]).toBe('data-viz-categorical-01')
    expect(CATEGORICAL[11]).toBe('data-viz-categorical-12')
  })

  it('blends an opaque color over another', () => {
    expect(blend('#000000', 0.4, '#FFFFFF')).toBe('#999999')
    expect(blend('#FF0000', 1, '#FFFFFF')).toBe('#ff0000')
  })

  it('finds the ground that gives the lowest ratio', () => {
    const plate = '#00000080'
    const grounds = ['#000000', '#FFFFFF', '#808080']
    const worst = worstOver('#FFFFFF', plate, grounds)
    expect(worst.index).toBe(1)
    expect(worst.ratio).toBeCloseTo(contrastRatio('#FFFFFF', plate, '#FFFFFF'))
  })
})
