import { Link as RouterLink } from 'react-router'

import { Badge, Button, Card, cn, Questionnaire, Text } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { AddButton } from '../components/ItemCard'
import { Photo } from '../components/Photo'
import { itemById } from '../data/menu'
import { storeById } from '../data/stores'
import { useOrder } from '../state/context'
import { countLabel, itemCount, money } from '../state/pricing'
import { dayLabel, stageAt, stageInfo } from '../state/tracking'
import { useNow } from '../state/useNow'
import { useReorder } from '../state/useReorder'
import { useYakChat, type Turn } from './chat'
import { badgeOf, questions, storeOfDish, type Reply, type Wants } from './replies'

/** The dishes, each with its own plus. */
export function DishCard({ ids, wants }: { ids: string[]; wants: Wants }) {
  return (
    <Card>
      <ul className="flex flex-col">
        {ids.map((id) => (
          <DishRow key={id} id={id} badge={badgeOf(id, wants)} />
        ))}
      </ul>
    </Card>
  )
}

function DishRow({ id, badge }: { id: string; badge?: string }) {
  const item = itemById(id)!
  const store = storeOfDish(item)
  return (
    <li className="flex items-center gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0">
      <Photo src={item.photo} className="size-14 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
        {/* Only Protein Plates' dishes have a page to go to. */}
        {item.section ? (
          <RouterLink
            to={`/item/${item.id}`}
            className={cn('rounded-sm text-base font-semibold hover:underline', ...focusRing)}
          >
            {item.name}
          </RouterLink>
        ) : (
          <Text weight="semibold">{item.name}</Text>
        )}
        <Text size="sm" color="subtle">
          {store.name} · {store.minutes} min
        </Text>
        <div className="flex items-center gap-1.5">
          <Text size="sm">{money(item.price)}</Text>
          {badge ? <Badge color="green">{badge}</Badge> : null}
        </div>
      </div>
      <AddButton item={item} />
    </li>
  )
}

/** The two questions, and what was said once they are answered. */
export function NarrowCard({ turn }: { turn: Turn }) {
  const { answer } = useYakChat()
  if (turn.answers) return <Questionnaire.Recap items={questions} answers={turn.answers} />
  return (
    <Card>
      {/* No letter keys: the file draws none, and a phone has no keyboard for them. */}
      <Questionnaire shortcuts="none" onAnswers={(answers) => answer(turn.id, answers)}>
        {questions.map((q) => (
          <Questionnaire.Item
            key={q.name}
            name={q.name}
            required
            prompt={q.prompt}
            description={q.description}
          >
            {q.choices.map((c) => (
              <Questionnaire.Choice key={c.value} value={c.value} label={c.label} />
            ))}
            {q.input ? <Questionnaire.Input {...q.input} /> : null}
          </Questionnaire.Item>
        ))}
        <Questionnaire.Actions />
      </Questionnaire>
    </Card>
  )
}

const actions = {
  track: { label: 'Track order', path: '' },
  receipt: { label: 'View receipt', path: '/receipt' },
  report: { label: 'Report an issue', path: '/issue' },
  refund: { label: 'View refund', path: '/refunded' },
} as const

/** An order Yak is talking about. Its badge keeps up with it. */
export function OrderCard({ order: { id, action } }: { order: NonNullable<Reply['order']> }) {
  const order = useOrder().orders.find((o) => o.id === id)
  const reorder = useReorder()
  const now = useNow(order !== undefined && stageAt(order.placedAt, Date.now()) !== 'delivered')
  if (!order) return null
  const stage = stageInfo[stageAt(order.placedAt, now)]
  return (
    <Card>
      <div className="flex flex-col items-start gap-3">
        <div className="flex w-full items-center gap-3">
          <div className="min-w-0 flex-1">
            <Text weight="semibold">{storeById(order.storeId)!.name}</Text>
            <Text size="sm" color="subtle">
              {dayLabel(order.placedAt)} · {countLabel(itemCount(order.lines))} ·{' '}
              {money(order.totals.total)}
            </Text>
          </div>
          <Badge color={stage.color}>{stage.label}</Badge>
        </div>
        {action === 'reorder' ? (
          <Button appearance="secondary" onClick={() => reorder(order)}>
            Reorder
          </Button>
        ) : (
          <Button
            appearance="secondary"
            render={
              <RouterLink to={`/orders/${id}${actions[action].path}`} state={{ back: '/yak' }} />
            }
          >
            {actions[action].label}
          </Button>
        )}
      </div>
    </Card>
  )
}
