import type { Store } from './types'

export type Sort = 'recommended' | 'fastest' | 'rated' | 'closest'
export type Price = 'any' | Store['price']

/** Everything Filter and sort holds (`40006603:2838`), plus Price's own. */
export interface Filters {
  sort: Sort
  /** At least this; 0 is any. */
  rating: number
  /** At most this; 0 is any. */
  minutes: number
  deals: boolean
  freeDelivery: boolean
  price: Price
}

export const noFilters: Filters = {
  sort: 'recommended',
  rating: 0,
  minutes: 0,
  deals: false,
  freeDelivery: false,
  price: 'any',
}

export const sorts: { value: Sort; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'fastest', label: 'Fastest delivery' },
  { value: 'rated', label: 'Highest rated' },
  { value: 'closest', label: 'Closest' },
]
export const ratings = [0, 4, 4.5, 4.8]
export const times = [0, 15, 30, 45]
export const prices: { value: Price; label: string; chip: string }[] = [
  { value: 'any', label: 'Any price', chip: 'Price' },
  { value: 'low', label: 'Mostly under $10', chip: 'Under $10' },
  { value: 'mid', label: 'Mostly $10 to $15', chip: '$10 to $15' },
]

const order: Record<Sort, (a: Store, b: Store) => number> = {
  recommended: () => 0,
  fastest: (a, b) => a.minutes - b.minutes,
  rated: (a, b) => b.rating - a.rating,
  closest: (a, b) => a.miles - b.miles,
}

export const applyFilters = (stores: Store[], f: Filters): Store[] =>
  stores
    .filter(
      (s) =>
        s.rating >= f.rating &&
        (f.minutes === 0 || s.minutes <= f.minutes) &&
        (!f.deals || s.offer !== undefined) &&
        (!f.freeDelivery || s.deliveryFee === 0) &&
        (f.price === 'any' || s.price === f.price),
    )
    .toSorted(order[f.sort])

const KEYS = ['sort', 'rating', 'minutes', 'deals', 'free', 'price']

/** From the address, where anything can be typed: what is not a choice is ignored. */
export function readFilters(params: URLSearchParams): Filters {
  const one = <T>(choices: T[], key: string): T | undefined =>
    choices.find((c) => String(c) === params.get(key))
  return {
    sort:
      one(
        sorts.map((s) => s.value),
        'sort',
      ) ?? 'recommended',
    rating: one(ratings, 'rating') ?? 0,
    minutes: one(times, 'minutes') ?? 0,
    deals: params.has('deals'),
    freeDelivery: params.has('free'),
    price:
      one(
        prices.map((p) => p.value),
        'price',
      ) ?? 'any',
  }
}

/** Into the address, leaving out what is not set and whatever else is there alone. */
export function writeFilters(params: URLSearchParams, f: Filters): URLSearchParams {
  const next = new URLSearchParams(params)
  for (const key of KEYS) next.delete(key)
  if (f.sort !== 'recommended') next.set('sort', f.sort)
  if (f.rating) next.set('rating', String(f.rating))
  if (f.minutes) next.set('minutes', String(f.minutes))
  if (f.deals) next.set('deals', '1')
  if (f.freeDelivery) next.set('free', '1')
  if (f.price !== 'any') next.set('price', f.price)
  return next
}

export const isFiltered = (f: Filters) => writeFilters(new URLSearchParams(), f).size > 0

export const resultsLabel = (n: number) => `${n} ${n === 1 ? 'result' : 'results'}`
