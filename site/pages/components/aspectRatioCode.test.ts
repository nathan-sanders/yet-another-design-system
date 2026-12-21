import { describe, expect, it } from 'vitest'

import { ASPECT_DEFAULTS, NONE, aspectRatioCode, ratioValue } from './aspectRatioCode'

describe('aspectRatioCode', () => {
  it('leaves the 16/9 default out and writes the fit the preview uses', () => {
    expect(aspectRatioCode(ASPECT_DEFAULTS))
      .toBe(`<AspectRatio fit="cover" className="bg-surface-background-primary">
  <img src={photo} alt="" />
</AspectRatio>`)
  })

  it('writes a named ratio as a string and a custom one as a number', () => {
    expect(aspectRatioCode({ ...ASPECT_DEFAULTS, ratio: '1/1' })).toContain('ratio="1/1"')
    expect(aspectRatioCode({ ...ASPECT_DEFAULTS, ratio: '2.35' })).toContain('ratio={2.35}')
  })

  it('drops fit when it is unset, and writes the shape', () => {
    expect(aspectRatioCode({ ratio: '4/5', fit: NONE, shape: 'ellipse' })).toBe(`<AspectRatio
  ratio="4/5"
  shape="ellipse"
  className="bg-surface-background-primary"
>
  <img src={photo} alt="" />
</AspectRatio>`)
  })

  it('reads a ratio as the component takes it', () => {
    expect(ratioValue('9/16')).toBe('9/16')
    expect(ratioValue('2.35')).toBe(2.35)
  })
})
