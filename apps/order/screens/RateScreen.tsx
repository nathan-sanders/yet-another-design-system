import { ThumbsDown, ThumbsUp, X } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import { Link as RouterLink, Navigate, useLocation, useNavigate, useParams } from 'react-router'

import {
  Avatar,
  Badge,
  Button,
  Card,
  Field,
  Heading,
  NumberInput,
  SegmentedControl,
  Text,
  TextArea,
  useToast,
} from 'yet-another-design-system'

import marcus from '../assets/people/marcus.jpg'
import { Footer } from '../components/Footer'
import { Photo } from '../components/Photo'
import { Problem } from '../components/Problem'
import { TopBar } from '../components/TopBar'
import { itemById } from '../data/menu'
import { photos } from '../data/photos'
import { storeById } from '../data/stores'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder, type PlacedOrder, type Thumb } from '../state/context'
import { money } from '../state/pricing'
import { clock, deliveredAt, minutesTaken, stageAt } from '../state/tracking'
import { NotBuilt } from './NotBuilt'

/** The file draws the tags for a good order; the others answer the other thumb. */
const tagsFor: Record<Thumb, { question: string; tags: string[] }> = {
  up: {
    question: 'What stood out?',
    tags: ['Tasty', 'Good portion', 'Well packed', 'On time', 'Great value'],
  },
  down: {
    question: 'What went wrong?',
    tags: ['Not tasty', 'Small portion', 'Poorly packed', 'Late', 'Missing item'],
  },
}

const NOTE_MAX = 280

/** Rate order (`40006547:2105`). */
export function RateScreen() {
  const { orderId } = useParams()
  const order = useOrder().orders.find((o) => o.id === orderId)
  if (!order) return <NotBuilt />
  if (stageAt(order.placedAt, Date.now()) !== 'delivered')
    return <Navigate to={`/orders/${order.id}`} replace />
  return <RatePage key={order.id} order={order} />
}

