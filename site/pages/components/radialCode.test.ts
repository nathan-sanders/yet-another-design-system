import { describe, expect, it } from 'vitest'

import { RADIAL_DEFAULTS, radialCode } from './radialCode'

describe('radialCode', () => {
  it('writes the frame’s code for the defaults', () => {
    expect(radialCode(RADIAL_DEFAULTS)).toBe(`<Radial
  data={rollout}
  nameKey="team"
  valueKey="complete"
  max={100}
  label="Rollout completion by team"
/>`)
  })

  it('leaves out max when the field is empty, and writes the other changes', () => {
    const code = radialCode({
      ...RADIAL_DEFAULTS,
      max: '',
      height: '320',
      legend: 'false',
      interactiveLegend: true,
      valueLabel: 'Done',
    })
    expect(code).not.toContain('max=')
    expect(code).toContain(
      '  height={320}\n  legend={false}\n  interactiveLegend\n  valueLabel="Done"',
    )
  })

  it('indents a center figure inside the element', () => {
    expect(radialCode({ ...RADIAL_DEFAULTS, center: true })).toContain(`  center={
    <>
      <Text size="sm" color="subtle">Average</Text>
      <Text size="3xl" weight="semibold" color="emphasized">64%</Text>
    </>
  }`)
  })
})
