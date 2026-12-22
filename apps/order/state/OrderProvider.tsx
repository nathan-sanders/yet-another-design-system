import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { itemById } from '../data/menu'
import { OrderContext, type OrderState, type PlacedOrder } from './context'
import { itemCount, lineId, totalsOf, type CartLine, type Tip } from './pricing'

interface Saved {
  lines: CartLine[]
  utensils: boolean
  tip: Tip
  favorites: string[]
  orders: PlacedOrder[]
}

const KEY = 'yet-order'
const EMPTY: Saved = {
  lines: [],
  utensils: false,
  tip: { kind: 'percent', percent: 15 },
  favorites: [],
  orders: [],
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
    return {
      ...state,
      count: itemCount(state.lines),
      add: (line, index) =>
        setState((s) => {
          const id = lineId(line)
          const existing = s.lines.some((l) => l.id === id)
          return {
            ...s,
            lines: existing
              ? s.lines.map((l) =>
                  l.id === id ? { ...l, quantity: l.quantity + line.quantity } : l,
                )
              : s.lines.toSpliced(index ?? s.lines.length, 0, { ...line, id }),
          }
        }),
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
      setUtensils: (utensils) => patch({ utensils }),
      setTip: (tip) => patch({ tip }),
      totals: (storeFee) => totalsOf(state.lines, storeFee, state.tip),
      toggleFavorite: (id) =>
        setState((s) => ({
          ...s,
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),
      place: (storeId, storeFee, payment) => {
        const placedAt = Date.now()
        const order: PlacedOrder = {
          id: placedAt.toString(36),
          storeId,
          placedAt,
          lines: state.lines,
          totals: totalsOf(state.lines, storeFee, state.tip),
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
