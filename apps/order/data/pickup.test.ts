import { expect, it } from 'vitest'

import { cuisines, filterPickup, pickupStores } from './pickup'

const all = { cuisine: '', shortWalk: false, deals: false }
const names = (f: Partial<typeof all>) => filterPickup({ ...all, ...f }).map((s) => s.name)

it("starts with the file's three, and has a pin for each of its six", () => {
  expect(names({}).slice(0, 3)).toEqual(['Corner Table Cafe', 'Wrap & Roll', 'Protein Plates'])
  expect(new Set(pickupStores.map((s) => s.pickup.at.join())).size).toBe(6)
})

it('filters by each, and never offers a cuisine nobody serves', () => {
  expect(names({ shortWalk: true })).toEqual(['Corner Table Cafe', 'Wrap & Roll'])
  expect(names({ deals: true })).toEqual(['Protein Plates', 'Fresh Fork Salads'])
  expect(names({ cuisine: 'Coffee', deals: true })).toEqual([])
  for (const cuisine of cuisines) expect(names({ cuisine }), cuisine).not.toEqual([])
})
