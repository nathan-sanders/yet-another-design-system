import {
  Beef,
  Bell,
  Bike,
  ChevronDown,
  Coffee,
  Footprints,
  MapPin,
  Pizza,
  Salad,
  Search,
  ShoppingBasket,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Tag,
} from 'lucide-react'
import { useState } from 'react'
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router'

import {
  Avatar,
  Button,
  Card,
  ClickableCard,
  Heading,
  Icon,
  InputGroup,
  NavItem,
  Text,
} from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import nathan from '../assets/people/nathan.png'
import { FloatingBar } from '../components/Footer'
import { Photo } from '../components/Photo'
import { Scroller } from '../components/Scroller'
import { StoreCard } from '../components/StoreCard'
import { YakMark } from '../components/YakMark'
import { photos } from '../data/photos'
import { fastestStores, stores } from '../data/stores'
import type { Store } from '../data/types'
import { useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { countLabel } from '../state/pricing'
import { arrivalWindow, stageAt } from '../state/tracking'
import { useNow } from '../state/useNow'

const categories = [
  { label: 'Healthy', icon: Salad },
  { label: 'Pizza', icon: Pizza },
  { label: 'Burgers', icon: Beef },
  { label: 'Coffee', icon: Coffee },
  { label: 'Grocery', icon: ShoppingBasket },
]

/** The three filters the five stores can answer. Each is `?name` in the address. */
const filters: { id: string; label: string; icon?: typeof Tag; test: (store: Store) => boolean }[] =
  [
    { id: 'deals', label: 'Deals', icon: Tag, test: (s) => s.offer !== undefined },
    { id: 'rating', label: 'Over 4.5', icon: Star, test: (s) => s.rating > 4.5 },
    { id: 'fast', label: 'Under 30 min', test: (s) => s.minutes < 30 },
  ]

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

/** Home (`40006472:1716`). */
export function HomeScreen() {
  useTitle()
  const { count } = useOrder()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const active = filters.filter((f) => params.has(f.id))
  const shown = stores.filter((s) => active.every((f) => f.test(s)))
  // The frame's two big cards come first; the quick ones have their own row above.
  const unfiltered = stores.filter((s) => s.badge !== undefined)

  const toggle = (id: string) =>
    setParams(
      (now) => {
        const next = new URLSearchParams(now)
        if (next.has(id)) next.delete(id)
        else next.set(id, '1')
        return next
      },
      { replace: true, preventScrollReset: true },
    )

  return (
    <>
      <main className="flex flex-col gap-5 px-4 pt-2 pb-8">
        <h1 className="sr-only">Yet Order</h1>
        <div className="flex items-center gap-2">
          <Button
            appearance="ghost"
            startIcon={MapPin}
            endIcon={ChevronDown}
            aria-label="Deliver to 123 Penny Lane"
            className="mr-auto"
            render={<RouterLink to="/soon/addresses" />}
          >
            123 Penny Lane
          </Button>
          <RouterLink
            to="/soon/account"
            aria-label="Account"
            className={['flex rounded-full', ...focusRing].join(' ')}
          >
            <Avatar size="large" src={nathan} alt="" />
          </RouterLink>
          <NavItem
            startIcon={Bell}
            aria-label="Notifications"
            className="size-10 justify-center rounded-full bg-surface-canvas-overlay"
            render={<RouterLink to="/soon/notifications" />}
          />
          <NavItem
            startIcon={ShoppingCart}
            aria-label={count > 0 ? `Cart, ${countLabel(count)}` : 'Cart'}
            newIndicator={count > 0}
            className="size-10 justify-center rounded-full bg-surface-canvas-overlay"
            render={<RouterLink to="/cart" />}
          />
        </div>

        <ActiveOrder />

        <ul aria-label="Categories" className="flex justify-between">
          {categories.map(({ label, icon }) => (
            <li key={label}>
              <RouterLink
                to="/soon/category"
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

        <Scroller label="Filters" gap="gap-2">
          <li>
            <Button
              appearance="secondary"
              startIcon={SlidersHorizontal}
              aria-label="Filter and sort"
              render={<RouterLink to="/soon/filters" />}
            />
          </li>
          <li>
            <Button
              appearance="secondary"
              startIcon={Footprints}
              render={<RouterLink to="/soon/pickup" />}
            >
              Pickup
            </Button>
          </li>
          {filters.map((f) => (
            <li key={f.id} className="shrink-0">
              <Button
                appearance={params.has(f.id) ? 'primary' : 'secondary'}
                startIcon={f.icon}
                aria-pressed={params.has(f.id)}
                onClick={() => toggle(f.id)}
              >
                {f.label}
              </Button>
            </li>
          ))}
          <li>
            <Button
              appearance="secondary"
              endIcon={ChevronDown}
              render={<RouterLink to="/soon/filters" />}
            >
              Price
            </Button>
          </li>
        </Scroller>

        {active.length === 0 ? (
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
                      <Button size="small" appearance="secondary" render={<RouterLink to={p.to} />}>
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
                  to="/soon/category"
                  aria-label="See all of the fastest near you"
                  className={['rounded-sm font-semibold text-(--order-offer)', ...focusRing].join(
                    ' ',
                  )}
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
          <Heading level={2} size="lg" weight="bold" id="all">
            {active.length > 0
              ? `${shown.length} ${shown.length === 1 ? 'store' : 'stores'}`
              : 'All stores'}
          </Heading>
          <ul className="flex flex-col gap-5">
            {(active.length > 0 ? shown : unfiltered).map((s) => (
              <StoreCard key={s.id} store={s} />
            ))}
          </ul>
        </section>
      </main>

      <FloatingBar>
        <form
          role="search"
          className="w-full"
          onSubmit={(event) => {
            event.preventDefault()
            if (query.trim()) navigate('/soon/search')
          }}
        >
          <InputGroup size="large" ring="input" className="shadow-medium">
            <InputGroup.Addon align="inline-start">
              <Icon icon={Search} />
            </InputGroup.Addon>
            <InputGroup.Input
              type="search"
              aria-label="Search stores and dishes"
              placeholder="Looking for something sweet?"
              value={query}
              onValueChange={setQuery}
            />
            <InputGroup.Addon align="inline-end">
              <Button size="small" appearance="secondary" render={<RouterLink to="/soon/yak" />}>
                <YakMark />
                Yak
              </Button>
            </InputGroup.Addon>
          </InputGroup>
        </form>
      </FloatingBar>
    </>
  )
}

/**
 * The way back to an order on its way. Not in the frame: without it, closing
 * Order tracking would leave the order unreachable until Orders is built
 * (FINDINGS 5).
 */
function ActiveOrder() {
  const { orders } = useOrder()
  const now = useNow(orders.length > 0)
  const order = orders.find((o) => stageAt(o.placedAt, now) !== 'delivered')
  if (!order) return null
  return (
    <ClickableCard
      render={<RouterLink to={`/orders/${order.id}`} />}
      className="flex-row items-center gap-3"
    >
      <Icon icon={Bike} size="large" />
      <span className="flex flex-col">
        <span className="font-semibold">Track your order</span>
        <span className="text-sm text-content-subtle">
          Arriving {arrivalWindow(order.placedAt)}
        </span>
      </span>
    </ClickableCard>
  )
}
