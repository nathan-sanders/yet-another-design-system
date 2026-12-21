import { describe, expect, it } from 'vitest'

import { CALENDAR_DEFAULTS, calendarCode, valueOf, weekdaysOnly } from './calendarCode'

describe('calendarCode', () => {
  it('writes the date and the name, and leaves every default out', () => {
    expect(calendarCode(CALENDAR_DEFAULTS)).toBe(`<Calendar
  defaultValue={new Date(2025, 0, 8)}
  aria-label="Choose a date"
/>`)
  })

  it('writes an empty range as the pair that seeds range mode', () => {
    expect(calendarCode({ ...CALENDAR_DEFAULTS, defaultValue: 'An empty range' })).toBe(
      '<Calendar defaultValue={[null, null]} aria-label="Choose a date" />',
    )
  })

  it('leaves the value out when there is none, and the name when it is empty', () => {
    expect(calendarCode({ ...CALENDAR_DEFAULTS, defaultValue: 'None', ariaLabel: '' })).toBe(
      '<Calendar />',
    )
  })

  it('puts one attribute a line, in the order the table lists them', () => {
    expect(
      calendarCode({
        ...CALENDAR_DEFAULTS,
        defaultValue: 'A range',
        numberOfMonths: '2',
        min: 'January 6, 2025',
        dateConstraints: 'Weekdays only',
        weekStartsOn: '1',
        hasOutsideDays: false,
        monthHeader: 'picker',
        yearRange: '2015 – 2025',
        locale: 'en-GB',
      }),
    ).toBe(`<Calendar
  defaultValue={[new Date(2025, 0, 12), new Date(2025, 1, 8)]}
  numberOfMonths={2}
  min={new Date(2025, 0, 6)}
  dateConstraints={[(date) => date.getDay() !== 0 && date.getDay() !== 6]}
  weekStartsOn={1}
  hasOutsideDays={false}
  monthHeader="picker"
  yearRange={[2015, 2025]}
  locale="en-GB"
  aria-label="Choose a date"
/>`)
  })
})

describe('the preview’s values', () => {
  it('match the code they are written as', () => {
    expect(valueOf('A date')).toEqual(new Date(2025, 0, 8))
    expect(valueOf('A range')).toEqual([new Date(2025, 0, 12), new Date(2025, 1, 8)])
    expect(valueOf('An empty range')).toEqual([null, null])
    expect(valueOf('None')).toBeNull()
  })

  it('keep weekends out and weekdays in', () => {
    expect(weekdaysOnly(new Date(2025, 0, 11))).toBe(false) // Saturday
    expect(weekdaysOnly(new Date(2025, 0, 12))).toBe(false) // Sunday
    expect(weekdaysOnly(new Date(2025, 0, 13))).toBe(true) // Monday
  })
})
