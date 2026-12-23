import { ArrowLeft, DoorOpen, DraftingCompass, Lock, MapPin, Phone, Users } from 'lucide-react'
import { useId, useState } from 'react'
import { Link as RouterLink, Navigate, useNavigate } from 'react-router'

import {
  Banner,
  Button,
  Field,
  Heading,
  NumberInput,
  Radio,
  SegmentedControl,
  Text,
  TextArea,
  useToast,
} from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { DetailRow } from '../components/DetailRow'
import { Footer } from '../components/Footer'
import { SplitSheet } from '../components/GroupSheets'
import { Pin, StreetMap } from '../components/StreetMap'
import { Summary } from '../components/Summary'
import { TopBar } from '../components/TopBar'
import { useNotBuilt, useTitle, useSheetParam } from '../shell/hooks'
import { collects, useOrder } from '../state/context'
import { canSplit, groupNews, hostPays } from '../state/group'
import { countLabel, money } from '../state/pricing'
import { useSettled } from '../state/useSettled'
import { Message } from './Message'

const payments = [
  { id: 'apple-pay', label: 'Apple Pay', detail: 'Pay with Face ID' },
  { id: 'visa', label: 'Visa ending in 4417', detail: 'Expires 08/28' },
]

const TIPS = [10, 15, 20]

