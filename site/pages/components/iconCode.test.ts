import { describe, expect, it } from 'vitest'

import { DEFAULTS, iconCode } from './iconCode'

describe('iconCode', () => {
  it('writes the glyph and leaves every default out', () => {
    expect(iconCode(DEFAULTS)).toBe('<Icon icon={Star} />')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(iconCode({ icon: 'AlertTriangle', size: 'large', label: 'Warning' })).toBe(
      '<Icon icon={AlertTriangle} size="large" label="Warning" />',
    )
  })

  it('braces a label that would need escaping', () => {
    expect(iconCode({ ...DEFAULTS, label: 'Rated "5"' })).toBe(
      '<Icon icon={Star} label={"Rated \\"5\\""} />',
    )
  })
})
