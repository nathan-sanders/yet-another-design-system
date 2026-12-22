import {
  Bike,
  ChefHat,
  ChevronDown,
  CreditCard,
  House,
  MessageCircle,
  Phone,
  Plus,
  Star,
  Store,
  X,
} from 'lucide-react'
import { Fragment, useRef } from 'react'
import { Link as RouterLink, useParams } from 'react-router'

import {
  Avatar,
  Button,
  Card,
  cn,
  Divider,
  Heading,
  OTPInput,
  Text,
} from 'yet-another-design-system'

import marcus from '../assets/people/marcus.jpg'
import { DetailRow } from '../components/DetailRow'
import { Pin, StopCircle, StreetMap } from '../components/StreetMap'
import { Summary } from '../components/Summary'
import { itemById } from '../data/menu'
import { storeById } from '../data/stores'
import { useNotBuilt, useTitle } from '../shell/hooks'
import { useOrder, type PlacedOrder } from '../state/context'
import { countLabel, itemCount, linePrice, money } from '../state/pricing'
import { arrivalWindow, deliveredTime, stageAt, type Stage } from '../state/tracking'
import { useNow } from '../state/useNow'
import { NotBuilt } from './NotBuilt'

const COURIER = 'Marcus'
const CODE = '4816'

const stops = [
  { icon: Store, label: 'Order placed' },
  { icon: ChefHat, label: 'Preparing' },
  { icon: Bike, label: 'On the way' },
  { icon: House, label: 'Delivered' },
]

/**
 * The file's four frames: Order tracking (`40006474:2611`), On the way
 * (`40006625:6278`), Arriving (`40006625:6448`) and Delivered (`40006625:6618`).
 */
const stages: Record<
  Stage,
  {
    title: string
    note: (store: string) => string
    done: number
    /** Where the bike is on the map. Delivered draws none. */
    bike?: [x: number, y: number]
  }
> = {
  preparing: {
    title: 'Preparing your order',
    note: (store) => `${store} is preparing your order.`,
    done: 2,
    bike: [176, 150],
  },
  'on-the-way': {
    title: `${COURIER} is on the way`,
    note: () => `${COURIER} picked up your order and is heading to you.`,
    done: 3,
    bike: [128, 176],
  },
  arriving: {
    title: 'Almost there',
    note: () => `${COURIER} is around the corner. Have your hand-off code ready.`,
    done: 3,
    bike: [106, 186],
  },
  delivered: {
    title: 'Delivered',
    note: () => `${COURIER} left your order at your door.`,
    done: 4,
  },
}

function arrivalOf(stage: Stage, placedAt: number): [lead: string, time: string] {
  if (stage === 'arriving') return ['Arriving in', '2 min']
  if (stage === 'delivered') return ['Delivered at', deliveredTime(placedAt)]
  return ['Arriving', arrivalWindow(placedAt)]
}

export function TrackingScreen() {
  const { orderId } = useParams()
  const order = useOrder().orders.find((o) => o.id === orderId)
  return order ? <Tracking key={order.id} order={order} /> : <NotBuilt />
}

