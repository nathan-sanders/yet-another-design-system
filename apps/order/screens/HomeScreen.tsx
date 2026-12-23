import { Bell, ChevronDown, Footprints, Heart, MapPin, ShoppingCart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router'

import { Avatar, Button, Card, Heading, Icon, NavItem, Text } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import nathan from '../assets/people/nathan.png'
import { DeliverToSheet } from '../components/DeliverToSheet'
import { Chip, FilterBar } from '../components/FilterBar'
import { HomeSkeleton } from '../components/HomeSkeleton'
import { Photo } from '../components/Photo'
import { Scroller } from '../components/Scroller'
import { SearchBar } from '../components/SearchBar'
import { StoreCard } from '../components/StoreCard'
import { categories } from '../data/categories'
import { applyFilters, isFiltered, resultsLabel } from '../data/filters'
import { photos } from '../data/photos'
import { everyStore, fastestStores, stores } from '../data/stores'
import { useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { useNotifications } from '../state/useNotifications'
import { countLabel } from '../state/pricing'
import { useStoreFilters } from '../state/useStoreFilters'

const promotions = [
  {
    title: '40% off your first order',
    body: 'Up to $10 off, plus $0 delivery fee on $15+.',
    action: 'Order now',
    to: '/store/protein-plates',
    photo: photos.harvestBowl,
  },
  {
    title: 'Groceries in under an hour',
    body: 'Fresh produce from Green Basket Market.',
    action: 'Shop now',
    to: '/store/green-basket',
    photo: photos.freshVegetables,
  },
]

// The stores are in the page already, so this is for show: once, as the app starts.
let started = false
const LOADING_MS = 800

/** Home / Loading (`40006610:4467`), which `?loading` holds. */
function useLoading(held: boolean) {
  const [done, setDone] = useState(started)
  useEffect(() => {
    if (done) return
    const id = setTimeout(() => {
      started = true
      setDone(true)
    }, LOADING_MS)
    return () => clearTimeout(id)
  }, [done])
  return held || !done
}

/** Home (`40006472:1716`). */
export function HomeScreen() {
  useTitle()
  const { count, favorites, deliverTo } = useOrder()
  const { anyUnread } = useNotifications()
  const [params, setParams] = useSearchParams()
  const storeFilters = useStoreFilters()
  const loading = useLoading(params.has('loading'))

  // Saved stores on Account leads here. Its chip shows only while it is on, to be let go.
  const saved = params.has('saved')
  const pool = saved ? everyStore.filter((s) => favorites.includes(s.id)) : everyStore
  const filtering = saved || isFiltered(storeFilters.filters)
  const shown = applyFilters(pool, storeFilters.filters)
  // The frame's two big cards come first; the quick ones have their own row above.
  const unfiltered = stores.filter((s) => s.badge !== undefined)

  return (
    <>
      <main className="flex flex-col gap-5 px-4 pt-2 pb-8">
        <h1 className="sr-only">Yet Order</h1>
        <div className="flex items-center gap-2">
          <Button
            appearance="ghost"
            startIcon={MapPin}
            endIcon={ChevronDown}
            aria-label={`Deliver to ${deliverTo.street}`}
            aria-haspopup="dialog"
            className="mr-auto min-w-0"
            onClick={() => storeFilters.setSheet('address')}
          >
            <span className="truncate">{deliverTo.street}</span>
          </Button>
          <RouterLink
            to="/account"
            aria-label="Account"
            className={['flex rounded-full', ...focusRing].join(' ')}
          >
            <Avatar size="large" src={nathan} alt="" />
          </RouterLink>
          <NavItem
            startIcon={Bell}
            aria-label="Notifications"
            newIndicator={anyUnread}
            className="size-10 justify-center rounded-full bg-surface-canvas-overlay"
            render={<RouterLink to="/notifications" />}
          />
          <NavItem
            startIcon={ShoppingCart}
            aria-label={count > 0 ? `Cart, ${countLabel(count)}` : 'Cart'}
            newIndicator={count > 0}
            className="size-10 justify-center rounded-full bg-surface-canvas-overlay"
            render={<RouterLink to="/cart" />}
          />
        </div>

        {loading ? (
          <HomeSkeleton />
        ) : (
          <>
            <ul aria-label="Categories" className="flex justify-between">
              {categories.map(({ id, label, icon }) => (
                <li key={id}>
                  <RouterLink
                    to={`/category/${id}`}
                    className={[
                      'group flex w-14 flex-col items-center gap-2 rounded-container-outer text-sm',
                      ...focusRing,
                    ].join(' ')}
                  >
                    <span className="flex size-14 items-center justify-center rounded-container-outer border border-surface-border bg-surface-background-primary group-hover:bg-surface-background-subtle">
                      <Icon icon={icon} size="x-large" />
                    </span>
                    {label}
                  </RouterLink>
                </li>
              ))}
            </ul>

            <FilterBar
              stores={pool}
              filters={storeFilters}
              before={
                <>
                  <li>
                    <Button
                      appearance="secondary"
                      startIcon={Footprints}
                      render={<RouterLink to="/pickup" />}
                    >
                      Pickup
                    </Button>
                  </li>
                  {saved ? (
                    <Chip
                      on
                      icon={Heart}
                      onClick={() =>
                        setParams(
                          (now) => {
                            const next = new URLSearchParams(now)
                            next.delete('saved')
                            return next
                          },
                          { replace: true, preventScrollReset: true },
                        )
                      }
                    >
                      Saved
                    </Chip>
                  ) : null}
                </>
              }
            />

            {!filtering ? (
              <>
                <Scroller label="Promotions">
                  {promotions.map((p) => (
                    <li key={p.title} className="flex w-77.5 shrink-0">
                      <Card emphasis="accent" className="w-full flex-row justify-between gap-3">
                        <div className="flex flex-col items-start gap-2">
                          <div>
                            <Heading level={2} size="lg" weight="semibold" color="inherit">
                              {p.title}
                            </Heading>
                            <Text size="sm" color="inherit">
                              {p.body}
                            </Text>
                          </div>
                          <Button
                            size="small"
                            appearance="secondary"
                            render={<RouterLink to={p.to} />}
                          >
                            {p.action}
                          </Button>
                        </div>
                        <Photo src={p.photo} className="size-22 shrink-0" />
                      </Card>
                    </li>
                  ))}
                </Scroller>

                <section aria-labelledby="fastest" className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <Heading level={2} size="lg" weight="bold" id="fastest">
                      Fastest near you
                    </Heading>
                    <RouterLink
                      to="/category/all?sort=fastest"
                      aria-label="See all of the fastest near you"
                      className={[
                        'rounded-sm font-semibold text-(--order-offer)',
                        ...focusRing,
                      ].join(' ')}
                    >
                      See all
                    </RouterLink>
                  </div>
                  <Scroller label="Fastest near you">
                    {fastestStores.map((s) => (
                      <StoreCard key={s.id} store={s} compact />
                    ))}
                  </Scroller>
                </section>
              </>
            ) : null}

            <section aria-labelledby="all" className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <Heading level={2} size="lg" weight="bold" id="all">
                  {filtering ? resultsLabel(shown.length) : 'All stores'}
                </Heading>
                {filtering ? (
                  <Button size="small" appearance="secondary" onClick={storeFilters.reset}>
                    Reset
                  </Button>
                ) : null}
              </div>
              {saved && favorites.length === 0 ? (
                <Text color="subtle">Press the heart on a store to save it here.</Text>
              ) : shown.length === 0 && filtering ? (
                <Text color="subtle">
                  Nothing fits all of that. Turn off a filter, or reset them.
                </Text>
              ) : null}
              <ul className="flex flex-col gap-5">
                {(filtering ? shown : unfiltered).map((s) => (
                  <StoreCard key={s.id} store={s} />
                ))}
              </ul>
            </section>
          </>
        )}
      </main>

      <DeliverToSheet
        open={storeFilters.sheet === 'address'}
        onOpenChange={(open) => storeFilters.setSheet(open ? 'address' : undefined)}
      />
      <SearchBar />
    </>
  )
}
