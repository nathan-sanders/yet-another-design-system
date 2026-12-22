import { useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router'

import { Accordion, Button, Card, Heading, Input, Text } from 'yet-another-design-system'

import { Footer } from '../components/Footer'
import { TopBar } from '../components/TopBar'
import { storeById } from '../data/stores'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { countLabel, itemCount, money } from '../state/pricing'
import { dayLabel, stageAt } from '../state/tracking'
import { useNow } from '../state/useNow'

/** The file writes the first answer and closes the other three. */
const questions = [
  {
    id: 'where',
    question: 'Where is my order?',
    answer:
      'Open Orders to follow it live. If it’s running late, we update the arrival time and let you know.',
  },
  {
    id: 'missing',
    question: 'Something is missing or wrong',
    answer:
      'Open the order’s receipt and choose Report an issue. Tell us which items, and we’ll refund them.',
  },
  {
    id: 'refunds',
    question: 'How do refunds work?',
    answer:
      'You choose where the money goes: back to how you paid in 3–5 business days, or to Yet Order credit, which is ready for your next order.',
  },
  {
    id: 'change',
    question: 'Change or cancel an order',
    answer:
      'An order can’t be changed once the store has started on it. If something isn’t right when it arrives, report it and we’ll refund it.',
  },
]

/** Help / Help center (`40006624:6175`). */
export function HelpScreen() {
  useTitle('Help')
  const back = backFrom(useLocation(), '/account')
  const [query, setQuery] = useState('')
  const words = query.trim().toLowerCase()
  const found = questions.filter((q) => `${q.question} ${q.answer}`.toLowerCase().includes(words))

  return (
    <>
      <main className="flex flex-1 flex-col gap-5 px-4 pt-2 pb-6">
        <TopBar title="Help" to={back} back="Back" />
        <Input
          size="large"
          type="search"
          aria-label="Search help"
          placeholder="Search help"
          value={query}
          onValueChange={setQuery}
        />
        {words ? null : <LastOrder />}
        <section aria-labelledby="questions" className="flex flex-col gap-3">
          <Heading level={2} size="lg" weight="bold" id="questions">
            Common questions
          </Heading>
          <div role="status" className={found.length > 0 ? 'sr-only' : undefined}>
            {words ? (
              <Text color="subtle">
                {found.length > 0
                  ? `${found.length} found`
                  : `Nothing found for “${query.trim()}”. Try other words, or ask Yak.`}
              </Text>
            ) : null}
          </div>
          {found.length > 0 ? (
            <Accordion headingLevel={3} defaultValue={['where']}>
              {found.map((q) => (
                <Accordion.Item key={q.id} value={q.id}>
                  <Accordion.Trigger>{q.question}</Accordion.Trigger>
                  <Accordion.Panel>
                    <Text color="subtle">{q.answer}</Text>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          ) : null}
        </section>
      </main>
      <Footer className="flex-col">
        <Button
          size="large"
          appearance="secondary"
          render={<RouterLink to="/yak" state={{ back: '/help' }} />}
        >
          Chat with Yak
        </Button>
      </Footer>
    </>
  )
}

function LastOrder() {
  const { orders, reports } = useOrder()
  const order = orders[0]!
  const now = useNow(stageAt(order.placedAt, Date.now()) !== 'delivered')
  const live = stageAt(order.placedAt, now) !== 'delivered'
  const refunded = reports[order.id]?.refund !== undefined
  return (
    <section aria-labelledby="last-order" className="flex flex-col gap-3">
      <Heading level={2} size="lg" weight="bold" id="last-order">
        Your last order
      </Heading>
      <Card className="flex-row items-center gap-3">
        <div className="min-w-0 flex-1">
          <Text weight="semibold">{storeById(order.storeId)!.name}</Text>
          <Text size="sm" color="subtle">
            {dayLabel(order.placedAt)} · {countLabel(itemCount(order.lines))} ·{' '}
            {money(order.totals.total)}
          </Text>
        </div>
        {/* An order still on its way has nothing to report yet. */}
        <Button
          appearance="secondary"
          render={
            <RouterLink
              to={live ? `/orders/${order.id}` : `/orders/${order.id}/issue`}
              state={{ back: '/help' }}
            />
          }
        >
          {live ? 'Track order' : refunded ? 'View refund' : 'Get help'}
        </Button>
      </Card>
    </section>
  )
}
