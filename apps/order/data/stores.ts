import { photos } from './photos'
import type { Store } from './types'

/** The five stores on Home (`40006472:1716`). */
export const stores: Store[] = [
  {
    id: 'protein-plates',
    name: 'Protein Plates',
    photo: photos.saladBowls,
    rating: 4.8,
    reviews: '1,200+',
    tags: ['Bowls', 'Healthy'],
    alsoServes: ['Salads'],
    miles: 0.6,
    minutes: 20,
    deliveryFee: 99,
    badge: 'Popular',
    offer: '20% off, up to $5',
    hasMenu: true,
  },
  {
    id: 'green-basket',
    name: 'Green Basket Market',
    photo: photos.freshVegetables,
    rating: 4.7,
    reviews: '640+',
    tags: ['Grocery'],
    alsoServes: ['Produce'],
    miles: 1.2,
    minutes: 35,
    deliveryFee: 299,
    badge: 'Grocery',
    offer: 'Free item on $30+',
  },
  {
    id: 'corner-table',
    name: 'Corner Table Cafe',
    photo: photos.cafeInterior,
    rating: 4.7,
    reviews: '900+',
    tags: ['Coffee', 'Bakery'],
    miles: 0.3,
    minutes: 12,
    deliveryFee: 0,
  },
  {
    id: 'wrap-and-roll',
    name: 'Wrap & Roll',
    photo: photos.wraps,
    rating: 4.6,
    reviews: '2,400+',
    tags: ['Wraps'],
    miles: 0.5,
    minutes: 15,
    deliveryFee: 49,
  },
  {
    id: 'sweet-snow',
    name: 'Sweet Snow',
    photo: photos.mangoShavedIce,
    rating: 4.9,
    reviews: '300+',
    tags: ['Dessert'],
    miles: 0.8,
    minutes: 18,
    deliveryFee: 149,
  },
]

/**
 * Bowl & Barrel, which Search and Category results draw (`40006545:1198`) and
 * Home does not. They put it 30 minutes away; Yak's screen says 24, and its
 * "all under 25 min" needs that.
 */
const furtherStores: Store[] = [
  {
    id: 'bowl-and-barrel',
    name: 'Bowl & Barrel',
    photo: photos.mealPrepBowls,
    rating: 4.5,
    reviews: '410+',
    tags: ['Poke', 'Rice bowls', 'Asian'],
    miles: 1.1,
    minutes: 24,
    deliveryFee: 149,
  },
]

export const everyStore = [...stores, ...furtherStores]

export const storeById = (id: string | undefined) => everyStore.find((s) => s.id === id)

/** The cart holds one store's items, and Protein Plates is the one with a menu. */
export const PROTEIN_PLATES = stores[0]!

/** "Fastest near you": under 20 minutes, quickest first. */
export const fastestStores = stores
  .filter((s) => s.minutes < 20)
  .sort((a, b) => a.minutes - b.minutes)
