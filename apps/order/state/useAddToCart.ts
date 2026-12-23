import { useToast } from 'yet-another-design-system'

import type { MenuItem } from '../data/types'
import { useOrder } from './context'
import { clearsCart } from './group'
import { useConfirmNewCart } from './newCart'
import { defaultChoices, money, unitPrice, type CartLine } from './pricing'

/** Adds an item, says so, and offers the way back (`40006602:2712`). */
export function useAddToCart() {
  const { add, takeBack, lines, group, restore } = useOrder()
  const confirm = useConfirmNewCart()
  const toast = useToast()
  /** `then` runs once it is in, which is never if they keep the cart they have. */
  return (item: MenuItem, line?: Partial<Omit<CartLine, 'id'>>, then?: () => void) =>
    confirm(item.id, () => {
      const full = { itemId: item.id, quantity: 1, choices: defaultChoices(item), ...line }
      const over = clearsCart({ lines, group }, item.id)
      add(full)
      toast.add({
        title: 'Added to cart',
        description: `${item.name} · ${money(unitPrice(item, full.choices) * full.quantity)}`,
        action: { label: 'Undo', onClick: () => (over ? restore(lines, group) : takeBack(full)) },
      })
      then?.()
    })
}
