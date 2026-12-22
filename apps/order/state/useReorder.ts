import { useNavigate } from 'react-router'

import { useToast } from 'yet-another-design-system'

import { storeById } from '../data/stores'
import { useOrder, type PlacedOrder } from './context'
import { countLabel, itemCount, startsOver } from './pricing'

/** Puts a past order in the cart and goes there, with a way back. */
export function useReorder() {
  const { lines, store, reorder, restore } = useOrder()
  const toast = useToast()
  const navigate = useNavigate()
  return (order: PlacedOrder) => {
    const over = startsOver(lines, order.lines[0]!.itemId)
    reorder(order)
    navigate('/cart')
    toast.add({
      title: over ? 'Started a new cart' : 'Added to cart',
      description: over
        ? `Your ${storeById(order.storeId)!.name} order replaced your items from ${store.name}.`
        : `${countLabel(itemCount(order.lines))} from ${storeById(order.storeId)!.name}`,
      action: { label: 'Undo', onClick: () => restore(lines) },
    })
  }
}
