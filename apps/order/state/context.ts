import { createContext, use } from 'react'

import type { Address } from '../data/addresses'
import type { Cents, Store } from '../data/types'
import type { Pass, PlanId } from './pass'
import type { CartLine, Tip, Totals } from './pricing'
import type { Report } from './refunds'

export interface PlacedOrder {
  id: string
  storeId: string
  placedAt: number
  lines: CartLine[]
  totals: Totals
  payment: string
  /** Where it went, as it was then. */
  address?: Address
}

export type Thumb = 'up' | 'down'

export interface Rating {
  store: Thumb
  tags: string[]
  /** By item id. Rating them is optional, and so is the courier. */
  items: Record<string, Thumb>
  courier?: Thumb
  note: string
  /** Everything added to the tip after the order arrived. */
  extraTip: Cents
}

/** Account's two notification switches. */
export interface Alerts {
  orders: boolean
  deals: boolean
}

export interface OrderState {
  lines: CartLine[]
  count: number
  /** Whose items they are. */
  store: Store
  /**
   * On to the end of the cart, or back at `index` for an undone removal. An
   * item from another store starts the cart over.
   */
  add: (line: Omit<CartLine, 'id'>, index?: number) => void
  /** Undoes one `add`, and leaves whatever was added since. */
  takeBack: (line: Omit<CartLine, 'id'>) => void
  /** Everything in a past order, on to the cart by the same rule. */
  reorder: (order: PlacedOrder) => void
  /** Puts a cart back as it was, for an undo. */
  restore: (lines: CartLine[]) => void
  setQuantity: (lineId: string, quantity: number) => void
  utensils: boolean
  setUtensils: (on: boolean) => void
  /** Whether a grocery shopper may swap what is out of stock. */
  substitutions: boolean
  setSubstitutions: (on: boolean) => void
  tip: Tip
  setTip: (tip: Tip) => void
  totals: Totals
  /** Yet Pass, while there is one. A canceled one counts until it ends. */
  pass: Pass | null
  /** On the free trial. */
  join: (plan: PlanId) => void
  /** The file's member, who has had it for months. */
  joinLongAgo: () => void
  cancelPass: () => void
  /** Takes a cancellation back. */
  keepPass: () => void
  /** Collected rather than delivered. Only at a store that does it: ask `collects`. */
  pickup: boolean
  setPickup: (on: boolean) => void
  favorites: string[]
  toggleFavorite: (storeId: string) => void
  /** Recent searches, newest first. */
  searches: string[]
  remember: (search: string) => void
  forget: (search: string) => void
  /** Placed here and in the past, newest first, with any later tip in the bill. */
  orders: PlacedOrder[]
  /** Empties the cart into an order and returns its id. */
  place: (payment: string) => string
  /** By order id. */
  ratings: Record<string, Rating>
  rate: (orderId: string, rating: Rating) => void
  /** What went wrong with an order, by its id. */
  reports: Record<string, Report>
  report: (orderId: string, report: Report) => void
  addresses: Address[]
  /** The one an order goes to. */
  deliverTo: Address
  setDeliverTo: (id: string) => void
  /** Changes the one with its id, or adds it: last, or at `index` for an undone removal. */
  saveAddress: (address: Address, index?: number) => void
  removeAddress: (id: string) => void
  /** Ids of the notifications opened, or marked read. */
  read: string[]
  markRead: (ids: string[]) => void
  alerts: Alerts
  setAlerts: (alerts: Alerts) => void
}

/** Whether an order from this store would be collected. */
export const collects = (order: { pickup: boolean }, store: Store): boolean =>
  order.pickup && store.pickup !== undefined

export const OrderContext = createContext<OrderState | null>(null)

export function useOrder(): OrderState {
  const state = use(OrderContext)
  if (!state) throw new Error('useOrder needs an OrderProvider above it')
  return state
}
