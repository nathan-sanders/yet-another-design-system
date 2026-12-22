import { itemById, shortName } from '../data/menu'
import type { Cents } from '../data/types'
import type { PlacedOrder } from './context'
import { linePrice } from './pricing'

export type Reason = 'missing' | 'wrong' | 'late' | 'quality'

/** What somebody told us about an order, and where the money went once they chose. */
export interface Report {
  reason: Reason
  /** Line ids. None for a late order, which is about all of it. */
  lines: string[]
  note: string
  refund?: { to: 'payment' | 'credit'; amount: Cents; at?: number }
}

/** In the file's order (`40006624:6420`). */
export const reasons: {
  id: Reason
  label: string
  /** Under each item on the refund. */
  detail: string
  /** "We'll refund …", for one item and for more. */
  what: [one: string, more: string]
}[] = [
  {
    id: 'missing',
    label: 'Missing items',
    detail: 'Missing from your order',
    what: ['the missing item', 'the missing items'],
  },
  {
    id: 'wrong',
    label: 'Wrong items',
    detail: 'Not what you ordered',
    what: ['the wrong item', 'the wrong items'],
  },
  {
    id: 'late',
    label: 'Arrived late',
    detail: 'Your order arrived late',
    what: ['your fees', 'your fees'],
  },
  {
    id: 'quality',
    label: 'Poor quality',
    detail: 'Not up to standard',
    what: ['the item', 'the items'],
  },
]

export interface RefundRow {
  id: string
  name: string
  amount: Cents
}

/** The items at what they cost, or for a late order what it cost to bring it. */
export function refundRows(order: PlacedOrder, report: Report): RefundRow[] {
  if (report.reason === 'late') {
    const { deliveryFee, serviceFee } = order.totals
    return [
      {
        id: 'fees',
        name: deliveryFee > 0 ? 'Delivery and service fees' : 'Service fee',
        amount: deliveryFee + serviceFee,
      },
    ]
  }
  return order.lines
    .filter((l) => report.lines.includes(l.id))
    .map((l) => ({
      id: l.id,
      name: `${l.quantity > 1 ? `${l.quantity}× ` : ''}${itemById(l.itemId)!.name}`,
      amount: linePrice(l),
    }))
}

/** "Sorry about the fries". */
export function apology(order: PlacedOrder, report: Report): string {
  if (report.reason === 'late') return 'Sorry about the wait'
  const [first, ...rest] = order.lines.filter((l) => report.lines.includes(l.id))
  return first && rest.length === 0
    ? `Sorry about the ${shortName(first.itemId)}`
    : 'Sorry about your order'
}

/** Refunds taken as credit, less what later orders have spent. */
export const creditLeft = (orders: PlacedOrder[], reports: Record<string, Report>): Cents =>
  Object.values(reports).reduce(
    (sum, { refund }) => sum + (refund?.to === 'credit' ? refund.amount : 0),
    0,
  ) - orders.reduce((sum, o) => sum + (o.totals.credit ?? 0), 0)
