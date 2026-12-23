import {
  ArrowLeft,
  Ellipsis,
  Info,
  Search,
  ShoppingCart,
  Store as StoreIcon,
  Users,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link as RouterLink, useLocation, useParams, useSearchParams } from 'react-router'

import {
  Banner,
  Button,
  Heading,
  Icon,
  SegmentedControl,
  Tabs,
  Text,
} from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { Facts } from '../components/Facts'
import { FloatingBar } from '../components/Footer'
import { GroupSheet } from '../components/GroupSheets'
import { ItemCard, ItemRow } from '../components/ItemCard'
import { Photo } from '../components/Photo'
import { Sheet } from '../components/Sheet'
import { FavoriteButton, Rating } from '../components/StoreCard'
import { GREEN_BASKET } from '../data/groceries'
import { menu, sections } from '../data/menu'
import { OPENS_AT } from '../data/schedule'
import { storeById } from '../data/stores'
import type { Store } from '../data/types'
import { backFrom, useNotBuilt, useTitle } from '../shell/hooks'
import { collects, useOrder } from '../state/context'
import { groupNews, type Group } from '../state/group'
import { money, SERVICE_RATE, SMALL_ORDER_FEE, SMALL_ORDER_MINIMUM } from '../state/pricing'
import { clock } from '../state/tracking'
import { useGroupSheet } from '../state/useGroupSheet'
import { useNow } from '../state/useNow'
import { GroceryPage } from './GroceryScreen'
import { Message } from './Message'
import { NotFound } from './NotFound'

const minimum = `$${SMALL_ORDER_MINIMUM / 100}`

/** Store (`40006472:2009`), with its Pricing and fees sheet (`40006602:2467`). */
export function StoreScreen() {
  const store = storeById(useParams().storeId)
  if (!store) return <NotFound />
  if (store.id === GREEN_BASKET) return <GroceryPage store={store} />
  return <StorePage key={store.id} store={store} />
}

function StorePage({ store }: { store: Store }) {
  useTitle(store.name)
  const { count, group } = useOrder()
  const notBuilt = useNotBuilt()
  // Pickup sends people here and wants them back.
  const back = backFrom(useLocation(), '/home')
  const [feesOpen, setFeesOpen] = useState(false)

  return (
    <>
      <main className="flex flex-1 flex-col">
        <div className="relative">
          <Photo src={store.photo} className="h-50 rounded-none" />
          <Button
            appearance="overlay"
            size="large"
            startIcon={ArrowLeft}
            aria-label={back === '/home' ? 'Back to Home' : 'Back'}
            render={<RouterLink to={back} />}
            className="absolute top-4 left-4"
          />
          <div className="absolute top-4 right-4 flex gap-2 [&>button]:static">
            <FavoriteButton store={store} size="large" />
            <Button
              appearance="overlay"
              size="large"
              startIcon={Ellipsis}
              aria-label="More about this store"
              onClick={() => notBuilt('The store menu')}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-5 px-4 pt-4 pb-8">
          <div className="flex flex-col items-start">
            <Heading level={1} size="2xl" weight="bold">
              {store.name}
            </Heading>
            <Rating store={store}>
              {[`(${store.reviews})`, ...store.tags, `${store.miles} mi`].join(' · ')}
            </Rating>
            <button
              type="button"
              onClick={() => setFeesOpen(true)}
              className={[
                'flex cursor-pointer items-center gap-1 rounded-sm text-sm text-content-subtle hover:text-content-primary',
                ...focusRing,
              ].join(' ')}
            >
              Pricing and fees
              <Icon icon={Info} size="small" />
            </button>
          </div>

          {store.hasMenu ? (
            <Menu store={store} />
          ) : (
            <Message
              icon={StoreIcon}
              title="No menu yet"
              body={`Only Protein Plates and Green Basket Market can take an order in this demo, so ${store.name} has nothing to show.`}
            >
              <Button render={<RouterLink to="/store/protein-plates" />}>See Protein Plates</Button>
            </Message>
          )}
        </div>

        {store.hasMenu ? (
          <FloatingBar>
            <Button
              appearance="secondary"
              size="large"
              startIcon={Search}
              aria-label="Search stores and dishes"
              className="w-10 px-0 shadow-low"
              render={
                <RouterLink to="/search" state={{ back: `/store/${store.id}`, focus: true }} />
              }
            />
            {count > 0 || group ? (
              <Button
                size="large"
                startIcon={ShoppingCart}
                render={<RouterLink to="/cart" />}
                className="shadow-low"
              >
                {group ? 'Group cart' : 'View Cart'} · {count}
              </Button>
            ) : null}
          </FloatingBar>
        ) : null}
      </main>

      {store.hasMenu ? <GroupSheet /> : null}
      <FeesSheet store={store} open={feesOpen} onOpenChange={setFeesOpen} />
    </>
  )
}

