import { createContext, use } from 'react'

import type { Cents } from '../data/types'
import type { CartLine, Tip, Totals } from './pricing'

export interface PlacedOrder {
  id: string
  storeId: string
  placedAt: number
  lines: CartLine[]
  totals: Totals
  payment: string
}

export interface OrderState {
  lines: CartLine[]
  count: number
  /** On to the end of the cart, or back at `index` for an undone removal. */
  add: (line: Omit<CartLine, 'id'>, index?: number) => void
  /** Undoes one `add`, and leaves whatever was added since. */
  takeBack: (line: Omit<CartLine, 'id'>) => void
  setQuantity: (lineId: string, quantity: number) => void
  utensils: boolean
  setUtensils: (on: boolean) => void
  tip: Tip
  setTip: (tip: Tip) => void
  totals: (storeFee: Cents) => Totals
  favorites: string[]
  toggleFavorite: (storeId: string) => void
  orders: PlacedOrder[]
  /** Empties the cart into an order and returns its id. */
  place: (storeId: string, storeFee: Cents, payment: string) => string
}

export const OrderContext = createContext<OrderState | null>(null)

export function useOrder(): OrderState {
  const state = use(OrderContext)
  if (!state) throw new Error('useOrder needs an OrderProvider above it')
  return state
}
