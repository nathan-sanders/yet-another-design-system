import { ChevronRight, Receipt, RefreshCw, ThumbsDown, ThumbsUp } from 'lucide-react'
import { Link as RouterLink, useSearchParams } from 'react-router'

import { Badge, Button, Card, Heading, ProgressBar, Text } from 'yet-another-design-system'

import { Photo } from '../components/Photo'
import { SearchBar } from '../components/SearchBar'
import { TopBar } from '../components/TopBar'
import { storeById } from '../data/stores'
import { useTitle } from '../shell/hooks'
import { useOrder, type PlacedOrder } from '../state/context'
import { countLabel, itemCount, money, namesOf } from '../state/pricing'
import { arrivalWindow, dayLabel, stageAt, stageInfo, STEPS } from '../state/tracking'
import { useNow } from '../state/useNow'
import { useReorder } from '../state/useReorder'
import { Message } from './Message'

/** Orders (`40006546:1881`) and Orders / Empty (`40006607:3570`), which `?empty` shows. */
export function OrdersScreen() {
  useTitle('Orders')
  const [params] = useSearchParams()
  const { orders: all } = useOrder()
  const orders = params.has('empty') ? [] : all
  const isActive = (o: PlacedOrder, at: number) => stageAt(o.placedAt, at) !== 'delivered'
  const now = useNow(orders.some((o) => isActive(o, Date.now())))
  const active = orders.filter((o) => isActive(o, now))
  const past = orders.filter((o) => !isActive(o, now))

  return (
    <>
      <main className="flex flex-1 flex-col gap-5 px-4 pt-2 pb-8">
        <TopBar title="Orders" to="/account" back="Back to Account" />

        {orders.length === 0 ? (
          <Message
            icon={Receipt}
            level={2}
            title="No orders yet"
            body="Orders you place will show up here, ready to track or reorder."
          >
            <Button size="large" render={<RouterLink to="/home" />}>
              Find something to eat
            </Button>
          </Message>
        ) : null}

        {active.length > 0 ? (
          <section aria-labelledby="in-progress" className="flex flex-col gap-3">
            <Heading level={2} size="lg" weight="bold" id="in-progress">
              In progress
            </Heading>
            <ul className="flex flex-col gap-3">
              {active.map((o) => (
                <li key={o.id}>
                  <ActiveOrder order={o} now={now} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {past.length > 0 ? (
          <section aria-labelledby="past" className="flex flex-col gap-4">
            <Heading level={2} size="lg" weight="bold" id="past">
              Past orders
            </Heading>
            <ul className="flex flex-col">
              {past.map((o) => (
                <PastOrder key={o.id} order={o} />
              ))}
            </ul>
          </section>
        ) : null}
      </main>

      <SearchBar />
    </>
  )
}

function ActiveOrder({ order, now }: { order: PlacedOrder; now: number }) {
  const store = storeById(order.storeId)!
  const { label, color, step } = stageInfo[stageAt(order.placedAt, now)]
  return (
    <Card className="gap-3">
      <div className="flex items-center gap-3">
        <Photo src={store.photo} className="size-14 shrink-0" />
        <div className="min-w-0 flex-1">
          <Text weight="semibold">{store.name}</Text>
          <Text size="sm" color="subtle">
            {countLabel(itemCount(order.lines))} · {money(order.totals.total)}
          </Text>
        </div>
        <Badge color={color}>{label}</Badge>
      </div>
      <ProgressBar
        label={`Arriving ${arrivalWindow(order.placedAt)}`}
        value={step}
        max={STEPS}
        valueLabel
        formatValue={() => `Step ${step} of ${STEPS}`}
        getAriaValueText={() => `Step ${step} of ${STEPS}, ${label}`}
      />
      <Button size="large" render={<RouterLink to={`/orders/${order.id}`} />}>
        Track order
      </Button>
    </Card>
  )
}

function PastOrder({ order }: { order: PlacedOrder }) {
  const reorder = useReorder()
  const rating = useOrder().ratings[order.id]
  const store = storeById(order.storeId)!
  return (
    <li className="flex flex-col gap-3 border-t border-surface-border py-4 first:border-t-0 first:pt-0">
      <div className="flex items-center gap-3">
        <Photo src={store.photo} className="size-12 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Text weight="semibold">{store.name}</Text>
            {store.tags.includes('Grocery') ? <Badge>Grocery</Badge> : null}
          </div>
          <Text size="sm" color="subtle">
            {dayLabel(order.placedAt)} · {money(order.totals.total)} ·{' '}
            {countLabel(itemCount(order.lines))}
          </Text>
        </div>
        <Button
          appearance="ghost"
          startIcon={ChevronRight}
          aria-label={`Go to ${store.name}`}
          render={<RouterLink to={`/store/${store.id}`} />}
          className="-mr-3"
        />
      </div>
      <Text size="sm">{namesOf(order.lines)}</Text>
      <div className="flex gap-2">
        <Button
          appearance="secondary"
          startIcon={RefreshCw}
          aria-label={`Reorder from ${store.name}`}
          onClick={() => reorder(order)}
        >
          Reorder
        </Button>
        <Button
          appearance="secondary"
          startIcon={Receipt}
          aria-label={`View receipt from ${store.name}`}
          render={<RouterLink to={`/orders/${order.id}/receipt`} />}
        >
          View receipt
        </Button>
        <Button
          appearance={rating ? 'primary' : 'secondary'}
          startIcon={rating?.store === 'down' ? ThumbsDown : ThumbsUp}
          aria-label={
            rating
              ? `Change your rating of ${store.name}, rated ${rating.store === 'up' ? 'good' : 'not good'}`
              : `Rate your order from ${store.name}`
          }
          render={<RouterLink to={`/orders/${order.id}/rate`} />}
        />
      </div>
    </li>
  )
}
