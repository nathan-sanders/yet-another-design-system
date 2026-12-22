import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Footprints,
  Navigation,
  SearchX,
  Tag,
  Utensils,
} from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'

import { Badge, Button, cn, Heading, Icon, Radio, Text } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { Actions, Chip } from '../components/FilterBar'
import { Photo } from '../components/Photo'
import { Scroller } from '../components/Scroller'
import { SearchBar } from '../components/SearchBar'
import { Sheet } from '../components/Sheet'
import { Rating } from '../components/StoreCard'
import { StreetMap } from '../components/StreetMap'
import {
  cuisines,
  filterPickup,
  SHORT_WALK,
  type PickupFilters,
  type PickupStore,
} from '../data/pickup'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { Message } from './Message'

/**
 * Pickup (`40006548:2587`). `?store=` is the one on the map, or the nearest,
 * and it leads the list. The filters are in the address too.
 */
export function PickupScreen() {
  useTitle('Pickup')
  const location = useLocation()
  const { setPickup } = useOrder()
  const [params, setParams] = useSearchParams()

  const asked = params.get('cuisine') ?? ''
  const filters: PickupFilters = {
    cuisine: cuisines.includes(asked) ? asked : '',
    shortWalk: params.has('near'),
    deals: params.has('deals'),
  }
  const openOnly = !params.has('closed')
  const shown = filterPickup(filters)
  const onMap = shown.find((s) => s.id === params.get('store')) ?? shown[0]
  const listed = onMap ? [onMap, ...shown.filter((s) => s !== onMap)] : []

  /** Sets what is given and drops what is `null`. */
  const change = (next: Record<string, string | null>) =>
    setParams(
      (now) => {
        const params = new URLSearchParams(now)
        for (const [key, value] of Object.entries(next)) {
          if (value === null) params.delete(key)
          else params.set(key, value)
        }
        return params
      },
      { replace: true, preventScrollReset: true, state: location.state },
    )
  const flip = (key: string) => change({ [key]: params.has(key) ? null : '1' })

  return (
    <>
      <main className="flex flex-1 flex-col">
        <div className="relative">
          <StreetMap plan="pickup" className="h-85">
            {shown.map((s) => (
              <StorePin
                key={s.id}
                store={s}
                on={s === onMap}
                onClick={() => change({ store: s.id })}
              />
            ))}
          </StreetMap>
          <Button
            appearance="overlay"
            size="large"
            startIcon={ArrowLeft}
            aria-label="Back"
            render={<Link to={backFrom(location, '/home')} />}
            className="absolute top-4 left-4"
          />
          <Button
            appearance="overlay"
            size="large"
            startIcon={Navigation}
            aria-label="Show the nearest store"
            onClick={() => change({ store: null })}
            className="absolute top-4 right-4"
          />
        </div>

        <div className="flex flex-1 flex-col gap-5 px-4 pt-5 pb-8">
          <div className="flex flex-col gap-0.5">
            <Heading level={1} size="2xl" weight="bold">
              Pickup near you
            </Heading>
            <Text color="subtle">Skip the delivery fee. Order ahead and walk in.</Text>
          </div>

          <Scroller label="Filters" gap="gap-2">
            {/* Every store here is open, so this has nothing to hide yet (FINDINGS 63). */}
            <Chip on={openOnly} onClick={() => flip('closed')}>
              Open now
            </Chip>
            <li className="shrink-0">
              <Button
                appearance={filters.cuisine ? 'primary' : 'secondary'}
                endIcon={ChevronDown}
                aria-label={filters.cuisine ? `Cuisine, ${filters.cuisine}` : 'Cuisine'}
                aria-haspopup="dialog"
                onClick={() => change({ open: 'cuisine' })}
              >
                {filters.cuisine || 'Cuisine'}
              </Button>
            </li>
            <Chip on={filters.shortWalk} icon={Footprints} onClick={() => flip('near')}>
              Under {SHORT_WALK} min walk
            </Chip>
            <Chip on={filters.deals} icon={Tag} onClick={() => flip('deals')}>
              Deals
            </Chip>
          </Scroller>

          <p role="status" className="sr-only">
            {shown.length} {shown.length === 1 ? 'store' : 'stores'}
            {onMap ? `, ${onMap.name} on the map` : ''}
          </p>

          {listed.length > 0 ? (
            <ul aria-label="Stores" className="flex flex-col">
              {listed.map((s) => (
                <StoreRow
                  key={s.id}
                  store={s}
                  onMap={s === onMap}
                  back={`${location.pathname}${location.search}`}
                  onOpen={() => setPickup(true)}
                />
              ))}
            </ul>
          ) : (
            <Message
              icon={SearchX}
              level={2}
              title="Nothing fits all of that"
              body="Turn off a filter to see more stores."
            />
          )}
        </div>
      </main>
      <SearchBar />

      <Sheet
        title="Cuisine"
        open={params.get('open') === 'cuisine'}
        onOpenChange={(open) => change({ open: open ? 'cuisine' : null })}
      >
        <CuisineForm
          from={filters}
          onShow={(cuisine) => change({ cuisine: cuisine || null, open: null })}
        />
      </Sheet>
    </>
  )
}

