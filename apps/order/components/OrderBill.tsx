import { CreditCard, Undo2, Users } from 'lucide-react'

import { Divider, Heading, Text } from 'yet-another-design-system'

import { addressIcon, savedAddresses } from '../data/addresses'
import { itemById } from '../data/menu'
import { useOrder, type PlacedOrder } from '../state/context'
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
  const refund = useOrder().reports[order.id]?.refund
  // An order from before addresses could change went to the only one there was.
  const address = order.address ?? savedAddresses[0]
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
        {order.group ? (
          <DetailRow
            icon={Users}
            title="Group order"
            detail={
              order.group.split === 'host'
                ? 'You paid for everyone'
                : order.group.shares.map((s) => `${s.name} ${money(s.pays)}`).join(' · ')
            }
          />
        ) : null}
        {refund ? (
          <DetailRow
            icon={Undo2}
            title="Refund"
            detail={refund.to === 'credit' ? 'Yet Order credit' : order.payment}
            value={money(refund.amount)}
          />
        ) : null}
        <DetailRow
          icon={addressIcon(address)}
          title={address.street}
          detail={[address.unit, address.dropOff].filter(Boolean).join(' · ')}
        />
      </ul>
    </>
  )
}
