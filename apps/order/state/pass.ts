import type { Cents } from '../data/types'
import type { PlacedOrder } from './context'
import { PASS_MINIMUM, PASS_SERVICE_RATE } from './pricing'

export type PlanId = 'annual' | 'monthly'

/** Yet Pass / Plans (`40006617:5265`). */
export const plans: Record<
  PlanId,
  { label: string; detail: string; price: string; months: number }
> = {
  annual: {
    label: 'Annual',
    detail: '$96 a year · works out to $8 a month',
    price: '$96 a year',
    months: 12,
  },
  monthly: { label: 'Monthly', detail: '$9.99 a month', price: '$9.99 a month', months: 1 },
}

export interface Pass {
  plan: PlanId
  since: number
  /** Joined on the 30 free days. */
  trial: boolean
  /** Canceled, and good until then. */
  endsAt?: number
  /** The file's member, who has been one for months: `#/account?member`. */
  longtime?: boolean
}

const TRIAL_DAYS = 30

const addDays = (ms: number, days: number) => {
  const date = new Date(ms)
  return date.setDate(date.getDate() + days)
}

/** The same day `months` on, or the last of a month that is too short for it. */
const addMonths = (ms: number, months: number) => {
  const date = new Date(ms)
  const day = date.getDate()
  date.setMonth(date.getMonth() + months, 1)
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  return date.setDate(Math.min(day, last))
}

export const trialEnd = (since: number) => addDays(since, TRIAL_DAYS)

export const inTrial = (pass: Pass, now: number) => pass.trial && now < trialEnd(pass.since)

/** When the next payment is, which is also what a canceled one runs to. */
export function renewsAt(pass: Pass, now: number): number {
  const start = pass.trial ? trialEnd(pass.since) : pass.since
  if (pass.trial && now < start) return start
  const { months } = plans[pass.plan]
  let n = 1
  while (addMonths(start, n * months) <= now) n++
  return addMonths(start, n * months)
}

/** A canceled membership is one until it runs out. */
export const isActive = (pass: Pass | null, now: number): pass is Pass =>
  pass !== null && (pass.endsAt === undefined || now < pass.endsAt)

/** The file's: an annual member since the 3rd, five months back. */
export function longtimeMember(now: number): Pass {
  const month = new Date(now)
  const since = new Date(month.getFullYear(), month.getMonth() - 5, 3).getTime()
  return { plan: 'annual', since, trial: false, longtime: true }
}

const longDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})
/** "Jun 3, 2027". */
export const passDate = (ms: number) => longDate.format(ms)

/** The line under the plan's name. */
export function statusLine(pass: Pass, now: number): string {
  if (pass.endsAt !== undefined) return `Ends ${passDate(pass.endsAt)} · won’t renew`
  const { price } = plans[pass.plan]
  const next = passDate(renewsAt(pass, now))
  return inTrial(pass, now) ? `Free until ${next} · then ${price}` : `Renews ${next} · ${price}`
}

export interface Savings {
  delivery: Cents
  service: Cents
  deals: Cents
  total: Cents
  orders: number
  freeDeliveries: number
  dealsUsed: number
  /** From the month they joined, six at most, oldest first. */
  months: { label: string; name: string; year: number; saved: Cents }[]
}

/** Yet Pass / Savings (`40006617:5678`). It gives the parts; the months are read off its bars. */
const drawn = {
  delivery: 4820,
  service: 2270,
  deals: 1550,
  orders: 31,
  freeDeliveries: 27,
  dealsUsed: 6,
  months: [910, 1250, 1495, 1325, 1745, 1915],
}

const shortMonth = new Intl.DateTimeFormat('en-US', { month: 'short' })
const longMonth = new Intl.DateTimeFormat('en-US', { month: 'long' })
const monthNumber = (ms: number) => new Date(ms).getFullYear() * 12 + new Date(ms).getMonth()

/** "July". */
export const monthName = (ms: number) => longMonth.format(ms)

/** What the membership saved, on orders placed with it and on the file's before them. */
export function savingsOf(pass: Pass, orders: PlacedOrder[], now: number): Savings {
  const base = pass.longtime
    ? drawn
    : { delivery: 0, service: 0, deals: 0, orders: 0, freeDeliveries: 0, dealsUsed: 0, months: [] }
  const mine = orders.filter((o) => o.totals.pass && o.placedAt >= pass.since)
  const sum = (of: (o: PlacedOrder) => Cents) => mine.reduce((n, o) => n + of(o), 0)
  const delivery = base.delivery + sum((o) => o.totals.pass!.delivery)
  const service = base.service + sum((o) => o.totals.pass!.service)

  const [first, last] = [monthNumber(pass.since), monthNumber(now)]
  const months = Array.from({ length: last - first + 1 }, (_, i) => {
    const date = new Date(Math.floor((first + i) / 12), (first + i) % 12, 1)
    return {
      label: shortMonth.format(date),
      name: longMonth.format(date),
      year: date.getFullYear(),
      saved:
        (base.months[i] ?? 0) +
        mine
          .filter((o) => monthNumber(o.placedAt) === first + i)
          .reduce((n, o) => n + o.totals.pass!.delivery + o.totals.pass!.service, 0),
    }
  }).slice(-6)

  return {
    delivery,
    service,
    deals: base.deals,
    total: delivery + service + base.deals,
    orders: base.orders + mine.length,
    freeDeliveries: base.freeDeliveries + mine.filter((o) => o.totals.pass!.delivery > 0).length,
    dealsUsed: base.dealsUsed,
    months,
  }
}

/** "June to November 2026", over a new year "August 2026 to January 2027". */
export function monthRange(months: Savings['months']): string {
  const [from, to] = [months[0]!, months.at(-1)!]
  if (from === to) return `${to.name} ${to.year}`
  return `${from.name}${from.year === to.year ? '' : ` ${from.year}`} to ${to.name} ${to.year}`
}

/** What the last few orders would have cost less, had they been a member's. */
export function wouldHaveSaved(orders: PlacedOrder[]) {
  const last = orders.slice(0, 5)
  const eligible = last.filter((o) => !o.totals.pass && o.totals.subtotal >= PASS_MINIMUM)
  const delivery = eligible.reduce((n, o) => n + o.totals.deliveryFee, 0)
  const service = eligible.reduce(
    (n, o) => n + o.totals.serviceFee - Math.round(o.totals.subtotal * PASS_SERVICE_RATE),
    0,
  )
  return { delivery, service, total: delivery + service, orders: last.length }
}
