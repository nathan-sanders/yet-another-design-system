import { describe, expect, it } from 'vitest'

import { arrivalWindow, clock, deliveredAt, minutesTaken, STAGE_MS, stageAt } from './tracking'

const at = (h: number, m: number) => new Date(2026, 10, 12, h, m).getTime()

describe('tracking', () => {
  it('runs through the four stages and stays delivered', () => {
    const steps = [0, 1, 2, 3, 40].map((n) => stageAt(1000, 1000 + n * STAGE_MS))
    expect(steps).toEqual(['preparing', 'on-the-way', 'arriving', 'delivered', 'delivered'])
  })

  it('does not go backwards on a clock that did', () => {
    expect(stageAt(5000, 0)).toBe('preparing')
  })

  it("states the file's times", () => {
    expect(arrivalWindow(at(19, 13))).toBe('7:35–7:45 PM')
    expect(clock(deliveredAt(at(19, 13)))).toBe('7:41 PM')
    expect(minutesTaken(at(19, 13))).toBe(28)
  })

  it('names both halves of the day when the window crosses noon', () => {
    expect(arrivalWindow(at(11, 33))).toBe('11:55 AM–12:05 PM')
  })
})
