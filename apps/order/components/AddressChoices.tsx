import { Navigation } from 'lucide-react'

import { Radio } from 'yet-another-design-system'

import { addressDetail, HERE, type Address } from '../data/addresses'
import { DetailRow } from './DetailRow'

/** The saved addresses, one of them chosen: on Addresses and in Home's Deliver to. */
export function AddressChoices({
  addresses,
  value,
  onChange,
  label,
}: {
  addresses: Address[]
  value: string
  onChange: (id: string) => void
  label: string
}) {
  return (
    <Radio.Group aria-label={label} value={value} onValueChange={(id) => onChange(String(id))}>
      {addresses.map((a) => (
        <Radio
          key={a.id}
          value={a.id}
          label={a.street}
          description={addressDetail(a)}
          inContainer
        />
      ))}
    </Radio.Group>
  )
}

/** Opens a new address with this one filled in. */
export function CurrentLocation({ back }: { back: string }) {
  return (
    <ul className="-my-3">
      <DetailRow
        icon={Navigation}
        title="Use current location"
        detail="Near W Fulton St"
        to={`/addresses?add=${encodeURIComponent(HERE)}`}
        back={back}
      />
    </ul>
  )
}
