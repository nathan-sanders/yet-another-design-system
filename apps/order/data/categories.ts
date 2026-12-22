import { Beef, Coffee, Pizza, Salad, ShoppingBasket, type LucideIcon } from 'lucide-react'

import { everyStore } from './stores'
import type { Store } from './types'

/** Home's five (`40006472:1716`). */
export const categories: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'healthy', label: 'Healthy', icon: Salad },
  { id: 'pizza', label: 'Pizza', icon: Pizza },
  { id: 'burgers', label: 'Burgers', icon: Beef },
  { id: 'coffee', label: 'Coffee', icon: Coffee },
  { id: 'grocery', label: 'Grocery', icon: ShoppingBasket },
]

/** Where Home's "See all" goes. */
export const ALL = { id: 'all', label: 'All stores' }

export const inCategory = (id: string): Store[] =>
  id === ALL.id ? everyStore : everyStore.filter((s) => s.categories?.includes(id))
