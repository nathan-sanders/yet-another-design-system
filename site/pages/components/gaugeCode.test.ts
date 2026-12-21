import { describe, expect, it } from 'vitest'

import { gaugeData } from '../../../src/components/Chart/sample-data'
import { DATASET_KEYS, GAUGE_DEFAULTS, STAGES, gaugeCode } from './gaugeCode'

describe('gaugeCode', () => {
  it('writes the required props and the label for the defaults', () => {
    expect(gaugeCode(GAUGE_DEFAULTS)).toBe(`<Gauge
  data={stages}
  nameKey="stage"
  valueKey="amount"
  label="Quarterly target by stage"
/>`)
  })

  it('writes colorKey for the sentiment rows, and the other changes', () => {
    const code = gaugeCode({
      ...GAUGE_DEFAULTS,
      data: 'sentiment',
      ...DATASET_KEYS.sentiment,
      height: '240',
      legend: 'false',
      interactiveLegend: true,
    })
    expect(code).toContain('  data={sentimentRows}\n  nameKey="tone"\n  valueKey="mentions"')
    expect(code).toContain('  colorKey="color"\n  label="Brand sentiment this week"')
    expect(code).toContain('  height={240}\n  legend={false}\n  interactiveLegend')
  })

  it('leaves out the default height of 200', () => {
    expect(gaugeCode({ ...GAUGE_DEFAULTS, height: '200' })).not.toContain('height=')
  })

  it('indents the figure under the arch inside the element', () => {
    expect(gaugeCode({ ...GAUGE_DEFAULTS, center: true })).toContain(`  center={
    <>
      <Text size="sm" color="subtle">Quarterly target</Text>`)
  })

  it('uses the stories’ own data', () => {
    expect(STAGES).toEqual(gaugeData())
  })
})
