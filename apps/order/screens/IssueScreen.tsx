import { useId, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'

import {
  Button,
  Checkbox,
  Field,
  FileInput,
  Heading,
  Radio,
  Text,
  TextArea,
} from 'yet-another-design-system'

import { Footer } from '../components/Footer'
import { Problem } from '../components/Problem'
import { TopBar } from '../components/TopBar'
import { itemById } from '../data/menu'
import { storeById } from '../data/stores'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder, type PlacedOrder } from '../state/context'
import { countLabel, itemCount, linePrice, money } from '../state/pricing'
import { reasons, type Reason } from '../state/refunds'
import { dayLabel, deliveredAt, stageAt } from '../state/tracking'
import { NotBuilt } from './NotBuilt'

const NOTE_MAX = 280
const PHOTO_MAX = 10 * 1024 * 1024

/** Help / Report an issue (`40006624:6420`). */
export function IssueScreen() {
  const { orderId } = useParams()
  const { orders, reports } = useOrder()
  const order = orders.find((o) => o.id === orderId)
  if (!order) return <NotBuilt />
  if (stageAt(order.placedAt, Date.now()) !== 'delivered')
    return <Navigate to={`/orders/${order.id}`} replace />
  if (reports[order.id]?.refund) return <Navigate to={`/orders/${order.id}/refunded`} replace />
  return <IssuePage key={order.id} order={order} />
}

function IssuePage({ order }: { order: PlacedOrder }) {
  useTitle('Report an issue')
  const { reports, report } = useOrder()
  const navigate = useNavigate()
  const back = backFrom(useLocation(), `/orders/${order.id}/receipt`)
  const saved = reports[order.id]

  const [reason, setReason] = useState<Reason | undefined>(saved?.reason)
  const [lines, setLines] = useState(saved?.lines ?? [])
  const [note, setNote] = useState(saved?.note ?? '')
  const [photo, setPhoto] = useState<File[]>([])
  const [photoError, setPhotoError] = useState<string>()
  const [tried, setTried] = useState(false)
  const [reasonId, itemsId, reasonErrorId, itemsErrorId] = [useId(), useId(), useId(), useId()]
  const reasonBox = useRef<HTMLElement>(null)
  const itemsBox = useRef<HTMLElement>(null)

  const needsItems = reason !== 'late'
  const noReason = reason === undefined
  const noItems = needsItems && lines.length === 0
  const tooLong = [...note].length > NOTE_MAX

  const submit = () => {
    setTried(true)
    if (noReason || noItems) {
      const box = noReason ? reasonBox : itemsBox
      box.current?.querySelector<HTMLElement>('[role=radio], [role=checkbox]')?.focus()
      return
    }
    if (tooLong) return
    report(order.id, { reason, lines: needsItems ? lines : [], note: note.trim() })
    navigate(`/orders/${order.id}/refund`)
  }

  return (
    <>
      <main className="flex flex-col gap-5 px-4 pt-2 pb-6">
        <TopBar title="Report an issue" to={back} back="Back" />
        <div>
          <Text weight="semibold">{storeById(order.storeId)!.name}</Text>
          <Text size="sm" color="subtle">
            Delivered {dayLabel(deliveredAt(order.placedAt))} · {countLabel(itemCount(order.lines))}{' '}
            · {money(order.totals.total)}
          </Text>
        </div>

        <section ref={reasonBox} className="flex flex-col gap-3">
          <Heading level={2} size="lg" weight="bold" id={reasonId}>
            What went wrong?
          </Heading>
          <Radio.Group
            aria-labelledby={reasonId}
            aria-describedby={tried && noReason ? reasonErrorId : undefined}
            value={reason ?? ''}
            onValueChange={(next) => setReason(next as Reason)}
          >
            {reasons.map((r) => (
              <Radio key={r.id} value={r.id} label={r.label} inContainer />
            ))}
          </Radio.Group>
          {tried && noReason ? <Problem id={reasonErrorId}>Choose what went wrong</Problem> : null}
        </section>

        {needsItems ? (
          <section ref={itemsBox} className="flex flex-col gap-3">
            <Heading level={2} size="lg" weight="bold" id={itemsId}>
              Which items?
            </Heading>
            <Checkbox.Group
              aria-labelledby={itemsId}
              aria-describedby={tried && noItems ? itemsErrorId : undefined}
              value={lines}
              onValueChange={setLines}
            >
              {order.lines.map((l) => (
                <Checkbox
                  key={l.id}
                  name={l.id}
                  value={l.id}
                  label={`${l.quantity > 1 ? `${l.quantity}× ` : ''}${itemById(l.itemId)!.name}`}
                  description={money(linePrice(l))}
                  inContainer
                />
              ))}
            </Checkbox.Group>
            {tried && noItems ? (
              <Problem id={itemsErrorId}>Choose at least one item</Problem>
            ) : null}
          </section>
        ) : null}

        <Field
          label="Tell us more"
          description="Optional"
          error={tooLong ? `Keep it to ${NOTE_MAX} characters` : undefined}
        >
          <TextArea
            rows={3}
            maxLength={NOTE_MAX}
            placeholder="Anything that helps us sort this out"
            value={note}
            onValueChange={setNote}
          />
        </Field>

        <Field label="Photo" description="Optional" error={photoError}>
          <FileInput
            accept="image/*"
            maxSize={PHOTO_MAX}
            placeholder="Add a photo"
            value={photo}
            onValueChange={(files) => {
              setPhoto(files)
              setPhotoError(undefined)
            }}
            onFileReject={([first]) => setPhotoError(first?.message)}
          />
        </Field>
      </main>
      <Footer className="flex-col">
        <Button size="large" onClick={submit}>
          Continue
        </Button>
      </Footer>
    </>
  )
}
