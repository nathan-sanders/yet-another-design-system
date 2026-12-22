import { CreditCard, House } from 'lucide-react'

import { Divider, Heading, Text } from 'yet-another-design-system'

import { itemById } from '../data/menu'
import type { PlacedOrder } from '../state/context'
import { countLabel, itemCount, linePrice, money } from '../state/pricing'
import { DetailRow } from './DetailRow'
import { Summary } from './Summary'

/** What was ordered and what it cost: Order tracking's details, and the whole of a receipt. */
export function OrderBill({
  order,
  heading,
  headingId,
}: {
  order: PlacedOrder
  heading: string
  headingId?: string
}) {
  return (
    <>
      <div className="flex items-center justify-between">
        <Heading level={2} size="lg" weight="semibold" id={headingId}>
          {heading}
        </Heading>
        <Text color="subtle">{countLabel(itemCount(order.lines))}</Text>
      </div>
      <ul className="flex flex-col gap-2">
        {order.lines.map((line) => (
          <li key={line.id} className="flex justify-between gap-4">
            <span>
              {line.quantity}× {itemById(line.itemId)!.name}
            </span>
            <span>{money(linePrice(line))}</span>
          </li>
        ))}
      </ul>
      <Divider />
      <Summary totals={order.totals} showTotal />
      <Divider />
      <ul className="flex flex-col">
        <DetailRow
          icon={CreditCard}
          title="Payment"
          detail={order.payment}
          value={money(order.totals.total)}
        />
        <DetailRow icon={House} title="123 Penny Lane" detail="Leave it at my door" />
      </ul>
    </>
  )
}
