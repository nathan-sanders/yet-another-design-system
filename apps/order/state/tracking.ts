export type Stage = 'preparing' | 'on-the-way' | 'arriving' | 'delivered'

const STAGES: Stage[] = ['preparing', 'on-the-way', 'arriving', 'delivered']

/**
 * How long the demo spends on each stage. A real order takes half an hour;
 * this one runs through its four screens in under a minute, so somebody
 * trying it sees them all. The clock times on screen are the real half hour.
 */
export const STAGE_MS = 12_000

/** What each stage is called on a badge, and how many of the four steps are behind it. */
export const stageInfo = {
  preparing: { label: 'Preparing', color: 'blue', step: 2 },
  'on-the-way': { label: 'On the way', color: 'blue', step: 3 },
  arriving: { label: 'Arriving', color: 'blue', step: 3 },
  delivered: { label: 'Delivered', color: 'green', step: 4 },
} as const satisfies Record<Stage, { label: string; color: 'blue' | 'green'; step: number }>

export const STEPS = 4

export const COURIER = 'Marcus'

const MINUTE = 60_000
const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })
export const clock = (ms: number) => time.format(ms).replace(/\s/g, ' ')
const date = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

/** "Thu, Nov 12". */
export const dayLabel = (ms: number) => date.format(ms)

export function stageAt(placedAt: number, now: number): Stage {
  const step = Math.floor(Math.max(0, now - placedAt) / STAGE_MS)
  return STAGES[Math.min(step, STAGES.length - 1)]!
}

/** The start of the arrival window: 20 minutes out, on the next five. */
const windowStart = (placedAt: number) =>
  Math.ceil((placedAt + 20 * MINUTE) / (5 * MINUTE)) * 5 * MINUTE

/** 20 to 30 minutes out, on the five minutes, as the file writes it: "7:35–7:45 PM". */
export function arrivalWindow(placedAt: number): string {
  const start = windowStart(placedAt)
  const [from, to] = [clock(start), clock(start + 10 * MINUTE)]
  const [fromTime, fromHalf] = from.split(' ')
  return from.slice(-2) === to.slice(-2) ? `${fromTime}–${to}` : `${fromTime} ${fromHalf}–${to}`
}

/** Six minutes into the window, which is where the file's 7:41 falls in 7:35–7:45. */
export const deliveredAt = (placedAt: number) => windowStart(placedAt) + 6 * MINUTE

/** 16 minutes in, the file's 7:05 to 7:21. */
export const pickedUpAt = (placedAt: number) => placedAt + 16 * MINUTE

export const minutesTaken = (placedAt: number) =>
  Math.round((deliveredAt(placedAt) - placedAt) / MINUTE)
