import { describe, expect, it } from 'vitest'

import { clock } from '../data/schedule'
import { demoOrder } from './demoOrders'
import { answered } from './swap'
import { arrivalWindow, deliveredAt, minutesTaken, STAGE_MS, stageAt } from './tracking'

const at = (h: number, m: number) => new Date(2026, 10, 12, h, m).getTime()
const placed = (placedAt: number) => ({ placedAt })

describe('tracking', () => {
  it('runs through the four stages and stays delivered', () => {
    const steps = [0, 1, 2, 3, 40].map((n) => stageAt(placed(1000), 1000 + n * STAGE_MS))
    expect(steps).toEqual(['preparing', 'on-the-way', 'arriving', 'delivered', 'delivered'])
  })

  it('does not go backwards on a clock that did', () => {
    expect(stageAt(placed(5000), 0)).toBe('preparing')
  })

  it("states the file's times", () => {
    expect(arrivalWindow(placed(at(19, 13)))).toBe('7:35–7:45 PM')
    expect(clock(deliveredAt(placed(at(19, 13))))).toBe('7:41 PM')
    expect(minutesTaken(placed(at(19, 13)))).toBe(28)
  })

  it('names both halves of the day when the window crosses noon', () => {
    expect(arrivalWindow(placed(at(11, 33)))).toBe('11:55 AM–12:05 PM')
  })

  it('waits for the time it was scheduled for', () => {
    const order = { placedAt: at(9, 0), scheduledFor: at(20, 30) }
    expect(stageAt(order, at(20, 9))).toBe('scheduled')
    expect(stageAt(order, at(20, 10))).toBe('preparing')
    expect(stageAt(order, at(20, 11))).toBe('delivered')
    expect(arrivalWindow(order, at(9, 0))).toBe('8:30–9:00 PM')
    expect(clock(deliveredAt(order))).toBe('8:36 PM')
    expect(minutesTaken(order)).toBe(26)
  })

  it('waits for an answer about a substitution', () => {
    const order = { ...demoOrder('substitution', 1000)!, held: undefined }
    expect(stageAt(order, 1000 + 40 * STAGE_MS)).toBe('preparing')
    const after = answered(order, 'approved', 9000)
    expect(stageAt(after, 9000)).toBe('preparing')
    expect(stageAt(after, 9000 + 3 * STAGE_MS)).toBe('delivered')
  })

  it("moves a late order by as much, to the file's times", () => {
    expect(arrivalWindow({ placedAt: at(19, 13), late: 15 })).toBe('7:50–8:00 PM')
  })
})
