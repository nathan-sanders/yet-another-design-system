import { useToast } from 'yet-another-design-system'

import type { MenuItem } from '../data/types'
import { useOrder } from './context'
import { defaultChoices, money, unitPrice, type CartLine } from './pricing'

/** Adds an item, says so, and offers the way back (`40006602:2712`). */
export function useAddToCart() {
  const { add, takeBack } = useOrder()
  const toast = useToast()
  return (item: MenuItem, line?: Partial<Omit<CartLine, 'id'>>) => {
    const full = { itemId: item.id, quantity: 1, choices: defaultChoices(item), ...line }
    add(full)
    toast.add({
      title: 'Added to cart',
      description: `${item.name} · ${money(unitPrice(item, full.choices) * full.quantity)}`,
      action: { label: 'Undo', onClick: () => takeBack(full) },
    })
  }
}
