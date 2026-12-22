import { Heart, Star } from 'lucide-react'
import { Link } from 'react-router'

import { Badge, Button, cn, Icon, Text } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import type { Store } from '../data/types'
import { useOrder } from '../state/context'
import { feeLabel } from '../state/pricing'
import { Photo } from './Photo'

export function Rating({ store, children }: { store: Store; children: string }) {
  return (
    <Text size="sm" color="subtle" className="flex items-center gap-1">
      <Icon icon={Star} size="small" className="text-content-primary" />
      <span className="sr-only">Rated</span>
      <span className="font-semibold text-content-primary">{store.rating}</span>
      {children}
    </Text>
  )
}

export function FavoriteButton({
  store,
  size,
  appearance = 'overlay',
}: {
  store: Store
  size?: 'small' | 'large'
  /** On a photo, where it is placed by its corner, or in a bar. */
  appearance?: 'overlay' | 'ghost'
}) {
  const { favorites, toggleFavorite } = useOrder()
  const on = favorites.includes(store.id)
  return (
    <Button
      appearance={appearance}
      size={size}
      startIcon={Heart}
      aria-label={`Favorite ${store.name}`}
      aria-pressed={on}
      onClick={() => toggleFavorite(store.id)}
      className={cn(appearance === 'overlay' && 'absolute z-10', on && '[&_svg]:fill-current')}
    />
  )
}

/**
 * A store on Home (`40006472:1716`): the 236px card of Fastest near you, or
 * the full-width one of All stores. The whole card is the link, stretched from
 * its name, so the heart can sit on it without a button inside an anchor.
 */
export function StoreCard({ store, compact = false }: { store: Store; compact?: boolean }) {
  return (
    <li className={cn('relative flex flex-col gap-2', compact && 'w-59 shrink-0')}>
      <div className="relative [&>button]:top-2 [&>button]:right-2">
        <Photo src={store.photo} className={compact ? 'h-32' : 'h-42'} />
        {!compact && store.badge ? (
          <Badge color={store.badgeColor} className="absolute top-3 left-3">
            {store.badge}
          </Badge>
        ) : null}
        <FavoriteButton store={store} size="small" />
      </div>
      <div className="flex flex-col">
        <Link
          to={`/store/${store.id}`}
          className={cn(
            'self-start rounded-sm after:absolute after:inset-0',
            compact ? 'text-base font-semibold' : 'text-lg font-bold',
            ...focusRing,
          )}
        >
          {store.name}
        </Link>
        <Rating
          store={store}
        >{`(${store.reviews}) · ${store.miles} mi · ${store.minutes} min`}</Rating>
        <Text size="sm" color="subtle">
          {feeLabel(store.deliveryFee)}
          {!compact && store.offer ? (
            <span className="ml-2 font-semibold text-(--order-offer)">{store.offer}</span>
          ) : null}
        </Text>
      </div>
    </li>
  )
}
