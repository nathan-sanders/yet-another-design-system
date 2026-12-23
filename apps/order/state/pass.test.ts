import { describe, expect, it } from 'vitest'

import { history } from '../data/history'
import type { PlacedOrder } from './context'
import {
  isActive,
  longtimeMember,
  monthRange,
  passDate,
  renewsAt,
  savingsOf,
  statusLine,
  wouldHaveSaved,
  type Pass,
} from './pass'
import { totalsOf } from './pricing'

const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12).getTime()
const fifteen = { kind: 'percent', percent: 15 } as const
const wraps = history[0]!
const trial: Pass = { plan: 'annual', since: at(2026, 12, 22), trial: true }

describe('a member pays', () => {
  it('no delivery fee and half the service fee from $12, and the bill says what that saved', () => {
    const [full, less] = [false, true].map((m) => totalsOf(wraps.lines, 49, fifteen, 0, m))
    expect([full!.deliveryFee, full!.serviceFee, full!.pass]).toEqual([49, 124, undefined])
    expect([less!.deliveryFee, less!.serviceFee]).toEqual([0, 62])
    expect(less!.pass).toEqual({ delivery: 49, service: 62 })
    expect(full!.total - less!.total).toBe(49 + 62)
  })

  it('the usual fees under $12', () => {
    const cafe = history[2]!.lines
    expect(totalsOf(cafe, 99, fifteen, 0, true)).toEqual(totalsOf(cafe, 99, fifteen))
  })
})

describe('a membership', () => {
  it('is free for 30 days, then renews by its plan', () => {
    expect(statusLine(trial, at(2026, 12, 23))).toBe('Free until Jan 21, 2027 · then $96 a year')
    expect(statusLine(trial, at(2027, 2, 1))).toBe('Renews Jan 21, 2028 · $96 a year')
    const monthly = { ...trial, plan: 'monthly' as const }
    expect(passDate(renewsAt(monthly, at(2027, 3, 1)))).toBe('Mar 21, 2027')
    // Joined on the 31st: the short months take their last day.
    const late: Pass = { plan: 'monthly', since: at(2027, 1, 31), trial: false }
    expect(passDate(renewsAt(late, at(2027, 2, 1)))).toBe('Feb 28, 2027')
    expect(passDate(renewsAt(late, at(2027, 3, 1)))).toBe('Mar 31, 2027')
  })

  it('lasts until it ends once canceled', () => {
    const ended = { ...trial, endsAt: at(2027, 1, 21) }
    expect(isActive(ended, at(2027, 1, 20))).toBe(true)
    expect(isActive(ended, at(2027, 1, 22))).toBe(false)
    expect(isActive(null, 0)).toBe(false)
    expect(statusLine(ended, at(2026, 12, 23))).toBe('Ends Jan 21, 2027 · won’t renew')
  })
})

describe('savings', () => {
  const now = at(2026, 11, 12)
  const member = longtimeMember(now)
  const order: PlacedOrder = {
    ...wraps,
    id: 'mine',
    placedAt: now,
    totals: totalsOf(wraps.lines, 49, fifteen, 0, true),
  }

  it("are the file's for its member", () => {
    const s = savingsOf(member, history, now)
    expect([s.total, s.orders, Math.round(s.total / s.orders)]).toEqual([8640, 31, 279])
    expect(s.months.reduce((n, m) => n + m.saved, 0)).toBe(s.total)
    expect(monthRange(s.months)).toBe('June to November 2026')
    expect(statusLine(member, now)).toBe('Renews Jun 3, 2027 · $96 a year')
  })

  it('add up from the orders placed since joining', () => {
    const s = savingsOf(member, [order, ...history], now)
    expect([s.total, s.orders, s.freeDeliveries, s.months.at(-1)!.saved]).toEqual([
      8640 + 111,
      32,
      28,
      1915 + 111,
    ])
    const fresh = savingsOf({ ...trial, since: now }, [order], now)
    expect([fresh.total, fresh.orders, fresh.months.length]).toEqual([111, 1, 1])
    expect(savingsOf({ ...trial, since: now + 1 }, [order], now + 1).total).toBe(0)
  })

  it('name both years when they cross one', () => {
    const s = savingsOf(longtimeMember(at(2027, 1, 5)), [], at(2027, 1, 5))
    expect(monthRange(s.months)).toBe('August 2026 to January 2027')
  })

  it('would have been these on the past orders', () => {
    const { delivery, service, total, orders } = wouldHaveSaved(history)
    expect(orders).toBe(3)
    expect(delivery).toBe(49 + history[1]!.totals.deliveryFee)
    expect(total).toBe(delivery + service)
    expect(service).toBeGreaterThan(62)
  })
})
