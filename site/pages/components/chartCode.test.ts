import { describe, expect, it } from 'vitest'

import { sliceData } from '../../../src/components/Chart/sample-data'
import { CHART_DEFAULTS, DASHBOARD_CODE, chartCode } from './chartCode'

describe('chartCode', () => {
  it('writes the container, its legend and the plot inside it', () => {
    expect(chartCode(CHART_DEFAULTS)).toBe(`<ChartContainer
  series={series}
  data={fortnight}
  xKey="date"
  label="Sessions, signups and conversions over 14 days"
  header={<ChartLegend />}
>
  <SessionsPlot data={fortnight} xKey="date" />
</ChartContainer>`)
  })

  it('writes the legend type, the swatch and the switches when they change', () => {
    const code = chartCode({
      ...CHART_DEFAULTS,
      height: '200',
      header: 'vertical',
      swatch: 'colorSwatch',
      swatchLine: false,
      interactiveLegend: true,
    })
    expect(code).toContain(
      '  height={200}\n  header={<ChartLegend type="vertical" />}\n  swatch="colorSwatch"\n  swatchLine={false}\n  interactiveLegend\n>',
    )
  })

  it('leaves the header out when there is no legend', () => {
    expect(chartCode({ ...CHART_DEFAULTS, header: 'None' })).not.toContain('header=')
  })

  it('states the dashboard donut’s real total', () => {
    const total = sliceData(6).reduce((sum, row) => sum + (row.sessions as number), 0)
    expect(DASHBOARD_CODE).toContain(`>${total.toLocaleString('en-US')}</Text>`)
  })
})
