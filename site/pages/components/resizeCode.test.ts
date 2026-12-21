import { describe, expect, it } from 'vitest'

import { NONE, RANGES, RESIZE_START, resizeCode } from './resizeCode'

describe('resizeCode', () => {
  it('writes the state, the required props, and what differs from the defaults', () => {
    expect(resizeCode(RESIZE_START)).toBe(`const [size, setSize] = useState(240)

<ResizeHandle
  label="Resize Sidebar"
  orientation="vertical"
  value={size}
  min={160}
  max={480}
  onResize={setSize}
  step={8}
  largeStep={40}
  valueText={(value) => \`\${value} pixels\`}
/>`)
  })

  it('leaves unit, step, largeStep, valueText and sized out at their defaults', () => {
    const code = resizeCode({
      ...RESIZE_START,
      step: '1',
      largeStep: '',
      unit: '1',
      valueText: NONE,
    })
    expect(code).not.toMatch(/unit=|step=|largeStep=|valueText=|sized=/)
  })

  it('omits largeStep when it equals step, and writes sized and unit when set', () => {
    const code = resizeCode({ ...RESIZE_START, largeStep: '8', unit: '2', sized: 'after' })
    expect(code).not.toContain('largeStep')
    expect(code).toContain('  unit={2}\n')
    expect(code).toContain('  sized="after"\n')
  })

  it('falls back to the orientation’s range for a bad entry, as the preview does', () => {
    const code = resizeCode({
      ...RESIZE_START,
      orientation: 'horizontal',
      ...RANGES.horizontal,
      min: 'abc',
      value: '',
    })
    expect(code.startsWith('const [size, setSize] = useState(160)')).toBe(true)
    expect(code).toContain('  min={96}\n')
    expect(code).toContain('  orientation="horizontal"\n')
  })
})
