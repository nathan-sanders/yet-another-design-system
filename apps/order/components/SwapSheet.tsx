import { Badge, Button, Text } from 'yet-another-design-system'

import type { MenuItem } from '../data/types'
import { money } from '../state/pricing'
import type { questionOf, Swap } from '../state/swap'
import { COURIER } from '../state/tracking'
import { Photo } from './Photo'
import { Sheet } from './Sheet'

/** `_Substitution Row`. */
function Row({ item, badge, color }: { item: MenuItem; badge: string; color: 'red' | 'green' }) {
  return (
    <li className="flex items-center gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0">
      <Photo src={item.photo} className="size-14 shrink-0" />
      <div className="min-w-0 flex-1">
        <Text weight="semibold">{item.name}</Text>
        <Text size="sm" color="subtle">
          {money(item.price)} {item.unit}
        </Text>
      </div>
      <Badge color={color}>{badge}</Badge>
    </li>
  )
}

/** Order tracking / Substitution sheet (`40006610:4193`). */
export function SwapSheet({
  question,
  open,
  onOpenChange,
  onAnswer,
}: {
  question: NonNullable<ReturnType<typeof questionOf>>
  open: boolean
  onOpenChange: (open: boolean) => void
  onAnswer: (answer: NonNullable<Swap['answer']>) => void
}) {
  const { out, instead, more } = question
  return (
    <Sheet title="Review substitution" open={open} onOpenChange={onOpenChange}>
      <div className="flex flex-col gap-4">
        <Text color="subtle">
          {out.name} is out of stock. {COURIER} picked the closest match.
        </Text>
        <ul className="flex flex-col">
          <Row item={out} badge="Out of stock" color="red" />
          <Row item={instead} badge="Replacement" color="green" />
        </ul>
        <Text size="sm" color="subtle">
          You’ll pay {money(more)} more for this item.
        </Text>
        <div className="flex flex-col gap-2">
          <Button size="large" onClick={() => onAnswer('approved')}>
            Approve replacement
          </Button>
          <Button size="large" appearance="secondary" onClick={() => onAnswer('refunded')}>
            Refund this item
          </Button>
        </div>
      </div>
    </Sheet>
  )
}
