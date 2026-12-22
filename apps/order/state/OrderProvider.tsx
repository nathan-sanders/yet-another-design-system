import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { history } from '../data/history'
import { itemById } from '../data/menu'
import {
  OrderContext,
  type Alerts,
  type OrderState,
  type PlacedOrder,
  type Rating,
} from './context'
import {
  itemCount,
  lineId,
  storeOf,
  totalsOf,
  withExtraTip,
  withLine,
  type CartLine,
  type Tip,
} from './pricing'
import { creditLeft, type Report } from './refunds'

interface Saved {
  lines: CartLine[]
  utensils: boolean
  tip: Tip
  favorites: string[]
  searches: string[]
  orders: PlacedOrder[]
  ratings: Record<string, Rating>
  reports: Record<string, Report>
  alerts: Alerts
}

const KEY = 'yet-order'
const EMPTY: Saved = {
  lines: [],
  utensils: false,
  tip: { kind: 'percent', percent: 15 },
  favorites: [],
  // The file's three (`40006545:1198`), as its past orders are there from the start.
  searches: ['grain bowl', 'oat milk', 'tacos'],
  orders: [],
  ratings: {},
  reports: {},
  alerts: { orders: true, deals: false },
}

/** Survives a reload. A line whose item has left the menu is dropped. */
function load(): Saved {
  try {
    const saved = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } as Saved
    const known = (lines: CartLine[]) => lines.filter((l) => itemById(l.itemId))
    return {
      ...saved,
      lines: known(saved.lines),
      orders: saved.orders.map((o) => ({ ...o, lines: known(o.lines) })),
    }
  } catch {
    return EMPTY
  }
}

/** The cart and the orders placed from it: the one thing every screen shares. */
export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Not remembered, still in the cart.
    }
  }, [state])

  const value = useMemo<OrderState>(() => {
    const patch = (change: Partial<Saved>) => setState((s) => ({ ...s, ...change }))
    const store = storeOf(state.lines)
    const totals = totalsOf(
      state.lines,
      store.deliveryFee,
      state.tip,
      creditLeft(state.orders, state.reports),
    )
    return {
      ...state,
      count: itemCount(state.lines),
      store,
      totals,
      orders: [...state.orders, ...history]
        .sort((a, b) => b.placedAt - a.placedAt)
        .map((o) => ({
          ...o,
          totals: withExtraTip(o.totals, state.ratings[o.id]?.extraTip ?? 0),
        })),
      add: (line, index) => setState((s) => ({ ...s, lines: withLine(s.lines, line, index) })),
      reorder: (order) =>
        setState((s) => ({
          ...s,
          lines: order.lines.reduce((lines, line) => withLine(lines, line), s.lines),
        })),
      restore: (lines) => patch({ lines }),
      rate: (orderId, rating) =>
        setState((s) => ({ ...s, ratings: { ...s.ratings, [orderId]: rating } })),
      report: (orderId, report) =>
        setState((s) => ({ ...s, reports: { ...s.reports, [orderId]: report } })),
      takeBack: (line) =>
        setState((s) => ({
          ...s,
          lines: s.lines
            .map((l) =>
              l.id === lineId(line) ? { ...l, quantity: l.quantity - line.quantity } : l,
            )
            .filter((l) => l.quantity > 0),
        })),
      setQuantity: (id, quantity) =>
        setState((s) => ({
          ...s,
          lines:
            quantity > 0
              ? s.lines.map((l) => (l.id === id ? { ...l, quantity } : l))
              : s.lines.filter((l) => l.id !== id),
        })),
      setAlerts: (alerts) => patch({ alerts }),
      setUtensils: (utensils) => patch({ utensils }),
      setTip: (tip) => patch({ tip }),
      remember: (search) =>
        setState((s) => {
          const term = search.toLowerCase()
          return { ...s, searches: [term, ...s.searches.filter((x) => x !== term)].slice(0, 5) }
        }),
      forget: (search) =>
        setState((s) => ({ ...s, searches: s.searches.filter((x) => x !== search) })),
      toggleFavorite: (id) =>
        setState((s) => ({
          ...s,
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),
      place: (payment) => {
        const placedAt = Date.now()
        const order: PlacedOrder = {
          id: placedAt.toString(36),
          storeId: store.id,
          placedAt,
          lines: state.lines,
          totals,
          payment,
        }
        setState((s) => ({
          ...s,
          lines: [],
          utensils: false,
          tip: EMPTY.tip,
          orders: [order, ...s.orders],
        }))
        return order.id
      },
    }
  }, [state])

  return <OrderContext value={value}>{children}</OrderContext>
}
