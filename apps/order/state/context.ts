import { createContext, use } from 'react'

import type { Address } from '../data/addresses'
import type { Cents, Store } from '../data/types'
import type { Group, Person, Split } from './group'
import type { Pass, PlanId } from './pass'
import type { CartLine, Tip, Totals } from './pricing'
import type { Report } from './refunds'
import type { Swap } from './swap'
import type { Stage } from './tracking'

export interface PlacedOrder {
  id: string
  storeId: string
  placedAt: number
  lines: CartLine[]
  totals: Totals
  payment: string
  /** Who it was split with, on a group order. */
  group?: { split: Split; shares: { name: string; pays: Cents }[] }
  /** Where it went, as it was then. */
  address?: Address
  /** When the half hour it was scheduled for starts. */
  scheduledFor?: number
  /** Something was out of stock, and the shopper asked about it. */
  swap?: Swap
  /** Minutes behind. */
  late?: number
  /** Stands still at this stage, for a link that shows it. */
  held?: Stage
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
  /** Yours. In a group order the others' are theirs, in `people`. */
  lines: CartLine[]
  /** Everything in the cart, whoever added it. */
  allLines: CartLine[]
  count: number
  group: Group | null
  /** Everyone in the group order, you first. Nobody without one. */
  people: Person[]
  /** From the store the cart is at. */
  startGroup: (split: Split, minutes: number) => void
  /** Sends the others away with their items. Yours stay. */
  endGroup: () => void
  setSplit: (split: Split) => void
  /** Asks the others for their part of the total as it is now. */
  requestPayments: () => void
  /** Changes what somebody else has in it. */
  setGuestLines: (personId: string, lines: CartLine[]) => void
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
  /** Puts a cart back as it was, and the group with it, for an undo. */
  restore: (lines: CartLine[], group: Group | null) => void
  setQuantity: (lineId: string, quantity: number) => void
  utensils: boolean
  setUtensils: (on: boolean) => void
  /** Whether a grocery shopper may swap what is out of stock. */
  substitutions: boolean
  setSubstitutions: (on: boolean) => void
  /** The start of the half hour to deliver in, for as long as it can be made. */
  scheduledFor: number | null
  setScheduledFor: (slot: number | null) => void
  /** Whether Protein Plates is closed, and which items are sold out: until a reload. */
  closed: boolean
  close: () => void
  soldOut: string[]
  sellOut: (itemId: string) => void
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
  answerSwap: (orderId: string, answer: NonNullable<Swap['answer']>) => void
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
  /** Your mobile number. */
  phone: string
  setPhone: (phone: string) => void
  /** What you don't eat, as onboarding lists it. */
  diets: string[]
  setDiets: (diets: string[]) => void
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
