import { ArrowLeft, CircleCheck } from 'lucide-react'
import { useId, useState } from 'react'
import { Link as RouterLink, Navigate, useLocation, useNavigate, useParams } from 'react-router'

import { Button, Card, Heading, Radio, Text } from 'yet-another-design-system'

import { Footer } from '../components/Footer'
import { TopBar } from '../components/TopBar'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder, type PlacedOrder } from '../state/context'
import { money } from '../state/pricing'
import { apology, reasons, refundRows, type Report } from '../state/refunds'
import { Message } from './Message'
import { NotBuilt } from './NotBuilt'

function useReport() {
  const { orderId } = useParams()
  const { orders, reports } = useOrder()
  const order = orders.find((o) => o.id === orderId)
  return { order, report: order && reports[order.id] }
}

/** Help / Choose a refund (`40006624:6634`). It needs a report to go on. */
export function RefundScreen() {
  const { order, report } = useReport()
  if (!order) return <NotBuilt />
  if (!report) return <Navigate to={`/orders/${order.id}/issue`} replace />
  if (report.refund) return <Navigate to={`/orders/${order.id}/refunded`} replace />
  return <RefundPage order={order} report={report} />
}

function RefundPage({ order, report }: { order: PlacedOrder; report: Report }) {
  useTitle('Refund')
  const { report: save } = useOrder()
  const navigate = useNavigate()
  const id = useId()
  const reason = reasons.find((r) => r.id === report.reason)!
  const rows = refundRows(order, report)
  const amount = rows.reduce((sum, r) => sum + r.amount, 0)
  // An order credit paid for can owe back more than the card was ever charged.
  const pastCharge = amount > order.totals.total
  const [to, setTo] = useState<'payment' | 'credit'>(pastCharge ? 'credit' : 'payment')

  const submit = () => {
    save(order.id, { ...report, refund: { to, amount, at: Date.now() } })
    navigate(`/orders/${order.id}/refunded`, { replace: true })
  }

  return (
    <>
      <main className="flex flex-col gap-5 px-4 pt-2 pb-6">
        <TopBar title="Refund" to={`/orders/${order.id}/issue`} back="Back to Report an issue" />
        <div className="flex flex-col gap-1">
          <Heading level={2} size="2xl" weight="bold">
            {apology(order, report)}
          </Heading>
          <Text color="subtle">
            We’ll refund {reason.what[rows.length === 1 ? 0 : 1]}. Choose where the money goes.
          </Text>
        </div>

        <Card>
          <ul className="flex flex-col">
            {rows.map((r) => (
              <li
                key={r.id}
                className="flex items-center gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <Text weight="semibold">{r.name}</Text>
                  <Text size="sm" color="subtle">
                    {reason.detail}
                  </Text>
                </div>
                <Text weight="semibold">{money(r.amount)}</Text>
              </li>
            ))}
          </ul>
        </Card>

        <section className="flex flex-col gap-3">
          <Heading level={2} size="lg" weight="bold" id={id}>
            Refund to
          </Heading>
          <Radio.Group
            aria-labelledby={id}
            value={to}
            onValueChange={(next) => setTo(next as typeof to)}
          >
            <Radio
              value="payment"
              label={order.payment}
              description={
                pastCharge
                  ? `Only ${money(order.totals.total)} of this order was paid this way`
                  : 'Back on your card in 3–5 business days'
              }
              disabled={pastCharge}
              inContainer
            />
            <Radio
              value="credit"
              label="Yet Order credit"
              description="Ready to use on your next order"
              inContainer
            />
          </Radio.Group>
        </section>
      </main>
      <Footer className="flex-col">
        <Button size="large" onClick={submit}>
          Refund {money(amount)}
        </Button>
      </Footer>
    </>
  )
}

/** Help / Refund confirmed (`40006624:6783`). The file draws the card's; credit has its own words. */
export function RefundedScreen() {
  const { order, report } = useReport()
  const credit = report?.refund?.to === 'credit'
  const title = credit ? 'Credit added' : 'Refund on the way'
  useTitle(title)
  const back = backFrom(useLocation(), `/orders/${order?.id}/receipt`)
  if (!order) return <NotBuilt />
  if (!report?.refund) return <Navigate to={`/orders/${order.id}/issue`} replace />
  const amount = money(report.refund.amount)

  return (
    <main className="flex flex-1 flex-col">
      <div className="px-4 pt-2">
        <Button
          appearance="ghost"
          size="large"
          startIcon={ArrowLeft}
          aria-label={back.endsWith('/receipt') ? 'Go to the receipt' : 'Back'}
          render={<RouterLink to={back} />}
        />
      </div>
      <Message
        icon={CircleCheck}
        title={title}
        body={
          credit
            ? `${amount} of Yet Order credit is ready to use on your next order.`
            : `${amount} is going back to ${order.payment}. It usually takes 3–5 business days.`
        }
      >
        <Button size="large" render={<RouterLink to="/orders" />}>
          Done
        </Button>
      </Message>
    </main>
  )
}
