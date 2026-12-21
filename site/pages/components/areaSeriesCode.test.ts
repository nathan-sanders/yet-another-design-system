import { describe, expect, it } from 'vitest'

import { AREA_SERIES_DEFAULTS, SERIES_CODE, areaSeriesCode } from './areaSeriesCode'

describe('areaSeriesCode', () => {
  it('writes only the required props and the label for the defaults', () => {
    expect(areaSeriesCode(AREA_SERIES_DEFAULTS)).toBe(`<AreaSeries
  data={daily}
  xKey="date"
  series={series}
  label="Sessions and signups over 31 days"
/>`)
  })

  it('writes the fill and the other changes, in the table’s order', () => {
    const code = areaSeriesCode({
      ...AREA_SERIES_DEFAULTS,
      data: 'monthly',
      series: 'sessions',
      interpolation: 'linear',
      fill: 'gradient',
      legend: 'vertical',
    })
    expect(code).toContain('  data={monthly}\n')
    expect(code).toContain('  series={sessions}\n')
    expect(code).toContain('  interpolation="linear"\n  fill="gradient"\n  legend="vertical"\n/>')
  })

  it('declares the series largest first', () => {
    expect(SERIES_CODE).toBe(`const series = [
  { key: "sessions", label: "Sessions" },
  { key: "signups", label: "Signups" },
]`)
  })
})