/** Checkout (`40006474:2313`). */
export function CheckoutScreen() {
  useTitle('Checkout')
  const order = useOrder()
  const { count, group, people, store, totals: sums, tip, setTip, place, deliverTo } = order
  const navigate = useNavigate()
  const notBuilt = useNotBuilt()
  const { close: closeToasts } = useToast()
  const [payment, setPayment] = useState(payments[0]!.id)
  // Placing empties the cart a moment before the next screen is up.
  const [placed, setPlaced] = useState(false)
  const [sheet, setSheet] = useSheetParam<'split'>('sheet')
  const settled = useSettled()
  const [timeId, paymentId, tipId] = [useId(), useId(), useId()]
  const window = `${store.minutes}–${store.minutes + 10} min`

  if (count === 0) return placed ? null : <Navigate to="/cart" replace />

  if (collects(order, store))
    return (
      <main className="flex flex-1 flex-col px-4 pt-2">
        <TopBar title="Checkout" to="/cart" back="Back to the cart" />
        <Message
          icon={DraftingCompass}
          level={2}
          title="No pickup checkout yet"
          body={`It hasn’t been designed. You can have this order delivered to ${deliverTo.street} instead.`}
        >
          <Button size="large" onClick={() => order.setPickup(false)}>
            Switch to delivery
          </Button>
        </Message>
      </main>
    )

  const waiting = people.filter((p) => p.status && p.status !== 'done')
  const yours = group ? hostPays(people, sums, group.split) : sums.total
  const submit = () => {
    // Asked for before the order goes in, so everyone has seen their part.
    if (!settled) {
      setSheet('split')
      return
    }
    setPlaced(true)
    // An Undo still up from the cart would start a new one behind the order.
    closeToasts()
    const id = place(payments.find((p) => p.id === payment)!.label)
    navigate(`/orders/${id}`, { replace: true })
  }

  return (
    <>
      <main className="flex flex-col gap-6 px-4 pt-2 pb-6">
        <div className="flex items-center gap-2">
          <Button
            appearance="ghost"
            size="large"
            startIcon={ArrowLeft}
            aria-label="Back to the cart"
            render={<RouterLink to="/cart" />}
          />
          <div>
            <Heading level={1} size="lg" weight="bold">
              Checkout
            </Heading>
            <Text size="sm" color="subtle">
              {store.name}
            </Text>
          </div>
        </div>

        <div className="relative">
          <StreetMap plan="checkout" className="h-33 rounded-container-inner">
            <Pin icon={MapPin} x={167} y={28} />
          </StreetMap>
          <Button
            size="small"
            appearance="secondary"
            className="absolute top-19 left-1/2 -translate-x-1/2"
            onClick={() => notBuilt('Adjusting the pin')}
          >
            Adjust pin
          </Button>
        </div>

        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Heading level={2} size="lg" weight="semibold" id={timeId}>
              Delivery time
            </Heading>
            <Text color="subtle">{window}</Text>
          </div>
          <Radio.Group
            aria-labelledby={timeId}
            orientation="horizontal"
            value="standard"
            onValueChange={() => notBuilt('Scheduling ahead')}
            className="flex-nowrap *:min-w-0 *:flex-1"
          >
            <Radio value="standard" label="Standard" description={window} inContainer />
            <Radio
              value="scheduled"
              label="Schedule ahead"
              description="Choose a time"
              inContainer
            />
          </Radio.Group>
          <ul className="flex flex-col pt-2">
            <DetailRow
              icon={MapPin}
              title={deliverTo.street}
              detail={[deliverTo.unit, deliverTo.city].filter(Boolean).join(', ')}
              to="/addresses"
              back="/checkout"
            />
            <DetailRow
              icon={DoorOpen}
              title={deliverTo.dropOff}
              detail="Add more details"
              to={`/addresses?edit=${deliverTo.id}`}
              back="/checkout"
            />
            <DetailRow
              icon={Phone}
              title="(312) 555-0142"
              onClick={() => notBuilt('Changing your number')}
            />
          </ul>
        </section>

        <Field label="Drop-off notes">
          <TextArea rows={3} placeholder="Gate code, buzzer, where to leave it" />
        </Field>

        <section className="flex flex-col gap-2">
          <Heading level={2} size="lg" weight="semibold" id={paymentId}>
            Payment
          </Heading>
          <Radio.Group
            aria-labelledby={paymentId}
            value={payment}
            onValueChange={(next) =>
              next === 'new' ? notBuilt('Adding a card') : setPayment(next)
            }
          >
            {payments.map((p) => (
              <Radio key={p.id} value={p.id} label={p.label} description={p.detail} inContainer />
            ))}
            <Radio value="new" label="Add a new card" description="Credit or debit" inContainer />
          </Radio.Group>
        </section>

        <section className="flex flex-col gap-2">
          <Heading level={2} size="lg" weight="semibold" id={tipId}>
            Tip your courier
          </Heading>
          <SegmentedControl
            aria-label="Tip your courier"
            layout="fill"
            value={tip.kind === 'custom' ? 'custom' : String(tip.percent)}
            onValueChange={(next) =>
              // Custom opens on the amount already chosen, so the total does not jump.
              setTip(
                next === 'custom'
                  ? { kind: 'custom', amount: sums.tip }
                  : { kind: 'percent', percent: Number(next) },
              )
            }
          >
            {TIPS.map((t) => (
              <SegmentedControl.Item key={t} value={String(t)}>
                {`${t}%`}
              </SegmentedControl.Item>
            ))}
            <SegmentedControl.Item value="custom">Custom</SegmentedControl.Item>
          </SegmentedControl>
          {tip.kind === 'custom' ? (
            <NumberInput
              aria-label="Tip amount"
              min={0}
              max={500}
              step={1}
              value={tip.amount / 100}
              format={{ style: 'currency', currency: 'USD' }}
              onValueChange={(next) =>
                setTip({ kind: 'custom', amount: Math.round((next ?? 0) * 100) })
              }
            />
          ) : null}
          <Text size="sm" color="subtle">
            100% of the tip goes to your courier.
          </Text>
        </section>

        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Heading level={2} size="lg" weight="semibold">
              Order summary
            </Heading>
            <RouterLink
              to="/cart"
              className={['rounded-sm font-semibold text-(--order-offer)', ...focusRing].join(' ')}
            >
              {countLabel(count)}
            </RouterLink>
          </div>
          <Summary totals={sums} />
          {group && canSplit(people) ? (
            <ul className="flex flex-col pt-2">
              <DetailRow
                icon={Users}
                title="Split the bill"
                detail={
                  group.split === 'host'
                    ? 'You’re paying for everyone'
                    : `You pay ${money(yours)} · ${settled ? 'payments requested' : 'payments not requested yet'}`
                }
                onClick={() => setSheet('split')}
              />
            </ul>
          ) : null}
          {waiting.length > 0 ? (
            <Banner type="info" title={groupNews(waiting)}>
              The order goes without what they haven’t added.
            </Banner>
          ) : null}
        </section>
      </main>

      <Footer className="flex-col">
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>{money(sums.total)}</span>
        </div>
        <Button size="large" startIcon={Lock} onClick={submit}>
          Place order
        </Button>
      </Footer>

      <SplitSheet
        open={sheet === 'split'}
        onOpenChange={(open) => setSheet(open ? 'split' : null)}
      />
    </>
  )
}
