import { describe, expect, it } from 'vitest'

import { CAROUSEL_DEFAULTS, CARDS_CODE, carouselCode } from './carouselCode'

describe('carouselCode', () => {
  it('writes the required label and leaves every default out', () => {
    const code = carouselCode(CAROUSEL_DEFAULTS)
    expect(code.split('\n')[0]).toBe('<Carousel aria-label="Sample slides">')
    expect(code).toContain('  <AspectRatio')
    expect(code.endsWith('</Carousel>')).toBe(true)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      carouselCode({ ...CAROUSEL_DEFAULTS, hasPagination: false, hasLoop: true }).split('\n')[0],
    ).toBe('<Carousel aria-label="Sample slides" hasPagination={false} hasLoop>')
  })

  it('hugs cards in a strip, and breaks a long opening tag', () => {
    const code = carouselCode({
      ...CAROUSEL_DEFAULTS,
      ariaLabel: 'Feature cards',
      hasSnap: false,
      layout: 'hug',
      gap: '3',
    })
    expect(code).toBe(`<Carousel
  aria-label="Feature cards"
  hasSnap={false}
  layout="hug"
  gap={3}
>
  ${CARDS_CODE.replace(/\n/g, '\n  ')}
</Carousel>`)
  })
})
