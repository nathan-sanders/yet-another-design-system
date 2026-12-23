import { CreditCard, PiggyBank, Settings } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link as RouterLink, Navigate, useLocation } from 'react-router'

import {
  AlertDialog,
  Button,
  Card,
  Donut,
  Heading,
  Menu,
  Metric,
  MetricGrid,
  Text,
  useToast,
  VerticalBar,
} from 'yet-another-design-system'

import { DetailRow } from '../components/DetailRow'
import { PassParts } from '../components/PassParts'
import { TopBar } from '../components/TopBar'
import { backFrom, useNotBuilt, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import {
  monthName,
  monthRange,
  passDate,
  plans,
  renewsAt,
  savingsOf,
  statusLine,
  type Pass,
  type Savings,
} from '../state/pass'
import { money } from '../state/pricing'
import { Message } from './Message'

/** Yet Pass / Savings (`40006617:5678`). Somebody without it goes to Plans. */
export function SavingsScreen() {
  useTitle('Yet Pass')
  const { pass } = useOrder()
  return pass ? <SavingsPage pass={pass} /> : <Navigate to="/yet-pass" replace />
}

function SavingsPage({ pass }: { pass: Pass }) {
  const { orders, keepPass } = useOrder()
  const back = backFrom(useLocation(), '/account')
  const notBuilt = useNotBuilt()
  const toast = useToast()
  const [canceling, setCanceling] = useState(false)
  const now = Date.now()
  const savings = savingsOf(pass, orders, now)

  return (
    <main className="flex flex-1 flex-col gap-6 px-4 pt-2 pb-6">
      <TopBar title="Yet Pass" to={back} back={back === '/account' ? 'Back to Account' : 'Back'}>
        <Menu>
          <Menu.Trigger
            render={
              <Button
                appearance="ghost"
                size="large"
                startIcon={Settings}
                aria-label="Membership settings"
              />
            }
          />
          <Menu.Popup aria-label="Membership settings" align="end">
            <Menu.Group>
              {pass.endsAt === undefined ? (
                <Menu.Item destructive onClick={() => setCanceling(true)}>
                  Cancel membership
                </Menu.Item>
              ) : (
                <Menu.Item
                  onClick={() => {
                    keepPass()
                    toast.add({ title: 'You’re keeping Yet Pass' })
                  }}
                >
                  Keep Yet Pass
                </Menu.Item>
              )}
            </Menu.Group>
          </Menu.Popup>
        </Menu>
      </TopBar>

      <div>
        <Text size="4xl" weight="bold">
          {money(savings.total)}
        </Text>
        <Text color="subtle">saved with Yet Pass since {monthName(pass.since)}</Text>
      </div>

      {savings.orders > 0 ? (
        <Breakdown savings={savings} />
      ) : (
        <Message
          icon={PiggyBank}
          level={2}
          title="Nothing saved yet"
          body="Order over $12 from any store, and what you save adds up here."
        >
          <Button render={<RouterLink to="/home" />}>Find something to eat</Button>
        </Message>
      )}

      <section aria-labelledby="membership" className="flex flex-col gap-1">
        <Heading level={2} size="lg" weight="bold" id="membership">
          Membership
        </Heading>
        <ul>
          <DetailRow
            icon={CreditCard}
            title={`${plans[pass.plan].label} plan`}
            detail={statusLine(pass, now)}
            onClick={() => notBuilt('Changing your plan')}
          />
        </ul>
      </section>

      <CancelDialog pass={pass} open={canceling} onOpenChange={setCanceling} />
    </main>
  )
}

function Breakdown({ savings }: { savings: Savings }) {
  const parts = [
    { label: 'Delivery fees', cents: savings.delivery },
    { label: 'Service fees', cents: savings.service },
    { label: 'Member deals', cents: savings.deals },
  ]
  const metrics = [
    ['Orders with Pass', savings.orders],
    ['Avg saved per order', money(Math.round(savings.total / savings.orders))],
    ['Free deliveries', savings.freeDeliveries],
    ['Member deals used', savings.dealsUsed],
  ] as const
  const range = monthRange(savings.months)
  return (
    <div className="flex flex-col gap-3">
      <MetricGrid columns={2}>
        {/* A MetricCard has the canvas's color, and these sit on it. */}
        {metrics.map(([label, value]) => (
          <Card key={label}>
            <Metric label={<span className="whitespace-normal">{label}</span>} value={value} />
          </Card>
        ))}
      </MetricGrid>

      <Card className="gap-3">
        <div>
          <Heading level={2} size="lg" weight="bold">
            Savings by month
          </Heading>
          <Text size="sm" color="subtle">
            {range}
          </Text>
        </div>
        {/* The tooltip cannot write money (FINDINGS 83), so the name says dollars. */}
        <VerticalBar
          data={savings.months.map((m) => ({ month: m.label, saved: m.saved / 100 }))}
          xKey="month"
          series={[{ key: 'saved', label: 'Saved ($)' }]}
          label={`Dollars saved with Yet Pass each month, ${range}`}
          height={148}
          yLines={3}
          legend={false}
        />
      </Card>

      <Card className="gap-3">
        <Heading level={2} size="lg" weight="bold">
          Where it came from
        </Heading>
        <Donut
          data={parts.map((p) => ({ name: p.label, dollars: p.cents / 100 }))}
          nameKey="name"
          valueKey="dollars"
          label="Dollars saved with Yet Pass, by where they came from"
          height={256}
          center={<Metric label="Total saved" value={money(savings.total)} />}
          legend={false}
        />
        <PassParts parts={parts} />
      </Card>
    </div>
  )
}

/** Yet Pass / Cancel membership (`40006617:6503`). */
function CancelDialog({
  pass,
  open,
  onOpenChange,
}: {
  pass: Pass
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { cancelPass } = useOrder()
  const toast = useToast()
  const keep = useRef<HTMLButtonElement>(null)
  const until = passDate(pass.endsAt ?? renewsAt(pass, Date.now()))
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Popup width={370} initialFocus={keep}>
        <AlertDialog.Title>Cancel Yet Pass?</AlertDialog.Title>
        <AlertDialog.Description>
          You’ll keep your benefits until {until}. After that, delivery and service fees go back to
          the standard rates.
        </AlertDialog.Description>
        <div className="flex justify-end gap-2">
          <AlertDialog.Close
            render={
              <Button ref={keep} appearance="secondary">
                Keep Yet Pass
              </Button>
            }
          />
          <AlertDialog.Close
            render={
              <Button
                appearance="destructive"
                onClick={() => {
                  cancelPass()
                  toast.add({
                    title: 'Membership canceled',
                    description: `You have Yet Pass until ${until}.`,
                  })
                }}
              >
                Cancel membership
              </Button>
            }
          />
        </div>
      </AlertDialog.Popup>
    </AlertDialog>
  )
}
