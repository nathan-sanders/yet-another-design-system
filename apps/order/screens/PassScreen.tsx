import { Bike, Receipt, Tag, type LucideIcon } from 'lucide-react'
import { useId, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'

import {
  Button,
  Card,
  Heading,
  Icon,
  Radio,
  StackedBar,
  Text,
  useToast,
} from 'yet-another-design-system'

import { Footer } from '../components/Footer'
import { PassParts } from '../components/PassParts'
import { TopBar } from '../components/TopBar'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { passDate, plans, trialEnd, wouldHaveSaved, type PlanId } from '../state/pass'
import { countOrders, money } from '../state/pricing'

const benefits: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Bike, title: '$0 delivery fee', detail: 'On orders over $12, from every store.' },
  { icon: Receipt, title: 'Lower service fees', detail: 'Reduced on every eligible order.' },
  { icon: Tag, title: 'Member-only deals', detail: 'New offers from stores each week.' },
]

/** Yet Pass / Plans (`40006617:5265`). A member has Savings instead. */
export function PassScreen() {
  useTitle('Yet Pass')
  const { orders, pass, join } = useOrder()
  const location = useLocation()
  const back = backFrom(location, '/account')
  const navigate = useNavigate()
  const toast = useToast()
  const planId = useId()
  const [plan, setPlan] = useState<PlanId>('annual')

  if (pass) return <Navigate to="/yet-pass/savings" replace state={location.state} />

  const missed = wouldHaveSaved(orders)
  const parts = [
    { label: 'Delivery fees', cents: missed.delivery },
    { label: 'Service fees', cents: missed.service },
  ]
  const start = () => {
    join(plan)
    navigate('/yet-pass/savings', { replace: true, state: location.state })
    toast.add({
      title: 'Welcome to Yet Pass',
      description: `It’s free until ${passDate(trialEnd(Date.now()))}.`,
    })
  }

  return (
    <>
      <main className="flex flex-col gap-6 px-4 pt-2 pb-6">
        <TopBar
          title="Yet Pass"
          to={back}
          back={back === '/account' ? 'Back to Account' : 'Back'}
        />

        <Card emphasis="accent" className="gap-1">
          <Heading level={2} size="2xl" weight="bold" color="inherit">
            Yet Pass
          </Heading>
          <Text color="inherit">
            $0 delivery fees and lower service fees, at every store on Yet Order.
          </Text>
        </Card>

        <ul aria-label="Benefits" className="flex flex-col gap-4">
          {benefits.map(({ icon, title, detail }) => (
            <li key={title} className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-surface-border bg-surface-background-primary">
                <Icon icon={icon} size="large" />
              </span>
              <div>
                <Text weight="semibold">{title}</Text>
                <Text size="sm" color="subtle">
                  {detail}
                </Text>
              </div>
            </li>
          ))}
        </ul>

        {missed.total > 0 ? (
          <Card className="gap-3">
            <div>
              <Heading level={2} size="lg" weight="bold">
                You’d have saved {money(missed.total)}
              </Heading>
              <Text size="sm" color="subtle">
                on your last {countOrders(missed.orders)}
              </Text>
            </div>
            <StackedBar
              decorative
              segments={parts.map((p) => ({ label: p.label, value: p.cents }))}
            />
            <PassParts parts={parts} />
          </Card>
        ) : null}

        <section className="flex flex-col gap-3">
          <Heading level={2} size="lg" weight="bold" id={planId}>
            Choose a plan
          </Heading>
          <Radio.Group
            aria-labelledby={planId}
            value={plan}
            onValueChange={(next) => setPlan(next as PlanId)}
          >
            {Object.entries(plans).map(([id, p]) => (
              <Radio key={id} value={id} label={p.label} description={p.detail} inContainer />
            ))}
          </Radio.Group>
        </section>
      </main>

      <Footer className="flex-col gap-2">
        <Button size="large" onClick={start}>
          Start 30-day free trial
        </Button>
        <Text size="sm" color="subtle" className="text-center" role="status">
          Then {plans[plan].price}. Cancel anytime.
        </Text>
      </Footer>
    </>
  )
}
