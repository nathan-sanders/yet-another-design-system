import { Link as RouterLink, useParams } from 'react-router'

import { Card, Text } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { OrderProgress } from '../components/OrderProgress'
import { clock } from '../data/schedule'
import { storeById } from '../data/stores'
import { useTitle } from '../shell/hooks'
import type { PlacedOrder } from '../state/context'
import { countLabel, itemCount } from '../state/pricing'
import { arrivalOf, statusOf } from '../state/status'
import { stageAt, stageInfo } from '../state/tracking'
import { useNow } from '../state/useNow'
import { useOrderAt } from '../state/useOrderAt'
import { NotFound } from './NotFound'

const date = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

/** Order tracking / Lock screen Live Activity (`40006625:6808`). A press on it opens the order. */
export function LockScreen() {
  const { order } = useOrderAt(useParams().orderId)
  return order ? <Lock order={order} /> : <NotFound />
}

function Lock({ order }: { order: PlacedOrder }) {
  useTitle('Lock screen')
  const now = useNow(true)
  const stage = stageAt(order, now)
  const [lead, time] = arrivalOf(order, stage)

  return (
    <main className="flex flex-1 flex-col px-4 pt-8 pb-7">
      <h1 className="sr-only">Lock screen</h1>
      <div className="text-center">
        <p className="text-lg font-semibold">{date.format(now)}</p>
        <p className="text-6xl font-bold">{clock(now).replace(/ [AP]M$/, '')}</p>
      </div>
      <Card floating className="relative mt-auto gap-3">
        <div className="flex gap-3">
          <div className="min-w-0 flex-1">
            <RouterLink
              to={`/orders/${order.id}`}
              className={[
                'rounded-sm font-semibold after:absolute after:inset-0',
                ...focusRing,
              ].join(' ')}
            >
              {statusOf(order, stage).title}
            </RouterLink>
            <Text size="sm" color="subtle">
              {storeById(order.storeId)!.name} · {countLabel(itemCount(order.lines))}
            </Text>
          </div>
          {/* The label is under the time, and read before it. */}
          <div className="flex flex-col-reverse justify-end text-right">
            <Text size="sm" color="subtle">
              {lead}
            </Text>
            <Text weight="semibold">{time}</Text>
          </div>
        </div>
        <OrderProgress done={stageInfo[stage].step} />
      </Card>
    </main>
  )
}
