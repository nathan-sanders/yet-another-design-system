import { useNavigate } from 'react-router'

import { useToast } from 'yet-another-design-system'

import { storeById } from '../data/stores'
import { useOrder, type PlacedOrder } from './context'
import { useConfirmNewCart } from './newCart'
import { countLabel, itemCount } from './pricing'

/** Puts a past order in the cart and goes there, with a way back. */
export function useReorder() {
  const { lines, group, reorder, restore } = useOrder()
  const confirm = useConfirmNewCart()
  const toast = useToast()
  const navigate = useNavigate()
  return (order: PlacedOrder) =>
    confirm(order.lines[0]!.itemId, () => {
      reorder(order)
      navigate('/cart')
      toast.add({
        title: 'Added to cart',
        description: `${countLabel(itemCount(order.lines))} from ${storeById(order.storeId)!.name}`,
        action: { label: 'Undo', onClick: () => restore(lines, group) },
      })
    })
}
