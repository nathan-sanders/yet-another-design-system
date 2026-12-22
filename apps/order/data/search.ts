import { dishes as known } from '../yak/dishes'
import { allItems } from './menu'
import { everyStore, PROTEIN_PLATES, storeById } from './stores'
import type { MenuItem, Store } from './types'

export interface Results {
  stores: Store[]
  dishes: MenuItem[]
  /** Nothing had every word, so these have some of them. */
  loose: boolean
}

/** Words that say nothing about what is wanted. */
const filler = new Set('a an and the me my of for with near something some'.split(' '))

/** Off with a plural: `bowls`, and `groceries` down to what it shares with `grocery`. */
const stem = (word: string) => word.replace(/(?<=...)ies$|(?<=..)s$/, '')

/** "Grain Bowls near me" is `grain`, `bowl`. */
export function wordsOf(query: string): string[] {
  const words = query.toLowerCase().match(/[a-z0-9]+/g) ?? []
  return [...new Set(words.filter((w) => !filler.has(w)).map((w) => stem(w)))]
}

/** One letter matches half the menu, so a search starts at two. */
export const isSearch = (query: string) => wordsOf(query).join('').length > 1

/** By the start of a word, so half a word already finds it. */
const has = (text: string, word: string) => new RegExp(`\\b${word}`, 'i').test(text)

export const storeOfItem = (item: MenuItem): Store => storeById(item.storeId) ?? PROTEIN_PLATES

const storeText = (s: Store) => [s.name, ...s.tags, ...(s.alsoServes ?? [])].join(' ')

/** "Something sweet" is a dessert before it is a sweet potato. */
const isSweet = (item: MenuItem) =>
  known.some((d) => d.itemId === item.id && d.diets.includes('sweet'))

/** How well one word fits a dish; 0 is not at all. */
function fit(item: MenuItem, word: string): number {
  if (word === 'sweet' && isSweet(item)) return 3
  if (has(item.name, word)) return 2
  return has(item.description, word) ? 1 : 0
}

export function search(query: string): Results {
  const words = wordsOf(query)
  if (!isSearch(query)) return { stores: [], dishes: [], loose: false }

  const ranked = (enough: (hits: number) => boolean) =>
    allItems
      .map((item) => {
        const fits = words.map((w) => fit(item, w))
        const hits = fits.filter(Boolean).length
        return { item, hits, score: fits.reduce((a, b) => a + b, 0) }
      })
      .filter(({ hits }) => enough(hits))
      .toSorted((a, b) => b.hits - a.hits || b.score - a.score)
      .map(({ item }) => item)

  const stores = everyStore.filter((s) => words.every((w) => has(storeText(s), w)))
  let dishes = ranked((hits) => hits === words.length)
  // A store's name finds what it sells, when no dish goes by it.
  if (dishes.length === 0)
    dishes = allItems.filter((i) => words.every((w) => has(storeOfItem(i).name, w)))
  if (stores.length > 0 || dishes.length > 0) return { stores, dishes, loose: false }

  return {
    stores: everyStore.filter((s) => words.some((w) => has(storeText(s), w))),
    dishes: ranked((hits) => hits > 0),
    loose: true,
  }
}

/** Every one of these finds something. The first three with "bowl" are the file's. */
export const terms = [
  'poke bowl',
  'smoothie bowl',
  'grain bowl',
  'something sweet',
  'chicken wrap',
  'oat milk',
  'coffee',
  'almond croissant',
  'mango',
  'salad',
  'groceries',
]

/** What to offer before anything is typed. */
export const popular = ['bowl', 'something sweet', 'coffee']

export function suggestions(query: string): string[] {
  const typed = query.trim().toLowerCase()
  const words = wordsOf(typed)
  const more = terms.filter((t) => t !== typed && words.every((w) => has(t, w)))
  const nearby = /near me$/.test(typed) || !allFound(typed) ? [] : [`${typed} near me`]
  return [...nearby, ...more].slice(0, 3)
}

const allFound = (query: string) => {
  const { stores, dishes, loose } = search(query)
  return !loose && stores.length + dishes.length > 0
}
