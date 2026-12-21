import { describe, expect, it } from 'vitest'

import { FIVE_AXES_CODE, RADAR_DEFAULTS, radarCode } from './radarCode'

describe('radarCode', () => {
  it('writes the required props for the defaults', () => {
    expect(radarCode(RADAR_DEFAULTS)).toBe(`<Radar
  data={fiveAxes}
  axisKey="dimension"
  series={threeModels}
  label="Three models compared across five dimensions"
/>`)
  })

  it('writes the changes, and leaves out the default height', () => {
    const code = radarCode({
      ...RADAR_DEFAULTS,
      data: 'sixAxes',
      series: 'twoModels',
      height: '360',
      showScale: true,
      legend: 'vertical',
      interactiveLegend: true,
    })
    expect(code).toContain('  data={sixAxes}\n  axisKey="dimension"\n  series={twoModels}')
    expect(code).toContain('  height={360}\n  showScale\n  legend="vertical"\n  interactiveLegend')
    expect(radarCode({ ...RADAR_DEFAULTS, height: '320' })).not.toContain('height=')
  })

  it('writes the five dimensions as rows with a value per series', () => {
    expect(FIVE_AXES_CODE).toContain(
      '  { dimension: "Speed", modelA: 88, modelB: 64, modelC: 72 },',
    )
    expect(FIVE_AXES_CODE).toContain('  { key: "modelC", label: "Model C" },')
  })
})
