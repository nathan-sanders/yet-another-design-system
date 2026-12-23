import {
  Bike,
  CalendarClock,
  ChefHat,
  CircleCheck,
  Receipt,
  ShoppingBasket,
  Tag,
  type LucideIcon,
} from 'lucide-react'

import { GREEN_BASKET } from '../data/groceries'
import { ago, history } from '../data/history'
import { storeById } from '../data/stores'
import type { PlacedOrder, Rating } from './context'
import { money } from './pricing'
import type { Reason, Report } from './refunds'
import { questionOf } from './swap'
import {
  arrivalWindow,
  COURIER,
  deliveredAt,
  pickedUpAt,
  runsFrom,
  STAGE_MS,
  stageAt,
  startOf,
} from './tracking'

export interface Notification {
  id: string
  kind: 'orders' | 'offers'
  icon: LucideIcon
  title: string
  body: string
  /** The time it shows. */
  at: number
  /** The screen it is about. The file's own refund belongs to no order here. */
  to?: string
}

/** Newest first is by when it happened, which for a live order is the demo's quicker clock. */
type Happened = Notification & { happened: number }

const why: Record<Reason, [one: string, more: string]> = {
  missing: ['a missing item', 'missing items'],
  wrong: ['a wrong item', 'wrong items'],
  late: ['a late order', 'a late order'],
  quality: ['a poor quality item', 'poor quality items'],
}

const deliveredNote = (order: PlacedOrder, rated: boolean): Notification => ({
  id: `${order.id}-delivered`,
  kind: 'orders',
  icon: CircleCheck,
  title: 'Order delivered',
  body: `Your ${storeById(order.storeId)!.name} order arrived.${rated ? '' : ' How was it?'}`,
  at: deliveredAt(order),
  to: `/orders/${order.id}/${rated ? 'receipt' : 'rate'}`,
})

/** One for each step a live order has reached. The file draws none for "Almost there". */
function orderNotes(order: PlacedOrder, rated: boolean, now: number): Happened[] {
  const store = storeById(order.storeId)!.name
  const to = `/orders/${order.id}`
  const grocery = order.storeId === GREEN_BASKET
  const question = questionOf(order)
  const [start, runs] = [startOf(order), runsFrom(order)]
  const steps: [happened: number, Notification][] = [
    [
      start,
      {
        id: `${order.id}-preparing`,
        kind: 'orders',
        icon: ChefHat,
        title: grocery ? `${COURIER} is shopping at ${store}` : `${store} is preparing your order`,
        body: `Arriving ${arrivalWindow(order, now)}.`,
        at: start,
        to,
      },
    ],
    [
      runs + STAGE_MS,
      {
        id: `${order.id}-on-the-way`,
        kind: 'orders',
        icon: Bike,
        title: 'Your order is on the way',
        body: `${COURIER} picked up your order from ${store}.`,
        at: pickedUpAt(order),
        to,
      },
    ],
    [runs + 3 * STAGE_MS, deliveredNote(order, rated)],
  ]
  if (order.scheduledFor !== undefined)
    steps.push([
      order.placedAt,
      {
        id: `${order.id}-scheduled`,
        kind: 'orders',
        icon: CalendarClock,
        title: 'Order scheduled',
        body: `${store} will bring it ${arrivalWindow(order, now)}.`,
        at: order.placedAt,
        to,
      },
    ])
  if (question)
    steps.push([
      // Just after the one that says he started.
      start + 1,
      {
        id: `${order.id}-swap`,
        kind: 'orders',
        icon: ShoppingBasket,
        title: `${question.out.name} is out of stock`,
        body: `${COURIER} picked ${question.instead.name}. Is that OK?`,
        at: start,
        to: `${to}?sheet=substitution`,
      },
    ])
  return steps.map(([happened, note]) => ({ ...note, happened })).filter((n) => n.happened <= now)
}

function refundNote(order: PlacedOrder, { reason, lines, refund }: Report): Happened[] {
  if (!refund?.at) return []
  const amount = money(refund.amount)
  const what = why[reason][lines.length > 1 ? 1 : 0]
  return [
    {
      id: `${order.id}-refund`,
      kind: 'orders',
      icon: Receipt,
      title: refund.to === 'credit' ? 'Credit added' : 'Refund issued',
      body:
        refund.to === 'credit'
          ? `${amount} of Yet Order credit for ${what}.`
          : `${amount} back to ${order.payment} for ${what}.`,
      at: refund.at,
      happened: refund.at,
      to: `/orders/${order.id}/refunded`,
    },
  ]
}

const startOfDay = (ms: number) => new Date(ms).setHours(0, 0, 0, 0)

/** The file's four that no order placed here made (`40006548:2090`). All read. */
function drawn(ratings: Record<string, Rating>, now: number): Happened[] {
  const wraps = history.find((o) => o.storeId === 'wrap-and-roll')!
  const notes: Notification[] = [
    {
      id: 'wraps-offer',
      kind: 'offers',
      icon: Tag,
      title: '20% off at Wrap & Roll',
      body: 'Up to $5 off through Sunday.',
      // Its 2:14 PM, or midnight for somebody up before then.
      at: ago(0, 14, 14) <= now ? ago(0, 14, 14) : startOfDay(now),
      to: '/store/wrap-and-roll',
    },
    deliveredNote(wraps, ratings[wraps.id] !== undefined),
    {
      id: 'chard-refund',
      kind: 'orders',
      icon: Receipt,
      title: 'Refund issued',
      body: '$4.25 back to Apple Pay for a missing item.',
      at: ago(5, 12, 0),
    },
    {
      id: 'chard-in-stock',
      kind: 'offers',
      icon: ShoppingBasket,
      title: 'Back in stock',
      body: 'Rainbow Chard at Green Basket Market.',
      at: ago(5, 9, 0),
      to: '/store/green-basket',
    },
  ]
  return notes.map((n) => ({ ...n, happened: n.at }))
}

const isPast = (order: PlacedOrder) => history.some((o) => o.id === order.id)

export const isLive = (order: PlacedOrder, now: number) => stageAt(order, now) !== 'delivered'

/** Every notification, newest first, and which of them start out unread: this visitor's own. */
export function notificationsFor(
  {
    orders,
    ratings,
    reports,
  }: {
    orders: PlacedOrder[]
    ratings: Record<string, Rating>
    reports: Record<string, Report>
  },
  now: number,
): (Notification & { fresh: boolean })[] {
  const own = orders.flatMap((o) => [
    ...(isPast(o) ? [] : orderNotes(o, ratings[o.id] !== undefined, now)),
    ...(reports[o.id] ? refundNote(o, reports[o.id]!) : []),
  ])
  return [
    ...own.map((n) => ({ ...n, fresh: true })),
    ...drawn(ratings, now).map((n) => ({ ...n, fresh: false })),
  ]
    .toSorted((a, b) => b.happened - a.happened)
    .map(({ happened: _, ...n }) => n)
}

export const isToday = (at: number, now: number) => startOfDay(at) >= startOfDay(now)

const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })

/** "Thu", or "Nov 12" once a weekday would be ambiguous. */
export const earlierLabel = (at: number, now: number) =>
  startOfDay(now) - startOfDay(at) < 6.5 * 86_400_000 ? weekday.format(at) : date.format(at)
