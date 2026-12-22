import { describe, expect, it } from 'vitest'

import { history } from '../data/history'
import { itemById, menu } from '../data/menu'
import {
  defaultChoices,
  itemCount,
  lineId,
  lineSummary,
  money,
  namesOf,
  nutritionOf,
  storeOf,
  totalsOf,
  unitPrice,
  withLine,
  type CartLine,
} from './pricing'

const line = (itemId: string, extra: Partial<CartLine> = {}): CartLine => {
  const base = { itemId, choices: defaultChoices(itemById(itemId)!), ...extra }
  return { quantity: 1, ...base, id: lineId(base) }
}

/** The cart every frame of the file shows. */
const cart = [line('grilled-chicken-plate'), line('harvest-grain-bowl'), line('green-smoothie')]
const fifteen = { kind: 'percent', percent: 15 } as const

describe('totals', () => {
  it("match Checkout's order summary", () => {
    const t = totalsOf(cart, 99, fifteen)
    expect(itemCount(cart)).toBe(3)
    expect([t.subtotal, t.deliveryFee, t.serviceFee, t.tax, t.tip, t.total].map(money)).toEqual([
      '$33.00',
      '$0.99',
      '$1.95',
      '$3.38',
      '$4.95',
      '$44.27',
    ])
    expect(t.smallOrderFee).toBe(0)
  })

  it('drop the delivery fee at $35', () => {
    expect(totalsOf([...cart, line('street-corn')], 99, fifteen).deliveryFee).toBe(0)
  })

  it('add the small order fee under $12', () => {
    expect(totalsOf([line('green-smoothie')], 99, fifteen).smallOrderFee).toBe(200)
  })

  it('take a custom tip as given', () => {
    expect(totalsOf(cart, 99, { kind: 'custom', amount: 700 }).tip).toBe(700)
  })
})

describe('a cart line', () => {
  it('reads as the file writes it', () => {
    expect(cart.map(lineSummary)).toEqual([
      'Brown rice · Grilled chicken · Charred greens · Roasted squash',
      'Farro · Chickpeas · Lemon tahini',
      'Spinach, mango, ginger, oat milk',
    ])
  })

  it('is the same row for the same choices, in any order, and another for other ones', () => {
    const plate = itemById('grilled-chicken-plate')!
    const choices = defaultChoices(plate)
    const reversed = { ...choices, toppings: [...choices.toppings!].reverse() }
    expect(line(plate.id, { choices: reversed }).id).toBe(line(plate.id).id)
    expect(line(plate.id, { choices: { ...choices, base: ['farro'] } }).id).not.toBe(
      line(plate.id).id,
    )
  })
})

describe('an item', () => {
  const plate = itemById('grilled-chicken-plate')!

  it('costs more with a paid option', () => {
    const choices = { ...defaultChoices(plate), protein: ['seared-salmon'], toppings: ['avocado'] }
    expect(unitPrice(plate, choices)).toBe(1350 + 300 + 150)
  })

  it('states its own nutrition as it comes, and follows a swap', () => {
    const choices = defaultChoices(plate)
    expect(nutritionOf(plate, choices)).toEqual({ calories: 520, protein: 46, carbs: 38 })
    expect(nutritionOf(plate, { ...choices, base: ['mixed-greens'] })?.calories).toBe(345)
  })

  it('has defaults that exist and fit its groups', () => {
    for (const item of menu) {
      for (const group of item.groups ?? []) {
        expect(group.defaults.length).toBeLessThanOrEqual(group.max)
        for (const id of group.defaults) expect(group.options.some((o) => o.id === id)).toBe(true)
      }
    }
  })
})

describe('past orders', () => {
  it("come to the file's totals", () => {
    expect(history.map((o) => [money(o.totals.total), itemCount(o.lines)])).toEqual([
      ['$28.14', 2],
      ['$46.80', 11],
      ['$9.75', 2],
    ])
    const { subtotal, deliveryFee, serviceFee, tax, tip } = history[0]!.totals
    expect([subtotal, deliveryFee, serviceFee, tax, tip]).toEqual([2100, 49, 124, 215, 326])
  })

  it('name what was in them as the file does', () => {
    expect(history.map((o) => namesOf(o.lines))).toEqual([
      'Chicken Caesar Wrap · Sweet Potato Fries',
      'Rainbow Chard · Oat Milk · Sourdough and 8 more',
      'Flat White · Almond Croissant',
    ])
  })
})

describe('a cart holds one store', () => {
  it('adds more of the same store, and starts over for another', () => {
    const wraps = history[0]!.lines
    const again = wraps.reduce((lines, l) => withLine(lines, l), wraps)
    expect(again.map((l) => l.quantity)).toEqual([2, 2])
    const over = wraps.reduce((lines, l) => withLine(lines, l), cart)
    expect(over).toEqual(wraps)
    expect(storeOf(over).name).toBe('Wrap & Roll')
  })
})
