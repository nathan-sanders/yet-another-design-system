import { Plus, ThumbsUp } from 'lucide-react'
import { Link } from 'react-router'

import { Badge, Button, cn, Icon, Text } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import type { MenuItem } from '../data/types'
import { useOrder } from '../state/context'
import { money } from '../state/pricing'
import { useAddToCart } from '../state/useAddToCart'
import { Photo } from './Photo'

const onPhoto = 'absolute right-2 bottom-2 z-10'

/** The pill on a photo: a plus, how many are already in the cart, or that there are none left. */
export function AddButton({ item, className }: { item: MenuItem; className?: string }) {
  const { allLines, soldOut } = useOrder()
  const addToCart = useAddToCart()
  const count = allLines.filter((l) => l.itemId === item.id).reduce((n, l) => n + l.quantity, 0)
  if (soldOut.includes(item.id))
    return (
      <Badge color="red" className={className}>
        Sold out
      </Badge>
    )
  return count > 0 ? (
    <Button
      size="small"
      aria-label={`Add another ${item.name}, ${count} in cart`}
      onClick={() => addToCart(item)}
      className={className}
    >
      {count}×
    </Button>
  ) : (
    <Button
      size="small"
      appearance="secondary"
      startIcon={Plus}
      aria-label={`Add ${item.name}`}
      onClick={() => addToCart(item)}
      className={className}
    />
  )
}

export function ItemLink({
  item,
  className,
  onClick,
}: {
  item: MenuItem
  className: string
  onClick?: () => void
}) {
  return (
    <Link
      to={`/item/${item.id}`}
      onClick={onClick}
      className={cn('self-start rounded-sm after:absolute after:inset-0', className, ...focusRing)}
    >
      {item.name}
    </Link>
  )
}

/** Featured items on Store (`40006472:2009`): two to a row. */
export function ItemCard({ item }: { item: MenuItem }) {
  return (
    <li className="relative flex min-w-0 flex-col gap-2">
      <div className="relative">
        <Photo src={item.photo} className="h-36" />
        <AddButton item={item} className={onPhoto} />
      </div>
      <div className="flex flex-col">
        <ItemLink item={item} className="text-base font-bold" />
        <Text size="sm" className="flex items-center gap-1.5">
          {money(item.price)}
          {item.liked ? <Liked liked={item.liked} /> : null}
        </Text>
      </div>
    </li>
  )
}

export function Liked({ liked }: { liked: NonNullable<MenuItem['liked']> }) {
  return (
    <span className="flex items-center gap-1 text-content-subtle">
      <Icon icon={ThumbsUp} size="small" className="text-content-primary" />
      {liked.percent}% <span className="sr-only">liked it</span>({liked.votes})
    </span>
  )
}

/** A menu row, as Store draws Drinks: text on the left, an 88px photo on the right. */
export function ItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="relative flex items-center gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0">
      <div className="flex min-w-0 flex-1 flex-col">
        <ItemLink item={item} className="text-base font-bold" />
        <Text size="sm" color="subtle">
          {item.description}
        </Text>
        <Text size="sm">{money(item.price)}</Text>
      </div>
      <div className="relative">
        <Photo src={item.photo} className="size-22" />
        <AddButton item={item} className={onPhoto} />
      </div>
    </li>
  )
}

/** "Complement your cart" (`40006473:2364`). */
export function ItemTile({ item }: { item: MenuItem }) {
  return (
    <li className="relative flex w-28 shrink-0 flex-col gap-1">
      <div className="relative">
        <Photo src={item.photo} className="h-24" />
        <AddButton item={item} className={onPhoto} />
      </div>
      <div className="flex flex-col">
        <ItemLink item={item} className="max-w-full truncate text-sm font-semibold" />
        <Text size="sm" color="subtle">
          {money(item.price)}
        </Text>
      </div>
    </li>
  )
}

/**
 * A grocery (`40006546:1652`): 112px wide in "Buy it again", half the grid in an
 * aisle. It has no page, so only the pill on the photo takes a press.
 */
export function ProductTile({ item, compact = false }: { item: MenuItem; compact?: boolean }) {
  return (
    <li className={cn('flex min-w-0 flex-col', compact ? 'w-28 shrink-0 gap-1.5' : 'gap-2')}>
      <div className="relative">
        <Photo src={item.photo} className={compact ? 'h-24' : 'h-36'} />
        {item.sale ? (
          <Badge color="red" className="absolute top-2 left-2">
            Sale
          </Badge>
        ) : null}
        <AddButton item={item} className={onPhoto} />
      </div>
      <div>
        <Text size={compact ? 'sm' : 'base'} weight="semibold">
          {item.name}
        </Text>
        <Text size="sm" color="subtle">
          {money(item.price)} {item.unit}
        </Text>
      </div>
    </li>
  )
}
