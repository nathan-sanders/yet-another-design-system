import type { ReactNode } from 'react'

import { cn } from 'yet-another-design-system'

import { money, type Totals } from '../state/pricing'

function Row({ label, value, strong }: { label: ReactNode; value: string; strong?: boolean }) {
  return (
    <div className={cn('flex justify-between gap-4', strong && 'text-lg font-semibold')}>
      <dt className={strong ? undefined : 'text-content-subtle'}>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

/** The bill, on Checkout and again on the placed order. */
export function Summary({ totals, showTotal }: { totals: Totals; showTotal?: boolean }) {
  return (
    <dl className="flex flex-col gap-2">
      <Row label="Subtotal" value={money(totals.subtotal)} />
      <Row label="Delivery fee" value={money(totals.deliveryFee)} />
      <Row label="Service fee" value={money(totals.serviceFee)} />
      {totals.smallOrderFee > 0 ? (
        <Row label="Small order fee" value={money(totals.smallOrderFee)} />
      ) : null}
      <Row label="Tax" value={money(totals.tax)} />
      <Row label="Tip" value={money(totals.tip)} />
      {totals.credit ? <Row label="Yet Order credit" value={`−${money(totals.credit)}`} /> : null}
      {showTotal ? <Row label="Total" value={money(totals.total)} strong /> : null}
    </dl>
  )
}
