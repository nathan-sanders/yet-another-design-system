import { describe, expect, it } from 'vitest'

import { DATASET_TEXT, HEAT_MAP_DEFAULTS, QUARTERS_CODE, heatMapCode } from './heatMapCode'

describe('heatMapCode', () => {
  it('writes the three arrays, the label and the value name for the defaults', () => {
    expect(heatMapCode(HEAT_MAP_DEFAULTS)).toBe(`<HeatMap
  rows={days}
  columns={hours}
  values={sessions}
  label="Sessions by day of week and hour"
  valueLabel="Sessions"
/>`)
  })

  it('writes every changed prop, and the legend as an object', () => {
    const code = heatMapCode({
      ...HEAT_MAP_DEFAULTS,
      data: 'quarters',
      ...DATASET_TEXT.quarters,
      scale: 'b',
      min: '0',
      max: '500',
      cellHeight: '48',
      columnLabelEvery: '2',
      legend: 'quietBusy',
    })
    expect(code).toContain('  rows={quarters}\n  columns={regions}\n  values={revenue}')
    expect(code).toContain(
      '  scale="b"\n  min={0}\n  max={500}\n  cellHeight={48}\n  columnLabelEvery={2}',
    )
    expect(code).toContain('  legend={{ start: "Quiet", end: "Busy" }}\n  valueLabel="Revenue"')
  })

  it('leaves out defaults and empty fields', () => {
    const code = heatMapCode({ ...HEAT_MAP_DEFAULTS, valueLabel: 'Value', legend: 'false' })
    expect(code).not.toContain('valueLabel')
    expect(code).not.toContain('min=')
    expect(code).toContain('legend={false}')
  })

  it('writes the small grid as plain arrays', () => {
    expect(QUARTERS_CODE).toContain('const quarters = ["Q1", "Q2", "Q3", "Q4"]')
    expect(QUARTERS_CODE).toContain('  [210, 380, 300, null],')
  })
})