function Menu({ store }: { store: Store }) {
  const order = useOrder()
  const { closed, close } = order
  const setGroupSheet = useGroupSheet()[1]
  const [params, setParams] = useSearchParams()
  // Store / Closed (`40006608:3542`). Remembered, so Cart and Checkout know it too.
  const nowClosed = params.has('closed')
  useEffect(() => {
    if (nowClosed && !closed) close()
  }, [nowClosed, closed, close])
  const tab = sections.some((s) => s.id === params.get('tab')) ? params.get('tab')! : 'featured'

  return (
    <>
      {closed ? (
        <Banner type="warning" title="Closed right now">
          Opens tomorrow at {OPENS_AT}. You can still schedule an order for then.
        </Banner>
      ) : null}
      {order.group ? (
        <GroupBanner group={order.group} onInvite={() => setGroupSheet('invite')} />
      ) : null}
      <div className="flex items-center justify-between">
        <DeliveryControl store={store} />
        <Button
          appearance="secondary"
          startIcon={Users}
          onClick={() => setGroupSheet(order.group ? 'invite' : 'start')}
        >
          {order.group ? `Group · ${order.people.length}` : 'Group order'}
        </Button>
      </div>

      <Facts
        facts={
          store.pickup && collects(order, store)
            ? [
                { label: 'Pickup fee', value: '$0' },
                closed
                  ? { label: 'Opens tomorrow', value: OPENS_AT }
                  : { label: 'Ready in', value: `${store.pickup.ready} min` },
                { label: 'Walk', value: `${store.pickup.walk} min` },
              ]
            : [
                { label: 'Delivery fee', value: money(store.deliveryFee) },
                closed
                  ? { label: 'Opens tomorrow', value: OPENS_AT }
                  : { label: 'Delivery time', value: `${store.minutes}–${store.minutes + 10} min` },
                { label: 'Minimum', value: minimum },
              ]
        }
      />

      <Tabs
        value={tab}
        onValueChange={(next) =>
          setParams(next === 'featured' ? {} : { tab: String(next) }, {
            replace: true,
            preventScrollReset: true,
          })
        }
      >
        <Tabs.List aria-label="Menu">
          <Tabs.Tab value="featured">Featured</Tabs.Tab>
          {sections.map((s) => (
            <Tabs.Tab key={s.id} value={s.id}>
              {s.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <Tabs.Panel value="featured" className="flex flex-col gap-5 pt-5">
          <Heading level={2} size="lg" weight="bold">
            Featured items
          </Heading>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-4">
            {menu
              .filter((i) => i.featured)
              .map((i) => (
                <ItemCard key={i.id} item={i} />
              ))}
          </ul>
          <Section id="drinks" label="Drinks" />
        </Tabs.Panel>
        {sections.map((s) => (
          <Tabs.Panel key={s.id} value={s.id} className="flex flex-col gap-5 pt-5">
            <Section id={s.id} label={s.label} />
          </Tabs.Panel>
        ))}
      </Tabs>
    </>
  )
}

/** How the group order is going (`40006614:4937`). */
function GroupBanner({ group, onInvite }: { group: Group; onInvite: () => void }) {
  const { people } = useOrder()
  const closed = useNow(true) >= group.closesAt
  return (
    <Banner
      type="info"
      title={`Group order · ${people.length} people`}
      action={
        <Button size="small" appearance="overlay" onClick={onInvite}>
          Invite
        </Button>
      }
    >
      {groupNews(people)} Orders {closed ? 'closed' : 'close'} at {clock(group.closesAt)}.
    </Banner>
  )
}

function Section({ id, label }: { id: string; label: string }) {
  return (
    <>
      <Heading level={2} size="lg" weight="bold">
        {label}
      </Heading>
      <ul className="flex flex-col">
        {menu
          .filter((i) => i.section === id)
          .map((i) => (
            <ItemRow key={i.id} item={i} />
          ))}
      </ul>
    </>
  )
}

/** Delivery or Pickup, on Store and Cart. */
export function DeliveryControl({ store }: { store: Store }) {
  const order = useOrder()
  return (
    <SegmentedControl
      aria-label="How to get it"
      value={collects(order, store) ? 'pickup' : 'delivery'}
      onValueChange={(value) => order.setPickup(value === 'pickup')}
    >
      <SegmentedControl.Item value="delivery">Delivery</SegmentedControl.Item>
      <SegmentedControl.Item value="pickup" disabled={!store.pickup}>
        Pickup
      </SegmentedControl.Item>
    </SegmentedControl>
  )
}

function FeesSheet({
  store,
  open,
  onOpenChange,
}: {
  store: Store
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { pass } = useOrder()
  const fees = [
    {
      name: 'Delivery fee',
      value: money(store.deliveryFee),
      about: 'Covers getting your order from the store to your door.',
    },
    {
      name: 'Service fee',
      value: `${(SERVICE_RATE * 100).toFixed(1)}%`,
      about: 'Based on your subtotal. Helps pay for support and running Yet Order.',
    },
    {
      name: 'Small order fee',
      value: money(SMALL_ORDER_FEE),
      about: `Only added when your subtotal is under the ${minimum} minimum.`,
    },
    {
      name: 'Menu prices',
      about: `Set by ${store.name}. They can differ from prices in the restaurant.`,
    },
  ]
  return (
    <Sheet title="Pricing and fees" open={open} onOpenChange={onOpenChange}>
      <div className="flex flex-col gap-4">
        <ul className="flex flex-col">
          {fees.map((fee) => (
            <li
              key={fee.name}
              className="border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0"
            >
              <div className="flex justify-between gap-4 font-semibold">
                <span>{fee.name}</span>
                {fee.value ? <span>{fee.value}</span> : null}
              </div>
              <Text size="sm" color="subtle">
                {fee.about}
              </Text>
            </li>
          ))}
        </ul>
        <Banner
          type="info"
          title={
            pass
              ? `With Yet Pass, orders over ${minimum} have a $0 delivery fee and half the service fee.`
              : `Yet Pass members pay a $0 delivery fee on orders over ${minimum}.`
          }
        />
        <Button size="large" onClick={() => onOpenChange(false)}>
          Got it
        </Button>
      </div>
    </Sheet>
  )
}