/** 36px, and 44 for the one in the list's first row. Placed by its center. */
function StorePin({
  store,
  on,
  onClick,
}: {
  store: PickupStore
  on: boolean
  onClick: () => void
}) {
  const [x, y] = store.pickup.at
  return (
    <button
      type="button"
      aria-label={`${store.name}, ${store.pickup.walk} min walk`}
      aria-pressed={on}
      onClick={onClick}
      style={{ '--pin-x': `${x}px`, '--pin-y': `${y}px` } as CSSProperties}
      className={cn(
        'absolute top-(--pin-y) left-(--pin-x) flex -translate-1/2 cursor-pointer items-center justify-center rounded-full border transition-[width,height] duration-fast ease-standard',
        on
          ? 'z-10 size-11 border-action-primary-background bg-action-primary-background text-action-primary-foreground'
          : 'size-9 border-surface-border bg-surface-background-primary text-content-primary',
        ...focusRing,
      )}
    >
      <Icon icon={Utensils} />
    </button>
  )
}

function StoreRow({
  store,
  onMap,
  back,
  onOpen,
}: {
  store: PickupStore
  onMap: boolean
  back: string
  onOpen: () => void
}) {
  return (
    <li className="relative flex items-center gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0">
      <Photo src={store.photo} className="size-22 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <Link
            to={`/store/${store.id}`}
            state={{ back }}
            onClick={onOpen}
            className={cn(
              'truncate rounded-sm text-base font-semibold after:absolute after:inset-0',
              ...focusRing,
            )}
          >
            {store.name}
          </Link>
          {onMap ? <Badge className="shrink-0">On map</Badge> : null}
        </div>
        <Rating
          store={store}
        >{`(${store.reviews}) · ${store.miles} mi · ${store.pickup.walk} min walk`}</Rating>
        <Text size="sm" weight="semibold" className="text-(--order-offer)">
          Ready in {store.pickup.ready} min
        </Text>
      </div>
      <Icon icon={ChevronRight} />
    </li>
  )
}

/** Not drawn. It works as Price does on Home: nothing changes until "Show". */
function CuisineForm({ from, onShow }: { from: PickupFilters; onShow: (cuisine: string) => void }) {
  const [cuisine, setCuisine] = useState(from.cuisine)
  return (
    <div className="flex flex-col gap-4">
      <Radio.Group
        aria-label="Cuisine"
        value={cuisine}
        onValueChange={(next) => setCuisine(String(next))}
      >
        <Radio value="" label="Any cuisine" />
        {cuisines.map((c) => (
          <Radio key={c} value={c} label={c} />
        ))}
      </Radio.Group>
      <Actions
        onReset={() => setCuisine('')}
        count={filterPickup({ ...from, cuisine }).length}
        onShow={() => onShow(cuisine)}
      />
    </div>
  )
}