function Tracking({ order }: { order: PlacedOrder }) {
  const notBuilt = useNotBuilt()
  const details = useRef<HTMLElement>(null)
  const now = useNow(stageAt(order.placedAt, Date.now()) !== 'delivered')
  const stage = stageAt(order.placedAt, now)
  const { title, note, done, bike } = stages[stage]
  const [lead, time] = arrivalOf(stage, order.placedAt)
  const store = storeById(order.storeId)!
  const delivered = stage === 'delivered'
  useTitle(title)

  const showDetails = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    details.current?.focus({ preventScroll: true })
    details.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <main className="flex flex-col">
      <div className="relative">
        <StreetMap plan="tracking" className="h-70">
          <Pin icon={Store} x={250} y={96} />
          {bike ? <Pin icon={Bike} x={bike[0]} y={bike[1]} done={false} /> : null}
          <Pin icon={House} x={84} y={196} />
        </StreetMap>
        <Button
          appearance="overlay"
          size="large"
          startIcon={X}
          aria-label="Close and go to Home"
          render={<RouterLink to="/home" />}
          className="absolute top-4 left-4"
        />
        <Button
          appearance="overlay"
          size="large"
          render={<RouterLink to="/soon/help" />}
          className="absolute top-4 right-4"
        >
          Help
        </Button>
      </div>

      <div className="flex flex-col gap-6 px-4 pt-5 pb-6">
        <section className="flex flex-col gap-3">
          <div role="status">
            <Heading level={1} size="2xl" weight="bold">
              {title}
            </Heading>
            <Text color="subtle">
              {lead} <span className="font-semibold text-content-primary">{time}</span>
            </Text>
          </div>
          <ol aria-label="Progress" className="flex items-center gap-1.5">
            {stops.map(({ icon, label }, i) => (
              <Fragment key={label}>
                <li
                  aria-current={i === done - 1 ? 'step' : undefined}
                  className={cn('flex items-center gap-1.5', i > 0 && 'flex-1')}
                >
                  {i > 0 ? (
                    <span
                      className={cn(
                        'h-1 flex-1 rounded-full transition-colors duration-medium ease-standard',
                        i < done ? 'bg-action-primary-background' : 'bg-surface-border',
                      )}
                    />
                  ) : null}
                  <StopCircle icon={icon} done={i < done} />
                  <span className="sr-only">
                    {label}
                    {i < done ? ', done' : ''}
                  </span>
                </li>
              </Fragment>
            ))}
          </ol>
          <Text size="sm" color="subtle">
            {note(store.name)}
          </Text>
          <div className="flex gap-2">
            <Button appearance="secondary" endIcon={ChevronDown} onClick={showDetails}>
              Order details
            </Button>
            {delivered ? (
              <Button
                appearance="secondary"
                startIcon={Star}
                render={<RouterLink to="/soon/rate" />}
              >
                Rate order
              </Button>
            ) : (
              <Button
                appearance="secondary"
                startIcon={Plus}
                onClick={() => notBuilt('Adding to a placed order')}
              >
                Add items
              </Button>
            )}
          </div>
        </section>

        <Card className="flex-row items-center gap-3">
          <Avatar size="large" src={marcus} alt="" />
          <div className="min-w-0 flex-1">
            <Text weight="semibold">Marcus B.</Text>
            <Text size="sm" color="subtle">
              Your courier · 4.9 rating
            </Text>
          </div>
          <Button
            appearance="secondary"
            size="large"
            startIcon={MessageCircle}
            aria-label={`Message ${COURIER}`}
            onClick={() => notBuilt('Messaging')}
          />
          <Button
            appearance="secondary"
            size="large"
            startIcon={Phone}
            aria-label={`Call ${COURIER}`}
            onClick={() => notBuilt('Calling')}
          />
        </Card>

        {delivered ? null : (
          <section className="flex flex-col gap-2">
            <div>
              <Heading level={2} size="lg" weight="semibold">
                Hand-off code
              </Heading>
              <Text color="subtle">Give this code to your courier at the door.</Text>
            </div>
            <OTPInput
              length={CODE.length}
              size="large"
              value={CODE}
              readOnly
              aria-label="Hand-off code"
            />
          </section>
        )}

        <section
          ref={details}
          tabIndex={-1}
          aria-labelledby="order-details"
          className="flex scroll-mt-4 flex-col gap-3 outline-none"
        >
          <div className="flex items-center justify-between">
            <Heading level={2} size="lg" weight="semibold" id="order-details">
              {store.name}
            </Heading>
            <Text color="subtle">{countLabel(itemCount(order.lines))}</Text>
          </div>
          <ul className="flex flex-col gap-2">
            {order.lines.map((line) => (
              <li key={line.id} className="flex justify-between gap-4">
                <span>
                  {line.quantity}× {itemById(line.itemId)!.name}
                </span>
                <span>{money(linePrice(line))}</span>
              </li>
            ))}
          </ul>
          <Divider />
          <Summary totals={order.totals} showTotal />
          <Divider />
          <ul className="flex flex-col">
            <DetailRow
              icon={CreditCard}
              title="Payment"
              detail={order.payment}
              value={money(order.totals.total)}
            />
            <DetailRow icon={House} title="123 Penny Lane" detail="Leave it at my door" />
          </ul>
        </section>
      </div>
    </main>
  )
}
