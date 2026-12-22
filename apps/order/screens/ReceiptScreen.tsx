import { Link as RouterLink, useParams } from 'react-router'

import { Badge, Button, Heading, Text } from 'yet-another-design-system'

import { Footer } from '../components/Footer'
import { OrderBill } from '../components/OrderBill'
import { TopBar } from '../components/TopBar'
import { storeById } from '../data/stores'
import { useTitle } from '../shell/hooks'
import { useOrder, type PlacedOrder } from '../state/context'
import { clock, dayLabel, deliveredAt, stageAt, stageInfo } from '../state/tracking'
import { useNow } from '../state/useNow'
import { useReorder } from '../state/useReorder'
import { NotBuilt } from './NotBuilt'

/** Orders / Receipt (`40006624:6000`). */
export function ReceiptScreen() {
  const { orderId } = useParams()
  const order = useOrder().orders.find((o) => o.id === orderId)
  return order ? <ReceiptPage order={order} /> : <NotBuilt />
}

function ReceiptPage({ order }: { order: PlacedOrder }) {
  useTitle('Receipt')
  const reorder = useReorder()
  const store = storeById(order.storeId)!
  const now = useNow(stageAt(order.placedAt, Date.now()) !== 'delivered')
  const stage = stageAt(order.placedAt, now)
  const refunded = useOrder().reports[order.id]?.refund !== undefined
  const at = stage === 'delivered' ? deliveredAt(order.placedAt) : order.placedAt

  return (
    <>
      <main className="flex flex-col gap-5 px-4 pt-2 pb-6">
        <TopBar title="Receipt" to="/orders" back="Back to Orders" />
        <div className="flex flex-col gap-1">
          <Heading level={2} size="2xl" weight="bold">
            {store.name}
          </Heading>
          <div className="flex items-center gap-2">
            <Badge color={stageInfo[stage].color}>{stageInfo[stage].label}</Badge>
            <Text size="sm" color="subtle">
              {stage === 'delivered' ? '' : 'Ordered '}
              {dayLabel(at)} · {clock(at)}
            </Text>
          </div>
        </div>
        <section className="flex flex-col gap-3">
          <OrderBill order={order} heading="Items" />
        </section>
      </main>

      <Footer className="flex-col gap-2">
        <Button size="large" onClick={() => reorder(order)}>
          Reorder
        </Button>
        <Button
          size="large"
          appearance="secondary"
          render={
            <RouterLink
              to={stage === 'delivered' ? `/orders/${order.id}/issue` : '/help'}
              state={{ back: `/orders/${order.id}/receipt` }}
            />
          }
        >
          {stage !== 'delivered' ? 'Get help' : refunded ? 'View refund' : 'Report an issue'}
        </Button>
      </Footer>
    </>
  )
}
