import { describe, expect, it } from 'vitest'

import { itemById } from '../data/menu'
import { PROTEIN_PLATES } from '../data/stores'
import {
  clearsCart,
  extrasOf,
  groupNews,
  hostPays,
  nextChange,
  peopleIn,
  progressOf,
  sharesOf,
  type Group,
} from './group'
import { defaultChoices, itemCount, lineId, totalsOf, type CartLine, type Totals } from './pricing'

const line = (itemId: string): CartLine => {
  const base = { itemId, choices: defaultChoices(itemById(itemId)!) }
  return { ...base, quantity: 1, id: lineId(base) }
}
const mine = [line('grilled-chicken-plate'), line('green-smoothie')]
const start = 1_000_000
const group: Group = {
  storeId: PROTEIN_PLATES.id,
  startedAt: start,
  closesAt: start + 30 * 60_000,
  split: 'items',
  edits: {},
}
const at = (seconds: number, g = group) => peopleIn(g, mine, start + seconds * 1000)
const fifteen = { kind: 'percent', percent: 15 } as const

describe('a group order', () => {
  it('fills up by itself', () => {
    expect(at(0).map((p) => p.status)).toEqual([undefined, 'choosing', 'invited'])
    expect(at(20).map((p) => p.status)).toEqual([undefined, 'done', 'choosing'])
    expect(groupNews(at(0))).toBe('Priya is choosing. Devon hasn’t opened the link yet.')
    expect(groupNews(at(20))).toBe('Priya is done. Devon is still choosing.')
    expect(groupNews(at(60))).toBe('Everyone is done.')
    expect(at(20).map(progressOf)).toEqual(['2 items', '1 item', 'No items yet'])
    expect(itemCount(at(60).flatMap((p) => p.lines))).toBe(4)
    // A clock from before it started is still its start.
    expect(at(-50).map((p) => p.status)).toEqual([undefined, 'choosing', 'invited'])
  })

  it('knows when it next changes', () => {
    expect(nextChange(group, start)).toBe(start + 12_000)
    expect(nextChange(group, start + 50_000)).toBe(group.closesAt)
    expect(nextChange(group, group.closesAt)).toBeUndefined()
  })

  it('takes the host’s change to what a guest has', () => {
    expect(at(60, { ...group, edits: { priya: [] } })[1]!.lines).toEqual([])
  })

  it('ends for an item from another store, even with nothing in it yet', () => {
    expect(clearsCart({ lines: [], group }, 'grilled-chicken-plate')).toBe(false)
    expect(clearsCart({ lines: [], group }, 'chicken-caesar-wrap')).toBe(true)
    expect(clearsCart({ lines: [], group: null }, 'chicken-caesar-wrap')).toBe(false)
  })
})

describe('splitting the bill', () => {
  /** The sheet's own: $44.75 of food and $14.92 on top. */
  const file = { subtotal: 4475, total: 5967 } as Totals
  const pays = (totals: Totals, split: 'items' | 'even' | 'host') =>
    sharesOf(at(60), totals, split).map((s) => s.pays)

  it('comes to what the file says', () => {
    expect(extrasOf(file)).toBe(1492)
    expect(pays(file, 'items')).toEqual([2548, 1747, 1672])
    expect(pays(file, 'even')).toEqual([1989, 1989, 1989])
    expect(pays(file, 'host')).toEqual([5967, 0, 0])
  })

  it('always adds up to the total', () => {
    const lines = at(60).flatMap((p) => p.lines)
    for (const split of ['items', 'even', 'host'] as const) {
      for (const amount of [0, 700, 701, 702]) {
        for (const credit of [0, 425]) {
          const totals = totalsOf(lines, 99, { kind: 'custom', amount }, credit)
          expect(pays(totals, split).reduce((a, b) => a + b, 0)).toBe(totals.total)
        }
      }
    }
  })

  it('leaves out who has nothing, and takes the credit off the host’s', () => {
    expect(sharesOf(at(20), file, 'items').map((s) => s.person.id)).toEqual(['host', 'priya'])
    const lines = at(60).flatMap((p) => p.lines)
    const [full, less] = [0, 425].map((credit) =>
      sharesOf(at(60), totalsOf(lines, 99, fifteen, credit), 'items').map((s) => s.pays),
    )
    expect(less).toEqual([full![0]! - 425, full![1], full![2]])
    expect(hostPays(at(60), totalsOf(lines, 99, fifteen), 'items')).toBe(full![0])
  })
})
