import { describe, expect, it } from 'vitest'

import { canStillMake, daysFrom, slotLabel, span } from './schedule'

// The file's Friday the 13th.
const at = (h: number, m: number, day = 13) => new Date(2026, 10, day, h, m).getTime()

describe('scheduling ahead', () => {
  it("offers the file's days and times", () => {
    const days = daysFrom(at(19, 13))
    expect(days.map((d) => d.label)).toEqual(['Today', 'Tomorrow', 'Sun', 'Mon'])
    expect(days[0]!.slots.map((s) => span(s, 30))).toEqual([
      '8:00–8:30 PM',
      '8:30–9:00 PM',
      '9:00–9:30 PM',
      '9:30–10:00 PM',
    ])
  })

  it('has nothing left today late at night, or at a closed store', () => {
    expect(daysFrom(at(21, 30))[0]!.slots).toEqual([])
    const closed = daysFrom(at(12, 0), true)
    expect(closed[0]!.slots).toEqual([])
    expect(span(closed[1]!.slots[0]!, 30)).toBe('10:30–11:00 AM')
  })

  it('names another day, and both halves of one across noon', () => {
    expect(slotLabel(at(20, 30), at(19, 0))).toBe('8:30–9:00 PM')
    expect(slotLabel(at(11, 30, 15), at(19, 0))).toBe('Sun, 11:30 AM–12:00 PM')
  })

  it('lets a slot go once it is too close', () => {
    expect(canStillMake(at(20, 0), at(19, 40))).toBe(true)
    expect(canStillMake(at(20, 0), at(19, 41))).toBe(false)
  })
})
