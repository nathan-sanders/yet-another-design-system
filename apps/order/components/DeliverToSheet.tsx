import { Plus } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from 'yet-another-design-system'

import { useOrder } from '../state/context'
import { AddressChoices, CurrentLocation } from './AddressChoices'
import { Sheet } from './Sheet'

/**
 * Home's Address sheet (`40006603:3155`). It has no button to confirm with, so
 * a choice counts at once, and the sheet stays for the arrow keys to move on.
 */
export function DeliverToSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { addresses, deliverTo, setDeliverTo } = useOrder()
  return (
    <Sheet title="Deliver to" open={open} onOpenChange={onOpenChange}>
      <div className="flex flex-col gap-4">
        <AddressChoices
          label="Deliver to"
          addresses={addresses}
          value={deliverTo.id}
          onChange={setDeliverTo}
        />
        <CurrentLocation back="/home" />
        <Button
          size="large"
          appearance="secondary"
          startIcon={Plus}
          render={<Link to="/addresses?add=" state={{ back: '/home' }} />}
        >
          Add a new address
        </Button>
      </div>
    </Sheet>
  )
}