function RatePage({ order }: { order: PlacedOrder }) {
  useTitle('Rate order')
  const { ratings, rate } = useOrder()
  const navigate = useNavigate()
  const back = backFrom(useLocation(), '/orders')
  const toast = useToast()
  const saved = ratings[order.id]
  const store = storeById(order.storeId)!

  const [thumb, setThumb] = useState<Thumb | undefined>(saved?.store)
  const [tags, setTags] = useState(saved?.tags ?? [])
  const [items, setItems] = useState<Record<string, Thumb | undefined>>(saved?.items ?? {})
  const [courier, setCourier] = useState<Thumb | undefined>(saved?.courier)
  const [note, setNote] = useState(saved?.note ?? '')
  const [tip, setTip] = useState('0')
  const [custom, setCustom] = useState(3)
  const [missing, setMissing] = useState(false)
  const storeThumbs = useRef<HTMLDivElement>(null)
  const [storeId, tagsId, itemsId, tipId, errorId] = [useId(), useId(), useId(), useId(), useId()]

  const extra = tip === 'custom' ? Math.round(custom * 100) : Number(tip) * 100
  const tooLong = [...note].length > NOTE_MAX
  const itemIds = [...new Set(order.lines.map((l) => l.itemId))]

  const submit = () => {
    if (!thumb) {
      setMissing(true)
      storeThumbs.current?.querySelector('button')?.focus()
      return
    }
    if (tooLong) return
    rate(order.id, {
      store: thumb,
      tags,
      items: Object.fromEntries(
        Object.entries(items).filter((entry): entry is [string, Thumb] => entry[1] !== undefined),
      ),
      courier,
      note: note.trim(),
      extraTip: (saved?.extraTip ?? 0) + extra,
    })
    navigate('/orders')
    toast.add({
      title: 'Thanks for rating your order',
      description: extra > 0 ? `${money(extra)} more is on its way to Marcus.` : undefined,
    })
  }

  return (
    <>
      <main className="flex flex-col gap-6 px-4 pt-2 pb-6">
        <TopBar
          title="Order delivered"
          to={back}
          back={back === '/orders' ? 'Close and go to Orders' : 'Close'}
          icon={X}
        />

        <div className="relative">
          <Photo src={photos.deliveredBox} className="h-45" />
          <Badge color="green" className="absolute top-3 left-3">
            Delivered {clock(deliveredAt(order.placedAt))}
          </Badge>
        </div>

        <section className="flex flex-col gap-3">
          <Heading level={2} size="lg" weight="bold" id={storeId}>
            How was {store.name}?
          </Heading>
          <div
            ref={storeThumbs}
            role="group"
            aria-labelledby={storeId}
            aria-describedby={missing ? errorId : undefined}
            className="flex gap-2 *:flex-1"
          >
            {(['up', 'down'] as const).map((t) => (
              <Button
                key={t}
                size="large"
                appearance={thumb === t ? 'primary' : 'secondary'}
                startIcon={t === 'up' ? ThumbsUp : ThumbsDown}
                aria-pressed={thumb === t}
                onClick={() => {
                  if (thumb !== t) setTags([])
                  setThumb(t)
                  setMissing(false)
                }}
              >
                {t === 'up' ? 'Good' : 'Not good'}
              </Button>
            ))}
          </div>
          {missing ? (
            <Problem id={errorId}>Choose Good or Not good to send your rating</Problem>
          ) : null}
          {thumb ? (
            <>
              <Heading level={3} size="base" weight="semibold" id={tagsId}>
                {tagsFor[thumb].question}
              </Heading>
              <div role="group" aria-labelledby={tagsId} className="flex flex-wrap gap-2">
                {tagsFor[thumb].tags.map((tag) => {
                  const on = tags.includes(tag)
                  return (
                    <Button
                      key={tag}
                      appearance={on ? 'primary' : 'secondary'}
                      aria-pressed={on}
                      onClick={() =>
                        setTags((now) => (on ? now.filter((t) => t !== tag) : [...now, tag]))
                      }
                    >
                      {tag}
                    </Button>
                  )
                })}
              </div>
            </>
          ) : null}
        </section>

        <section className="flex flex-col gap-3">
          <Heading level={2} size="lg" weight="bold" id={itemsId}>
            Rate your items
          </Heading>
          <ul aria-labelledby={itemsId} className="flex flex-col">
            {itemIds.map((id) => {
              const { name } = itemById(id)!
              return (
                <li
                  key={id}
                  className="flex items-center gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <span className="min-w-0 flex-1">{name}</span>
                  <Thumbs
                    of={name}
                    value={items[id]}
                    onChange={(next) => setItems((now) => ({ ...now, [id]: next }))}
                  />
                </li>
              )
            })}
          </ul>
        </section>

        <Card className="flex-row items-center gap-3">
          <Avatar size="large" src={marcus} alt="" />
          <div className="min-w-0 flex-1">
            <Text weight="semibold">Marcus B.</Text>
            <Text size="sm" color="subtle">
              Delivered in {minutesTaken(order.placedAt)} min
            </Text>
          </div>
          <Thumbs of="Marcus" size="large" value={courier} onChange={setCourier} />
        </Card>

        <section className="flex flex-col gap-2">
          <Heading level={2} size="lg" weight="bold" id={tipId}>
            Add to your tip
          </Heading>
          <SegmentedControl
            aria-labelledby={tipId}
            layout="fill"
            value={tip}
            onValueChange={(next) => setTip(String(next))}
          >
            <SegmentedControl.Item value="0">No change</SegmentedControl.Item>
            <SegmentedControl.Item value="1">+$1</SegmentedControl.Item>
            <SegmentedControl.Item value="2">+$2</SegmentedControl.Item>
            <SegmentedControl.Item value="custom">Custom</SegmentedControl.Item>
          </SegmentedControl>
          {tip === 'custom' ? (
            <NumberInput
              aria-label="Amount to add to your tip"
              min={0}
              max={500}
              step={1}
              value={custom}
              format={{ style: 'currency', currency: 'USD' }}
              onValueChange={(next) => setCustom(next ?? 0)}
            />
          ) : null}
          <Text size="sm" color="subtle">
            {tipNote(order.totals.tip, saved?.extraTip ?? 0, extra)}
          </Text>
        </section>

        <Field
          label="Anything else?"
          error={tooLong ? `Keep it to ${NOTE_MAX} characters` : undefined}
        >
          <TextArea
            rows={3}
            maxLength={NOTE_MAX}
            placeholder="Tell us more (optional)"
            value={note}
            onValueChange={setNote}
          />
        </Field>
      </main>

      <Footer className="flex-col gap-2">
        <Button size="large" onClick={submit}>
          Submit
        </Button>
        <Button size="large" appearance="ghost" render={<RouterLink to="/orders" />}>
          Skip
        </Button>
      </Footer>
    </>
  )
}

/** "You tipped $4.95 at checkout.", and what this would make it. */
function tipNote(tipped: number, addedSince: number, extra: number) {
  const now =
    tipped === 0
      ? 'You didn’t tip at checkout.'
      : addedSince > 0
        ? `You’ve tipped ${money(tipped)} so far.`
        : `You tipped ${money(tipped)} at checkout.`
  return extra > 0 ? `${now} This makes it ${money(tipped + extra)}.` : now
}

/** Up, down or neither: pressing the one that is on lets it go. */
function Thumbs({
  of,
  size,
  value,
  onChange,
}: {
  of: string
  size?: 'large'
  value: Thumb | undefined
  onChange: (next: Thumb | undefined) => void
}) {
  return (
    <div role="group" aria-label={`Rate ${of}`} className="flex shrink-0 gap-1.5">
      {(['up', 'down'] as const).map((t) => (
        <Button
          key={t}
          size={size}
          appearance={value === t ? 'primary' : 'secondary'}
          startIcon={t === 'up' ? ThumbsUp : ThumbsDown}
          aria-label={`${of} was ${t === 'up' ? 'good' : 'not good'}`}
          aria-pressed={value === t}
          onClick={() => onChange(value === t ? undefined : t)}
        />
      ))}
    </div>
  )
}
