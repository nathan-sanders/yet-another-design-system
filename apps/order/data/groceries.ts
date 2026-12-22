import type { PlacedOrder } from '../state/context'
import { itemById, menuOf } from './menu'
import { wordsOf } from './search'
import type { Aisle, MenuItem } from './types'

export const GREEN_BASKET = 'green-basket'

/** In the file's order (`40006546:1652`). */
export const aisles: { id: Aisle; label: string }[] = [
  { id: 'produce', label: 'Produce' },
  { id: 'dairy', label: 'Dairy and eggs' },
  { id: 'bakery', label: 'Bakery' },
  { id: 'pantry', label: 'Pantry' },
  { id: 'frozen', label: 'Frozen' },
]

/** What one tile's worth of each section shows before "See all": the file's four. */
export const SHOWN = 4

const groceries = menuOf(GREEN_BASKET)

export const inAisle = (aisle: Aisle) => groceries.filter((i) => i.aisle === aisle)

const aisleLabel = (item: MenuItem) => aisles.find((a) => a.id === item.aisle)?.label ?? ''

/** Every word, by the start of one: in the product's name, or its aisle's. */
export function findGroceries(query: string): MenuItem[] {
  const words = wordsOf(query)
  return words.length === 0
    ? []
    : groceries.filter((i) =>
        words.every((w) => new RegExp(`\\b${w}`, 'i').test(`${i.name} ${aisleLabel(i)}`)),
      )
}

/** The file's row, which the rest of what was bought follows. */
const first = ['pineapple', 'sweet-corn', 'celery-hearts', 'mango-chunks']

/** Everything bought here before, once each. */
export function boughtBefore(orders: PlacedOrder[]): MenuItem[] {
  const bought = new Set(
    orders.filter((o) => o.storeId === GREEN_BASKET).flatMap((o) => o.lines.map((l) => l.itemId)),
  )
  const ids = [...first.filter((id) => bought.has(id)), ...bought]
  return [...new Set(ids)].map((id) => itemById(id)!)
}
