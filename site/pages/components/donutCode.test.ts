import { describe, expect, it } from 'vitest'

import { sliceData } from '../../../src/components/Chart/sample-data'
import { BROWSERS, BROWSERS_ALL, DATASET_KEYS, DONUT_DEFAULTS, donutCode } from './donutCode'

describe('donutCode', () => {
  it('writes the required props and the label for the defaults', () => {
    expect(donutCode(DONUT_DEFAULTS)).toBe(`<Donut
  data={browsers}
  nameKey="browser"
  valueKey="sessions"
  label="Sessions by browser"
/>`)
  })

  it('writes colorKey for the sentiment rows, and the other changes', () => {
    const code = donutCode({
      ...DONUT_DEFAULTS,
      data: 'sentiment',
      ...DATASET_KEYS.sentiment,
      height: '320',
      legend: 'vertical',
      interactiveLegend: true,
    })
    expect(code).toContain('  data={sentimentRows}\n  nameKey="tone"\n  valueKey="mentions"')
    expect(code).toContain('  colorKey="color"\n  label="Brand sentiment this week"')
    expect(code).toContain('  height={320}\n  legend="vertical"\n  interactiveLegend')
  })

  it('leaves out a height that is empty or the default', () => {
    expect(donutCode({ ...DONUT_DEFAULTS, height: '' })).not.toContain('height=')
    expect(donutCode({ ...DONUT_DEFAULTS, legend: 'false' })).toContain('legend={false}')
  })

  it('indents the total inside the element', () => {
    expect(donutCode({ ...DONUT_DEFAULTS, center: true })).toContain(`  center={
    <>
      <Text size="sm" color="subtle">Total sessions</Text>
      <Text size="3xl" weight="semibold" color="emphasized">9,050</Text>
    </>
  }`)
  })

  it('uses the stories’ own data', () => {
    expect(BROWSERS).toEqual(sliceData(6))
    expect(BROWSERS_ALL).toEqual(sliceData(8))
  })
})
