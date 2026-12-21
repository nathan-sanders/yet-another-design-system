import { describe, expect, it } from 'vitest'

import { CAMPAIGNS_CODE, SCATTER_DEFAULTS, scatterCode } from './scatterCode'

describe('scatterCode', () => {
  it('writes the required props for the defaults', () => {
    expect(scatterCode(SCATTER_DEFAULTS)).toBe(`<Scatter
  series={campaigns}
  label="Signups against spend, by campaign"
  xLabel="Spend"
  yLabel="Signups"
/>`)
  })

  it('writes the quadrant form, centered or at thresholds', () => {
    expect(scatterCode({ ...SCATTER_DEFAULTS, quadrant: 'center' })).toContain(
      '  quadrant={{ labels: quadrantLabels }}\n/>',
    )
    expect(scatterCode({ ...SCATTER_DEFAULTS, quadrant: 'thresholds' })).toContain(
      '  quadrant={{ x: 1000, y: 300, labels: quadrantLabels }}\n/>',
    )
  })

  it('leaves out yLines in the quadrant form, which draws no gridlines', () => {
    expect(scatterCode({ ...SCATTER_DEFAULTS, yLines: '3' })).toContain('  yLines={3}\n')
    expect(scatterCode({ ...SCATTER_DEFAULTS, yLines: '3', quadrant: 'center' })).not.toContain(
      'yLines',
    )
  })

  it('declares each series with two points and a count of the rest', () => {
    expect(CAMPAIGNS_CODE).toMatch(
      /key: "search",\n {4}label: "Search",\n {4}points: \[\{ x: \d+, y: \d+ \}, \{ x: \d+, y: \d+ \}, \/\* … 22 more \*\/\],/,
    )
    expect(CAMPAIGNS_CODE).toMatch(/label: "North" \}/)
  })
})
