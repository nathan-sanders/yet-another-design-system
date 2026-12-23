import { expect, it } from 'vitest'

import { history } from '../data/history'
import type { PlacedOrder } from './context'
import { demoOrder } from './demoOrders'
import { earlierLabel, isToday, notificationsFor } from './notifications'
import type { Report } from './refunds'
import { STAGE_MS } from './tracking'

const now = new Date().setHours(19, 30, 0, 0)
const none = { ratings: {}, reports: {} }
const placed: PlacedOrder = { ...history[0]!, id: 'live', storeId: 'protein-plates', placedAt: now }
const titles = (orders: PlacedOrder[], at = now) =>
  notificationsFor({ ...none, orders }, at).map((n) => n.title)

it("starts with the file's, all read", () => {
  expect(titles(history)).toEqual([
    '20% off at Wrap & Roll',
    'Order delivered',
    'Refund issued',
    'Back in stock',
  ])
  expect(notificationsFor({ ...none, orders: history }, now).some((n) => n.fresh)).toBe(false)
})

it('adds one as an order reaches each step', () => {
  const mine = (step: number) => titles([placed], now + step * STAGE_MS).slice(0, -4)
  const preparing = 'Protein Plates is preparing your order'
  expect(mine(0)).toEqual([preparing])
  expect(mine(1)).toEqual(['Your order is on the way', preparing])
  expect(mine(2)).toEqual(['Your order is on the way', preparing])
  expect(mine(3)).toEqual(['Order delivered', 'Your order is on the way', preparing])
})

it('says an order is scheduled, and nothing more until it starts', () => {
  const later = { ...placed, scheduledFor: now + 60 * 60_000 }
  expect(titles([later]).slice(0, -4)).toEqual(['Order scheduled'])
  expect(titles([later], now + 41 * 60_000).slice(0, -4)).toContain('Order delivered')
})

it('asks about a substitution, and waits there', () => {
  const order = { ...demoOrder('substitution', now)!, held: undefined }
  expect(titles([order], now + 40 * STAGE_MS).slice(0, -4)).toEqual([
    'Rainbow Chard is out of stock',
    'Marcus is shopping at Green Basket Market',
  ])
})

it('adds a refund, in the words of where it went', () => {
  const refund = (to: 'credit' | 'payment', lines: string[]) => {
    const report: Report = {
      reason: 'missing',
      lines,
      note: '',
      refund: { to, amount: 700, at: now },
    }
    return notificationsFor(
      { ratings: {}, orders: history, reports: { [history[0]!.id]: report } },
      now,
    )[0]!.body
  }
  expect(refund('payment', ['a'])).toBe('$7.00 back to Apple Pay for a missing item.')
  expect(refund('credit', ['a', 'b'])).toBe('$7.00 of Yet Order credit for missing items.')
})

it('stops asking how it was once it is rated', () => {
  const rating = { store: 'up', tags: [], items: {}, note: '', extraTip: 0 } as const
  const ratings = { [history[0]!.id]: { ...rating, tags: [] } }
  const note = notificationsFor({ orders: history, reports: {}, ratings }, now)[1]!
  expect([note.body, note.to]).toEqual([
    'Your Wrap & Roll order arrived.',
    '/orders/past-wrap-and-roll/receipt',
  ])
})

it('names a day by its weekday for a week, then by its date', () => {
  const days = (n: number) => now - n * 86_400_000
  expect(isToday(days(0), now)).toBe(true)
  expect(isToday(days(1), now)).toBe(false)
  expect(earlierLabel(days(6), now)).toMatch(/^[A-Z][a-z]{2}$/)
  expect(earlierLabel(days(7), now)).toMatch(/^[A-Z][a-z]{2} \d+$/)
})
