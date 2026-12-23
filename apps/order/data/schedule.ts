const MINUTE = 60_000
const HALF_HOUR = 30 * MINUTE

const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })
export const clock = (ms: number) => time.format(ms).replace(/\s/g, ' ')

/** From one time to another, as the file writes it: "7:35–7:45 PM". */
export function span(start: number, minutes: number): string {
  const [from, to] = [clock(start), clock(start + minutes * MINUTE)]
  const [fromTime, fromHalf] = from.split(' ')
  return from.slice(-2) === to.slice(-2) ? `${fromTime}–${to}` : `${fromTime} ${fromHalf}–${to}`
}

/** Store / Closed (`40006608:3542`) opens at this; the Schedule sheet's last slot ends at ten. */
export const OPENS_AT = '10:30 AM'
const FIRST_SLOT = 10.5 * 60
const LAST_SLOT = 21.5 * 60

/** The day `after` days from now, at so many minutes past its midnight. */
function dayAt(now: number, after: number, minutes = 0): number {
  const day = new Date(now)
  day.setDate(day.getDate() + after)
  return day.setHours(0, minutes, 0, 0)
}

const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' })

export interface Day {
  label: string
  /** When each of its half hours starts. None once it is too late in the day. */
  slots: number[]
}

/**
 * The four days of the Schedule sheet (`40006603:3392`). The first slot is at
 * least half an hour off, as its 8:00 is from an order placed at 7:13. A store
 * that is closed has nothing more today.
 */
export function daysFrom(now: number, closed = false): Day[] {
  return [0, 1, 2, 3].map((after) => {
    const slots: number[] = []
    for (let at = FIRST_SLOT; at <= LAST_SLOT; at += 30) slots.push(dayAt(now, after, at))
    return {
      label: ['Today', 'Tomorrow'][after] ?? weekday.format(dayAt(now, after)),
      slots: slots.filter((s) => s >= now + HALF_HOUR && !(closed && after === 0)),
    }
  })
}

/** "8:30–9:00 PM", or "Sun, 8:30–9:00 PM" on another day. */
export const slotLabel = (slot: number, now: number) =>
  dayAt(slot, 0) === dayAt(now, 0) ? span(slot, 30) : `${weekday.format(slot)}, ${span(slot, 30)}`

/** Whether there is still time to make it. */
export const canStillMake = (slot: number, now: number) => slot >= now + 20 * MINUTE
