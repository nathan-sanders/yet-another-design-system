import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { savedAddresses, type Address } from '../data/addresses'
import { history } from '../data/history'
import { itemById } from '../data/menu'
import { canStillMake } from '../data/schedule'
import { PHONE } from '../data/phone'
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
import {
  canSplit,
  clearsCart,
  hostPays,
  isOver,
  nextChange,
  peopleIn,
  sharesOf,
  type Group,
} from './group'
import { creditLeft, type Report } from './refunds'
import { answered, swapFor } from './swap'
import { isActive, longtimeMember, renewsAt, type Pass } from './pass'

interface Saved {
  lines: CartLine[]
  group: Group | null
  utensils: boolean
  substitutions: boolean
  scheduledFor: number | null
  tip: Tip
  pickup: boolean
  pass: Pass | null
  favorites: string[]
  searches: string[]
  orders: PlacedOrder[]
  ratings: Record<string, Rating>
  reports: Record<string, Report>
  read: string[]
  phone: string
  diets: string[]
  alerts: Alerts
  addresses: Address[]
  deliverToId: string
}

const KEY = 'yet-order'
const EMPTY: Saved = {
  lines: [],
  group: null,
  utensils: false,
  substitutions: true,
  scheduledFor: null,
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
  phone: PHONE,
  diets: [],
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
      group: saved.group && !isOver(saved.group, Date.now()) ? saved.group : null,
      orders: saved.orders.map((o) => ({ ...o, lines: known(o.lines) })),
    }
  } catch {
    return EMPTY
  }
}

/** On to the cart. What it clears takes the group with it. */
const adding = (s: Saved, line: Omit<CartLine, 'id'>, index?: number): Saved =>
  clearsCart(s, line.itemId)
    ? { ...s, lines: withLine([], line), group: null }
    : { ...s, lines: withLine(s.lines, line, index) }

/** The cart and the orders placed from it: the one thing every screen shares. */
export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(load)
  // Two links show these. Not saved, so a reload opens the store again.
  const [closed, setClosed] = useState(false)
  const [soldOut, setSoldOut] = useState<string[]>([])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Not remembered, still in the cart.
    }
  }, [state])

  // The others in a group order do things by themselves, at times known from its start.
  const { group } = state
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const next = group && nextChange(group, Math.max(now, group.startedAt))
    if (!next) return
    const id = setTimeout(() => setNow(Date.now()), Math.max(0, next - Date.now()) + 20)
    return () => clearTimeout(id)
  }, [group, now])

  const value = useMemo<OrderState>(() => {
    const patch = (change: Partial<Saved>) => setState((s) => ({ ...s, ...change }))
    const people = group ? peopleIn(group, state.lines, now) : []
    const allLines = group ? people.flatMap((p) => p.lines) : state.lines
    const store = storeOf(allLines)
    const pass = isActive(state.pass, Date.now()) ? state.pass : null
    const billFor = (credit: number) =>
      totalsOf(
        allLines,
        collects(state, store) ? 0 : store.deliveryFee,
        state.tip,
        credit,
        pass !== null,
      )
    const credit = creditLeft(state.orders, state.reports)
    // Credit is the host's own, so it goes as far as their part of the bill.
    const totals = billFor(
      group ? Math.min(credit, hostPays(people, billFor(0), group.split)) : credit,
    )
    // Removing the one in use falls back to the first, and the last cannot be removed.
    const deliverTo =
      state.addresses.find((a) => a.id === state.deliverToId) ??
      state.addresses[0] ??
      savedAddresses[0]
    const scheduledFor =
      state.scheduledFor && canStillMake(state.scheduledFor, Date.now()) ? state.scheduledFor : null
    return {
      ...state,
      scheduledFor,
      setScheduledFor: (slot) => patch({ scheduledFor: slot }),
      closed,
      close: () => setClosed(true),
      soldOut,
      sellOut: (id) => setSoldOut((now) => (now.includes(id) ? now : [...now, id])),
      answerSwap: (orderId, answer) => {
        const at = Date.now()
        setState((s) => ({
          ...s,
          orders: s.orders.map((o) => (o.id === orderId ? answered(o, answer, at) : o)),
        }))
      },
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
      allLines,
      people,
      startGroup: (split, minutes) => {
        const startedAt = Date.now()
        const closesAt = startedAt + minutes * 60_000
        setNow(startedAt)
        patch({ group: { storeId: store.id, startedAt, closesAt, split, edits: {} } })
      },
      endGroup: () => patch({ group: null }),
      setSplit: (split) =>
        setState((s) => ({ ...s, group: s.group && { ...s.group, split, requested: undefined } })),
      requestPayments: () =>
        setState((s) => ({ ...s, group: s.group && { ...s.group, requested: totals.total } })),
      setGuestLines: (id, lines) =>
        setState((s) => ({
          ...s,
          group: s.group && { ...s.group, edits: { ...s.group.edits, [id]: lines } },
        })),
      count: itemCount(allLines),
      store,
      totals,
      orders: [...state.orders, ...history]
        .sort((a, b) => b.placedAt - a.placedAt)
        .map((o) => ({
          ...o,
          totals: withExtraTip(o.totals, state.ratings[o.id]?.extraTip ?? 0),
        })),
      add: (line, index) => setState((s) => adding(s, line, index)),
      reorder: (order) =>
        setState((s) => order.lines.reduce((cart, line) => adding(cart, line), s)),
      restore: (lines, before) => patch({ lines, group: before }),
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
      setPhone: (phone) => patch({ phone }),
      setDiets: (diets) => patch({ diets }),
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
        // Two people's same dish is one row of the bill.
        const lines = allLines.reduce<CartLine[]>((all, line) => withLine(all, line), [])
        const order: PlacedOrder = {
          id: placedAt.toString(36),
          storeId: store.id,
          placedAt,
          lines,
          swap: swapFor(store.id, lines, state.substitutions),
          ...(scheduledFor ? { scheduledFor } : {}),
          totals,
          payment,
          address: deliverTo,
          ...(group && canSplit(people)
            ? {
                group: {
                  split: group.split,
                  shares: sharesOf(people, totals, group.split).map(({ person, pays }) => ({
                    name: person.name,
                    pays,
                  })),
                },
              }
            : {}),
        }
        setState((s) => ({
          ...s,
          lines: [],
          group: null,
          utensils: false,
          tip: EMPTY.tip,
          scheduledFor: null,
          orders: [order, ...s.orders],
        }))
        return order.id
      },
    }
  }, [state, group, now, closed, soldOut])

  return <OrderContext value={value}>{children}</OrderContext>
}
