import { storeById } from '../data/stores'
import { GREEN_BASKET } from '../data/groceries'
import type { PlacedOrder } from './context'
import { arrivalWindow, clock, COURIER, deliveredAt, type Stage } from './tracking'

/**
 * What the file says at each stage: Order tracking (`40006474:2611`), On the way
 * (`40006625:6278`), Arriving (`40006625:6448`) and Delivered (`40006625:6618`), and for
 * groceries the one behind the Substitution sheet (`40006610:4193`). It draws none
 * for an order that is only scheduled.
 */
export function statusOf(order: PlacedOrder, stage: Stage): { title: string; note: string } {
  const store = storeById(order.storeId)!.name
  switch (stage) {
    case 'scheduled':
      return {
        title: 'Order scheduled',
        note: `${store} will start on it shortly before then.`,
      }
    case 'preparing':
      return order.storeId === GREEN_BASKET
        ? { title: 'Shopping your order', note: `${COURIER} is shopping at ${store}.` }
        : { title: 'Preparing your order', note: `${store} is preparing your order.` }
    case 'on-the-way':
      return {
        title: `${COURIER} is on the way`,
        note: `${COURIER} picked up your order and is heading to you.`,
      }
    case 'arriving':
      return {
        title: 'Almost there',
        note: `${COURIER} is around the corner. Have your hand-off code ready.`,
      }
    case 'delivered':
      return { title: 'Delivered', note: `${COURIER} left your order at your door.` }
  }
}

export function arrivalOf(order: PlacedOrder, stage: Stage): [lead: string, time: string] {
  if (stage === 'arriving') return ['Arriving in', '2 min']
  if (stage === 'delivered') return ['Delivered at', clock(deliveredAt(order))]
  return ['Arriving', arrivalWindow(order)]
}
