import { describe, expect, it } from 'vitest'

import { bezelOf, devices, stageScale } from './devices'

describe('the device stage', () => {
  it('opens on the size the file draws', () => {
    expect([devices[0]!.width, devices[0]!.height]).toEqual([402, 874])
  })

  it('fits every phone in the window at one scale', () => {
    for (const height of [600, 720, 900, 1400]) {
      for (const d of devices) {
        expect((d.height + 2 * bezelOf(d)) * stageScale(height)).toBeLessThanOrEqual(height)
      }
    }
  })

  it('never draws a phone larger than life', () => {
    expect(stageScale(3000)).toBe(1)
  })
})
