export type Stage = 'preparing' | 'on-the-way' | 'arriving' | 'delivered'

const STAGES: Stage[] = ['preparing', 'on-the-way', 'arriving', 'delivered']

/**
 * How long the demo spends on each stage. A real order takes half an hour;
 * this one runs through its four screens in under a minute, so somebody
 * trying it sees them all. The clock times on screen are the real half hour.
 */
export const STAGE_MS = 12_000

const MINUTE = 60_000
const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })
const clock = (ms: number) => time.format(ms).replace(/\s/g, ' ')

export function stageAt(placedAt: number, now: number): Stage {
  const step = Math.floor(Math.max(0, now - placedAt) / STAGE_MS)
  return STAGES[Math.min(step, STAGES.length - 1)]!
}

/** 20 to 30 minutes out, on the five minutes, as the file writes it: "7:35–7:45 PM". */
export function arrivalWindow(placedAt: number): string {
  const start = Math.ceil((placedAt + 20 * MINUTE) / (5 * MINUTE)) * 5 * MINUTE
  const [from, to] = [clock(start), clock(start + 10 * MINUTE)]
  const [fromTime, fromHalf] = from.split(' ')
  return from.slice(-2) === to.slice(-2) ? `${fromTime}–${to}` : `${fromTime} ${fromHalf}–${to}`
}

/** Six minutes into the window, which is where the file's 7:41 falls in 7:35–7:45. */
export function deliveredTime(placedAt: number): string {
  const start = Math.ceil((placedAt + 20 * MINUTE) / (5 * MINUTE)) * 5 * MINUTE
  return clock(start + 6 * MINUTE)
}
