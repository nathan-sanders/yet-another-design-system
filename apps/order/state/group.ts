import { itemById } from '../data/menu'
import type { Cents } from '../data/types'
import {
  countLabel,
  defaultChoices,
  itemCount,
  lineId,
  linePrice,
  startsOver,
  storeOf,
  type CartLine,
  type Totals,
} from './pricing'

/** By what each ordered, evenly, or the host for everyone. */
export type Split = 'items' | 'even' | 'host'

export interface Group {
  storeId: string
  startedAt: number
  closesAt: number
  split: Split
  /** Guests' lines the host changed, by guest. */
  edits: Record<string, CartLine[]>
  /** The total payments were asked for. Any other total has to be asked for again. */
  requested?: Cents
}

export type Status = 'invited' | 'choosing' | 'done'

export interface Person {
  id: string
  name: string
  /** "Priya", for a sentence. */
  short: string
  initials: string
  /** The host has none: they are looking at the screen. */
  status?: Status
  lines: CartLine[]
}

export const GROUP_LINK = 'yetorder.app/g/plates-7k2'
export const HOST = 'host'

/** Minutes until orders close (`40006614:4422`). */
export const CLOSES_IN = [15, 30, 45, 60]

/**
 * The file's two guests. Nobody is on the other end of the link, so they join,
 * choose and finish by themselves, as fast as a demo order is delivered.
 */
const guests = [
  {
    id: 'priya',
    name: 'Priya R.',
    short: 'Priya',
    initials: 'PR',
    item: 'harvest-grain-bowl',
    opens: 0,
    done: 12_000,
  },
  {
    id: 'devon',
    name: 'Devon K.',
    short: 'Devon',
    initials: 'DK',
    item: 'quinoa-citrus-bowl',
    opens: 12_000,
    done: 45_000,
  },
]

/** An hour after it closed, one that was never ordered is over. */
export const isOver = (group: Group, now: number) => now > group.closesAt + 60 * 60_000

/** When something about the group next changes by itself. */
export const nextChange = (group: Group, now: number): number | undefined =>
  [...guests.flatMap((g) => [group.startedAt + g.opens, group.startedAt + g.done]), group.closesAt]
    .sort((a, b) => a - b)
    .find((at) => at > now)

const orderOf = (itemId: string): CartLine[] => {
  const line = { itemId, choices: defaultChoices(itemById(itemId)!) }
  return [{ ...line, quantity: 1, id: lineId(line) }]
}

/** Everyone in it, the host first. */
export function peopleIn(group: Group, mine: CartLine[], now: number): Person[] {
  const elapsed = Math.max(0, now - group.startedAt)
  return [
    { id: HOST, name: 'You', short: 'You', initials: 'NS', lines: mine },
    ...guests.map(({ id, name, short, initials, item, opens, done }) => {
      const status: Status = elapsed >= done ? 'done' : elapsed >= opens ? 'choosing' : 'invited'
      const lines = status === 'done' ? (group.edits[id] ?? orderOf(item)) : []
      return { id, name, short, initials, status, lines }
    }),
  ]
}

/** The two carts an item can clear: another store's, and a group's at another store. */
export const clearsCart = (cart: { lines: CartLine[]; group: Group | null }, itemId: string) =>
  cart.group ? storeOf([{ itemId }]).id !== cart.group.storeId : startsOver(cart.lines, itemId)

const subtotalOf = (lines: CartLine[]) => lines.reduce((sum, l) => sum + linePrice(l), 0)

export interface Share {
  person: Person
  pays: Cents
}

/** What the fees, tax and tip come to, before any credit. */
export const extrasOf = (totals: Totals): Cents =>
  totals.total + (totals.credit ?? 0) - totals.subtotal

/**
 * What everybody with something in the cart pays (`40006614:5348`). Cents that
 * do not divide go to the first, the host, whose credit also comes off their own.
 */
export function sharesOf(people: Person[], totals: Totals, split: Split): Share[] {
  const eating = people.filter((p) => p.lines.length > 0)
  if (eating.length === 0) return []
  const credit = totals.credit ?? 0
  if (split === 'host')
    return people.map((person) => ({ person, pays: person.id === HOST ? totals.total : 0 }))
  const shared = split === 'even' ? totals.subtotal + extrasOf(totals) : extrasOf(totals)
  const each = Math.floor(shared / eating.length)
  const spare = shared - each * eating.length
  return eating.map((person, i) => ({
    person,
    pays:
      (split === 'items' ? subtotalOf(person.lines) : 0) +
      each +
      (i === 0 ? spare : 0) -
      (person.id === HOST ? credit : 0),
  }))
}

/** The host's part of a bill, which is as much as their credit can cover. */
export const hostPays = (people: Person[], totals: Totals, split: Split): Cents =>
  sharesOf(people, totals, split).find((s) => s.person.id === HOST)?.pays ?? 0

/** Whether anybody but the host has something to pay for. */
export const canSplit = (people: Person[]) =>
  people.some((p) => p.id !== HOST && p.lines.length > 0)

export const subtotalFor = (person: Person) => subtotalOf(person.lines)

/** "2 items", or where they are with it. */
export function progressOf(person: Person): string {
  if (person.status === 'invited') return 'Hasn’t opened the link yet'
  return person.lines.length > 0 ? countLabel(itemCount(person.lines)) : 'No items yet'
}

/** "Priya is done. Devon is still choosing." */
export function groupNews(people: Person[]): string {
  const others = people.filter((p) => p.status)
  if (others.every((p) => p.status === 'done')) return 'Everyone is done.'
  const [done, waiting] = [
    others.filter((p) => p.status === 'done'),
    others.filter((p) => p.status !== 'done'),
  ]
  return [
    ...done.map((p) => `${p.short} is done.`),
    ...waiting.map((p) =>
      p.status === 'invited'
        ? `${p.short} hasn’t opened the link yet.`
        : `${p.short} is ${done.length > 0 ? 'still ' : ''}choosing.`,
    ),
  ].join(' ')
}

/** "Priya and Devon". */
export const listNames = (names: string[]) =>
  new Intl.ListFormat('en-US', { type: 'conjunction' }).format(names)
