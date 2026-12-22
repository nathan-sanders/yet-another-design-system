import { describe, expect, it } from 'vitest'

import { history } from '../data/history'
import type { PlacedOrder } from './context'
import { totalsOf } from './pricing'
import { apology, creditLeft, refundRows, type Report } from './refunds'

const [wraps, grocery, cafe] = history as [PlacedOrder, PlacedOrder, PlacedOrder]
const report = (order: PlacedOrder, itemIds: string[], reason: Report['reason'] = 'missing') => ({
  reason,
  note: '',
  lines: order.lines.filter((l) => itemIds.includes(l.itemId)).map((l) => l.id),
})

describe('a refund', () => {
  it("is the file's: the fries, for $7.00", () => {
    const fries = report(wraps, ['sweet-potato-fries'])
    expect(apology(wraps, fries)).toBe('Sorry about the fries')
    expect(refundRows(wraps, fries).map((r) => [r.name, r.amount])).toEqual([
      ['Sweet Potato Fries', 700],
    ])
  })

  it('covers every one of a row, and says sorry for the order past one item', () => {
    const two = report(grocery, ['sweet-corn', 'oat-milk'])
    expect(refundRows(grocery, two).map((r) => [r.name, r.amount])).toEqual([
      ['Oat Milk', 549],
      ['4× Sweet Corn', 356],
    ])
    expect(apology(grocery, two)).toBe('Sorry about your order')
    expect(apology(cafe, report(cafe, ['flat-white']))).toBe('Sorry about the flat white')
  })

  it('gives a late order its fees back', () => {
    expect(refundRows(wraps, report(wraps, [], 'late'))).toEqual([
      { id: 'fees', name: 'Delivery and service fees', amount: 49 + 124 },
    ])
    expect(refundRows(cafe, report(cafe, [], 'late'))[0]!.name).toBe('Service fee')
  })
})

describe('credit', () => {
  const taken = (to: 'credit' | 'payment'): Record<string, Report> => ({
    a: { ...report(wraps, []), refund: { to, amount: 700 } },
  })

  it('comes from refunds taken as credit, and goes as orders spend it', () => {
    expect(creditLeft([], taken('payment'))).toBe(0)
    expect(creditLeft([], taken('credit'))).toBe(700)
    const spent = { ...wraps, totals: { ...wraps.totals, credit: 500 } }
    expect(creditLeft([spent], taken('credit'))).toBe(200)
  })

  it('comes off the total and never past it', () => {
    const tip = { kind: 'custom', amount: 0 } as const
    const full = totalsOf(wraps.lines, 49, tip)
    expect(totalsOf(wraps.lines, 49, tip, 700).total).toBe(full.total - 700)
    const all = totalsOf(wraps.lines, 49, tip, 99_999)
    expect([all.credit, all.total]).toEqual([full.total, 0])
  })
})
