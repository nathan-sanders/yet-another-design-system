import { describe, expect, it } from 'vitest'

import { demoOrder } from './demoOrders'
import { answered, questionOf, swapFor } from './swap'

const order = demoOrder('substitution', 1000)!
const sumOf = ({ totals: t }: typeof order) =>
  t.subtotal + t.deliveryFee + t.serviceFee + t.smallOrderFee + t.tax + t.tip - (t.credit ?? 0)

describe('a substitution', () => {
  it("asks the file's question", () => {
    const { out, instead, more } = questionOf(order)!
    expect([out.name, instead.name, more]).toEqual(['Rainbow Chard', 'Organic Rainbow Chard', 50])
  })

  it('is asked only of a grocery basket with something else in it, if swaps are allowed', () => {
    expect(swapFor('green-basket', order.lines, true)).toBeDefined()
    expect(swapFor('green-basket', order.lines, false)).toBeUndefined()
    expect(swapFor('green-basket', order.lines.slice(0, 1), true)).toBeUndefined()
    expect(swapFor('protein-plates', order.lines, true)).toBeUndefined()
  })

  it('moves the price of the item and nothing else', () => {
    const yes = answered(order, 'approved', 2000)
    expect(yes.lines.map((l) => l.itemId)).toEqual([
      'organic-rainbow-chard',
      'oat-milk',
      'sourdough',
    ])
    expect(yes.totals.total - order.totals.total).toBe(50)
    const no = answered(order, 'refunded', 2000)
    expect(no.lines).toHaveLength(2)
    expect(no.totals.total - order.totals.total).toBe(-299)
    for (const o of [yes, no]) {
      expect(sumOf(o)).toBe(o.totals.total)
      expect(questionOf(o)).toBeUndefined()
      expect(answered(o, 'refunded', 3000)).toBe(o)
    }
  })
})
