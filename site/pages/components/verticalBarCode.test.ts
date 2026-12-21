import { describe, expect, it } from 'vitest'

import { VERTICAL_BAR_DEFAULTS, verticalBarCode } from './verticalBarCode'

describe('verticalBarCode', () => {
  it('writes stacked for the Playground story’s chart', () => {
    expect(verticalBarCode(VERTICAL_BAR_DEFAULTS)).toBe(`<VerticalBar
  data={daily}
  xKey="date"
  series={series}
  label="Sessions, signups and conversions over 31 days"
  stacked
/>`)
  })

  it('leaves stacked out when grouped, and writes showTotal either way it is set', () => {
    const grouped = verticalBarCode({ ...VERTICAL_BAR_DEFAULTS, stacked: false, showTotal: 'true' })
    expect(grouped).not.toContain('stacked')
    expect(grouped).toContain('  showTotal\n/>')
    expect(verticalBarCode({ ...VERTICAL_BAR_DEFAULTS, showTotal: 'false' })).toContain(
      '  stacked\n  showTotal={false}\n/>',
    )
  })

  it('writes the overlay and the axis changes', () => {
    const code = verticalBarCode({
      ...VERTICAL_BAR_DEFAULTS,
      accessibilityOverlay: true,
      yLines: '3',
      xPreset: 'months',
    })
    expect(code).toContain(
      '  stacked\n  accessibilityOverlay\n  yLines={3}\n  xPreset="months"\n/>',
    )
  })
})
