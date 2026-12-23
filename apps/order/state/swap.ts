import { GREEN_BASKET } from '../data/groceries'
import { itemById } from '../data/menu'
import type { MenuItem } from '../data/types'
import type { PlacedOrder } from './context'
import { lineId, linePrice, type CartLine } from './pricing'

export interface Swap {
  /** What the store is out of, and what the shopper picked in its place. */
  itemId: string
  forId: string
  answer?: 'approved' | 'refunded'
  answeredAt?: number
}

/** The one product the file has run out of (`40006610:4193`), and its closest match. */
const OUT = { itemId: 'rainbow-chard', forId: 'organic-rainbow-chard' }

/** Whether the shopper will have something to ask: only of a basket with more in it. */
export const swapFor = (
  storeId: string,
  lines: CartLine[],
  substitutions: boolean,
): Swap | undefined =>
  storeId === GREEN_BASKET &&
  substitutions &&
  lines.length > 1 &&
  lines.some((l) => l.itemId === OUT.itemId)
    ? { ...OUT }
    : undefined

/** The two products and what taking the new one adds, while there is a question to answer. */
export function questionOf(order: PlacedOrder) {
  if (!order.swap || order.swap.answer) return undefined
  const { itemId, forId } = order.swap
  const [out, instead] = [itemById(itemId)!, itemById(forId)!] as [MenuItem, MenuItem]
  const quantity = order.lines
    .filter((l) => l.itemId === itemId)
    .reduce((n, l) => n + l.quantity, 0)
  return { out, instead, more: (instead.price - out.price) * quantity }
}

/**
 * The order once it is answered. Only the price of the item moves, as the sheet's
 * "$0.50 more for this item" says: the tax, the tip and the fees stay as they were.
 */
export function answered(
  order: PlacedOrder,
  answer: NonNullable<Swap['answer']>,
  at: number,
): PlacedOrder {
  if (!order.swap || order.swap.answer) return order
  const { itemId, forId } = order.swap
  const lines = order.lines.flatMap((l) => {
    if (l.itemId !== itemId) return [l]
    if (answer === 'refunded') return []
    const line = { ...l, itemId: forId }
    return [{ ...line, id: lineId(line) }]
  })
  const sum = (all: CartLine[]) => all.reduce((n, l) => n + linePrice(l), 0)
  const change = sum(lines) - sum(order.lines)
  return {
    ...order,
    lines,
    totals: {
      ...order.totals,
      subtotal: order.totals.subtotal + change,
      total: order.totals.total + change,
    },
    swap: { ...order.swap, answer, answeredAt: at },
  }
}
