import { slotLabel, span } from '../data/schedule'
import type { PlacedOrder } from './context'

export { clock } from '../data/schedule'

export type Stage = 'scheduled' | 'preparing' | 'on-the-way' | 'arriving' | 'delivered'

/** The parts of an order that say when things happen to it. */
export type Timed = Pick<PlacedOrder, 'placedAt' | 'scheduledFor' | 'swap' | 'late' | 'held'>

const STAGES: Stage[] = ['preparing', 'on-the-way', 'arriving', 'delivered']

/**
 * How long the demo spends on each stage. A real order takes half an hour;
 * this one runs through its four screens in under a minute, so somebody
 * trying it sees them all. The clock times on screen are the real half hour.
 */
export const STAGE_MS = 12_000

/** What each stage is called on a badge, and how many of the four steps are behind it. */
export const stageInfo = {
  scheduled: { label: 'Scheduled', color: 'blue', step: 1 },
  preparing: { label: 'Preparing', color: 'blue', step: 2 },
  'on-the-way': { label: 'On the way', color: 'blue', step: 3 },
  arriving: { label: 'Arriving', color: 'blue', step: 3 },
  delivered: { label: 'Delivered', color: 'green', step: 4 },
} as const satisfies Record<Stage, { label: string; color: 'blue' | 'green'; step: number }>

export const STEPS = 4

export const COURIER = 'Marcus'

const MINUTE = 60_000
const date = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

/** "Thu, Nov 12". */
export const dayLabel = (ms: number) => date.format(ms)

/** When the store starts on it: at once, or 20 minutes before the time it was scheduled for. */
export const startOf = (order: Timed) =>
  order.scheduledFor === undefined ? order.placedAt : order.scheduledFor - 20 * MINUTE

/** When its stages began to run. A question about a swap stops them until it is answered. */
export const runsFrom = (order: Timed) =>
  order.swap ? (order.swap.answeredAt ?? Infinity) : startOf(order)

export function stageAt(order: Timed, now: number): Stage {
  if (order.held) return order.held
  if (order.scheduledFor !== undefined && now < startOf(order)) return 'scheduled'
  const step = Math.floor(Math.max(0, now - runsFrom(order)) / STAGE_MS)
  return STAGES[Math.min(step, STAGES.length - 1)]!
}

/** The start of the arrival window: 20 minutes out, on the next five, and later for a late one. */
const windowStart = (order: Timed) =>
  Math.ceil((startOf(order) + 20 * MINUTE) / (5 * MINUTE)) * 5 * MINUTE + (order.late ?? 0) * MINUTE

/** 20 to 30 minutes out, on the five minutes, or the half hour it was scheduled for. */
export const arrivalWindow = (order: Timed, now = Date.now()): string =>
  order.scheduledFor === undefined
    ? span(windowStart(order), 10)
    : slotLabel(order.scheduledFor, now)

/** Six minutes into the window, which is where the file's 7:41 falls in 7:35–7:45. */
export const deliveredAt = (order: Timed) => windowStart(order) + 6 * MINUTE

/** 16 minutes in, the file's 7:05 to 7:21. */
export const pickedUpAt = (order: Timed) => startOf(order) + 16 * MINUTE

export const minutesTaken = (order: Timed) =>
  Math.round((deliveredAt(order) - startOf(order)) / MINUTE)
