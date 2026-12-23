import { Bike, ChevronDown, House, MessageCircle, Phone, Plus, Star, Store, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link as RouterLink, useLocation, useParams } from 'react-router'

import {
  Avatar,
  Banner,
  Button,
  Card,
  Heading,
  OTPInput,
  Text,
  useToast,
} from 'yet-another-design-system'

import marcus from '../assets/people/marcus.jpg'
import { OrderBill } from '../components/OrderBill'
import { OrderProgress } from '../components/OrderProgress'
import { Pin, StreetMap } from '../components/StreetMap'
import { SwapSheet } from '../components/SwapSheet'
import { storeById } from '../data/stores'
import { backFrom, useNotBuilt, useSheetParam, useTitle } from '../shell/hooks'
import type { PlacedOrder } from '../state/context'
import { arrivalOf, statusOf } from '../state/status'
import { questionOf, type Swap } from '../state/swap'
import { arrivalWindow, COURIER, stageAt, stageInfo, type Stage } from '../state/tracking'
import { useNow } from '../state/useNow'
import { useOrderAt } from '../state/useOrderAt'
import { NotFound } from './NotFound'

const CODE = '4816'

/** Where the bike is on the map, once there is one and until it has arrived. */
const bikes: Partial<Record<Stage, [x: number, y: number]>> = {
  preparing: [176, 150],
  'on-the-way': [128, 176],
  arriving: [106, 186],
}

export function TrackingScreen() {
  const { order, answerSwap } = useOrderAt(useParams().orderId)
  return order ? <Tracking key={order.id} order={order} onAnswer={answerSwap} /> : <NotFound />
}

function Tracking({
  order,
  onAnswer,
}: {
  order: PlacedOrder
  onAnswer: (answer: NonNullable<Swap['answer']>) => void
}) {
  const notBuilt = useNotBuilt()
  const toast = useToast()
  const location = useLocation()
  const back = backFrom(location, '/home')
  const details = useRef<HTMLElement>(null)
  const now = useNow(stageAt(order, Date.now()) !== 'delivered')
  const stage = stageAt(order, now)
  const { title, note } = statusOf(order, stage)
  const bike = bikes[stage]
  const done = stageInfo[stage].step
  const [lead, time] = arrivalOf(order, stage)
  const store = storeById(order.storeId)!
  const delivered = stage === 'delivered'
  useTitle(title)

  // The shopper asks a moment after they start, and again whoever comes back without an answer.
  const [sheet, setSheet] = useSheetParam<'substitution'>('sheet')
  const question = stage === 'preparing' ? questionOf(order) : undefined
  const asking = question !== undefined
  const asked = sheet === 'substitution'
  const [seen, setSeen] = useState(asked)
  useEffect(() => {
    if (!asking || seen) return
    const id = setTimeout(() => {
      setSeen(true)
      setSheet('substitution')
    }, 2500)
    return () => clearTimeout(id)
  }, [asking, seen, setSheet])
  // Kept while the sheet closes over it.
  const [last, setLast] = useState(question)
  if (question && question.out !== last?.out) setLast(question)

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
          aria-label={back === '/home' ? 'Close and go to Home' : 'Close'}
          render={<RouterLink to={back} />}
          className="absolute top-4 left-4"
        />
        <Button
          appearance="overlay"
          size="large"
          render={<RouterLink to="/help" state={{ back: `/orders/${order.id}` }} />}
          className="absolute top-4 right-4"
        >
          Help
        </Button>
      </div>

      <div className="flex flex-col gap-6 px-4 pt-5 pb-6">
        {order.late && !delivered ? (
          <Banner type="warning" title={`Running about ${order.late} minutes late`}>
            {store.name} is busier than usual. Your new arrival time is {arrivalWindow(order)}.
          </Banner>
        ) : null}
        {question && seen && !asked ? (
          <Banner
            type="info"
            title={`${question.out.name} is out of stock`}
            action={
              <Button size="small" appearance="overlay" onClick={() => setSheet('substitution')}>
                Review
              </Button>
            }
          >
            {COURIER} is waiting to hear about a replacement.
          </Banner>
        ) : null}
        <section className="flex flex-col gap-3">
          <div role="status">
            <Heading level={1} size="2xl" weight="bold">
              {title}
            </Heading>
            <Text color="subtle">
              {lead} <span className="font-semibold text-content-primary">{time}</span>
            </Text>
          </div>
          <OrderProgress done={done} />
          <Text size="sm" color="subtle">
            {note}
          </Text>
          <div className="flex gap-2">
            <Button appearance="secondary" endIcon={ChevronDown} onClick={showDetails}>
              Order details
            </Button>
            {delivered ? (
              <Button
                appearance="secondary"
                startIcon={Star}
                render={<RouterLink to={`/orders/${order.id}/rate`} />}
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

        {/* Nobody has it yet while it is only scheduled. */}
        {stage === 'scheduled' ? null : (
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
        )}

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
          <OrderBill order={order} heading={store.name} headingId="order-details" />
        </section>
      </div>

      {last ? (
        <SwapSheet
          question={last}
          open={asked && asking}
          onOpenChange={(open) => setSheet(open ? 'substitution' : null)}
          onAnswer={(answer) => {
            setSheet(null)
            onAnswer(answer)
            toast.add({
              title: answer === 'approved' ? 'Replacement approved' : 'Item refunded',
              description:
                answer === 'approved'
                  ? `${COURIER} is adding ${last.instead.name}.`
                  : `${last.out.name} is off your order and your bill.`,
            })
          }}
        />
      ) : null}
    </main>
  )
}
