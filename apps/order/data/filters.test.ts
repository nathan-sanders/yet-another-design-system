import { describe, expect, it } from 'vitest'

import { categories, inCategory } from './categories'
import { applyFilters, isFiltered, noFilters, readFilters, writeFilters } from './filters'
import { everyStore } from './stores'

const names = (f: Partial<typeof noFilters>, from = everyStore) =>
  applyFilters(from, { ...noFilters, ...f }).map((s) => s.name)

describe('filters', () => {
  it("shows the file's three under Healthy, over 4.5", () => {
    expect(names({ rating: 4.5 }, inCategory('healthy'))).toEqual([
      'Protein Plates',
      'Bowl & Barrel',
      'Fresh Fork Salads',
    ])
  })

  it('narrows by each', () => {
    expect(names({ rating: 4.8 })).toEqual(['Protein Plates', 'Sweet Snow'])
    expect(names({ minutes: 15 })).toEqual(['Corner Table Cafe', 'Wrap & Roll'])
    expect(names({ freeDelivery: true })).toEqual(['Corner Table Cafe', 'Fresh Fork Salads'])
    expect(names({ deals: true, freeDelivery: true })).toEqual(['Fresh Fork Salads'])
    expect(names({ price: 'low' })).toContain('Corner Table Cafe')
  })

  it('sorts without losing a store', () => {
    expect(names({ sort: 'fastest' })[0]).toBe('Corner Table Cafe')
    expect(names({ sort: 'rated' })[0]).toBe('Sweet Snow')
    expect(names({ sort: 'closest' })).toHaveLength(everyStore.length)
  })

  it('goes into the address and back, and ignores what is not a choice', () => {
    const all = {
      sort: 'rated',
      rating: 4.5,
      minutes: 30,
      deals: true,
      freeDelivery: true,
      price: 'mid',
    } as const
    const params = writeFilters(new URLSearchParams('saved=1&rating=4'), all)
    expect(readFilters(params)).toEqual(all)
    expect(params.get('saved')).toBe('1')
    expect(writeFilters(params, noFilters).toString()).toBe('saved=1')
    const odd = readFilters(new URLSearchParams('sort=x&rating=9&minutes=-1&price='))
    expect(odd).toEqual(noFilters)
    expect(isFiltered(odd)).toBe(false)
  })
})

it('has a store in every category but the two the file draws none for', () => {
  const empty = categories.filter((c) => inCategory(c.id).length === 0).map((c) => c.id)
  expect(empty).toEqual(['pizza', 'burgers'])
})
