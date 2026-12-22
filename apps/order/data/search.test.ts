import { describe, expect, it } from 'vitest'

import { isSearch, popular, search, suggestions, terms } from './search'

const names = (list: { name: string }[]) => list.map((x) => x.name)

describe('search', () => {
  it("finds the file's stores, dishes and suggestions for “bowl”", () => {
    const { stores, dishes, loose } = search('bowl')
    expect(names(stores)).toEqual(['Protein Plates', 'Bowl & Barrel'])
    expect(names(dishes)).toEqual(['Harvest Grain Bowl', 'Quinoa Citrus Bowl', 'Salmon Poke Bowl'])
    expect(loose).toBe(false)
    expect(suggestions('bowl')).toEqual(['bowl near me', 'poke bowl', 'smoothie bowl'])
  })

  it('finds nothing for the file’s “birria ramen”', () => {
    expect(search('birria ramen')).toMatchObject({ stores: [], dishes: [] })
  })

  it('works on half a word, plurals and any case', () => {
    expect(names(search('GRAI').dishes)).toEqual(['Harvest Grain Bowl'])
    expect(names(search('wraps near me').stores)).toEqual(['Wrap & Roll'])
    expect(names(search('oat milk').dishes)[0]).toBe('Oat Milk')
  })

  it('puts dessert before sweet potato', () => {
    const found = names(search('something sweet').dishes)
    expect(found.slice(0, 3)).toEqual(['Mango Shaved Ice', 'Pineapple Cooler', 'Almond Croissant'])
    expect(found).toContain('Sweet Potato Fries')
  })

  it('finds what a store sells by its name', () => {
    expect(names(search('corner table').dishes)).toEqual(['Flat White', 'Almond Croissant'])
  })

  it('settles for some of the words, and says so', () => {
    const { dishes, loose } = search('smoothie bowl')
    expect(loose).toBe(true)
    expect(names(dishes)).toContain('Green Smoothie')
  })

  it('does not search for nothing', () => {
    for (const q of ['', ' ', 'b', 'near me', '&']) expect(isSearch(q), q).toBe(false)
    expect(search('(').dishes).toEqual([])
  })

  it('offers only searches that find something', () => {
    const offered = ['bowl', 'wrap', 'milk', 'coffee', 'sw'].flatMap(suggestions)
    for (const term of [...terms, ...popular, ...offered]) {
      const { stores, dishes } = search(term)
      expect(stores.length + dishes.length, term).toBeGreaterThan(0)
    }
  })
})
