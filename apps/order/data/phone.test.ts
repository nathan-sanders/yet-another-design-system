import { describe, expect, it } from 'vitest'

import { PHONE, readPhone } from './phone'

describe('readPhone', () => {
  it('reads a number however it is typed', () => {
    for (const typed of [PHONE, '3125550142', '312.555.0142', '+1 312 555 0142', ' 1-312-555-0142'])
      expect(readPhone(typed)).toBe(PHONE)
  })

  it('refuses what is not one', () => {
    for (const typed of [
      '',
      '555-0142',
      '312555014',
      '31255501422',
      '112 555 0142',
      '312 555 0142 ext',
    ])
      expect(readPhone(typed)).toBeUndefined()
  })
})
