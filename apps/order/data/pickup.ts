import { everyStore } from './stores'
import type { Store } from './types'

export type PickupStore = Store & { pickup: NonNullable<Store['pickup']> }

/** Nearest on foot first, as the frame lists them (`40006548:2587`). */
export const pickupStores = everyStore
  .filter((s): s is PickupStore => s.pickup !== undefined)
  .toSorted((a, b) => a.pickup.walk - b.pickup.walk)

const servedBy = (s: Store) => [...s.tags, ...(s.alsoServes ?? [])]

export const cuisines = [...new Set(pickupStores.flatMap(servedBy))].toSorted()

/** "Under 10 min walk" takes a 10, as "Over 4.5" takes a 4.5. */
export const SHORT_WALK = 10

export interface PickupFilters {
  cuisine: string
  shortWalk: boolean
  deals: boolean
}

export const filterPickup = (f: PickupFilters): PickupStore[] =>
  pickupStores.filter(
    (s) =>
      (!f.cuisine || servedBy(s).includes(f.cuisine)) &&
      (!f.shortWalk || s.pickup.walk <= SHORT_WALK) &&
      (!f.deals || s.offer !== undefined),
  )
