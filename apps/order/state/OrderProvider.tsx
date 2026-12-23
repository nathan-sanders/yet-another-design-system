import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { savedAddresses, type Address } from '../data/addresses'
import { history } from '../data/history'
import { itemById } from '../data/menu'
import {
  collects,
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
import { isActive, longtimeMember, renewsAt, type Pass } from './pass'

interface Saved {
  lines: CartLine[]
  utensils: boolean
  substitutions: boolean
  tip: Tip
  pickup: boolean
  pass: Pass | null
  favorites: string[]
  searches: string[]
  orders: PlacedOrder[]
  ratings: Record<string, Rating>
  reports: Record<string, Report>
  read: string[]
  alerts: Alerts
  addresses: Address[]
  deliverToId: string
}

const KEY = 'yet-order'
const EMPTY: Saved = {
  lines: [],
  utensils: false,
  substitutions: true,
  tip: { kind: 'percent', percent: 15 },
  pickup: false,
  pass: null,
  favorites: [],
  // The file's three (`40006545:1198`), as its past orders are there from the start.
  searches: ['grain bowl', 'oat milk', 'tacos'],
  orders: [],
  ratings: {},
  reports: {},
  read: [],
  alerts: { orders: true, deals: false },
  addresses: savedAddresses,
  deliverToId: savedAddresses[0].id,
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
    const pass = isActive(state.pass, Date.now()) ? state.pass : null
    const totals = totalsOf(
      state.lines,
      collects(state, store) ? 0 : store.deliveryFee,
      state.tip,
      creditLeft(state.orders, state.reports),
      pass !== null,
    )
    // Removing the one in use falls back to the first, and the last cannot be removed.
    const deliverTo =
      state.addresses.find((a) => a.id === state.deliverToId) ??
      state.addresses[0] ??
      savedAddresses[0]
    return {
      ...state,
      pass,
      join: (plan) => patch({ pass: { plan, since: Date.now(), trial: true } }),
      // Changes nothing for who already is one: Account calls it from an effect.
      joinLongAgo: () =>
        setState((s) =>
          s.pass?.longtime && s.pass.endsAt === undefined
            ? s
            : { ...s, pass: longtimeMember(Date.now()) },
        ),
      cancelPass: () =>
        setState((s) => ({
          ...s,
          pass: s.pass && { ...s.pass, endsAt: renewsAt(s.pass, Date.now()) },
        })),
      keepPass: () => setState((s) => ({ ...s, pass: s.pass && { ...s.pass, endsAt: undefined } })),
      deliverTo,
      setDeliverTo: (deliverToId) => patch({ deliverToId }),
      saveAddress: (address, index) =>
        setState((s) => ({
          ...s,
          addresses: s.addresses.some((a) => a.id === address.id)
            ? s.addresses.map((a) => (a.id === address.id ? address : a))
            : s.addresses.toSpliced(index ?? s.addresses.length, 0, address),
        })),
      removeAddress: (id) =>
        setState((s) => ({ ...s, addresses: s.addresses.filter((a) => a.id !== id) })),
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
      markRead: (ids) => setState((s) => ({ ...s, read: [...new Set([...s.read, ...ids])] })),
      setAlerts: (alerts) => patch({ alerts }),
      setUtensils: (utensils) => patch({ utensils }),
      setSubstitutions: (substitutions) => patch({ substitutions }),
      setTip: (tip) => patch({ tip }),
      setPickup: (pickup) => patch({ pickup }),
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
          address: deliverTo,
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
