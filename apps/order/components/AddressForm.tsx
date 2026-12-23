import { useRef, useState, type FormEvent } from 'react'

import { Button, Field, Input, Radio } from 'yet-another-design-system'

import {
  checkDraft,
  draftOf,
  dropOffs,
  findAddress,
  sameText,
  type Address,
  type Draft,
} from '../data/addresses'

/** A new address, or a saved one. Not drawn in the file; its words are the file's. */
export function AddressForm({
  address,
  prefill = '',
  saved,
  onSave,
  onKnown,
  onRemove,
}: {
  address?: Address
  /** A new one's street, when it was searched for. */
  prefill?: string
  saved: Address[]
  onSave: (address: Address) => void
  /** Takes a saved one that was typed again, which is a mistake otherwise. */
  onKnown?: (address: Address) => void
  onRemove?: () => void
}) {
  const [draft, setDraft] = useState<Draft>(
    address ? draftOf(address) : { address: prefill, unit: '', label: '', dropOff: dropOffs[0]! },
  )
  const [errors, setErrors] = useState<{ address?: string; label?: string }>({})
  const streetRef = useRef<HTMLInputElement>(null)
  const labelRef = useRef<HTMLInputElement>(null)

  const set = (next: Partial<Draft>) => {
    setDraft((now) => ({ ...now, ...next }))
    // A message goes as soon as its field changes, and comes back on Save if it has to.
    setErrors((now) => ({
      address: 'address' in next || 'unit' in next ? undefined : now.address,
      label: 'label' in next ? undefined : now.label,
    }))
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const found = onKnown && findAddress(draft.address)
    const known =
      found?.kind === 'here' &&
      saved.find((a) => sameText(a.street, found.street) && sameText(a.unit, draft.unit))
    if (known) return onKnown?.(known)
    const result = checkDraft(draft, address?.id ?? Date.now().toString(36), saved)
    if ('address' in result) return onSave(result.address)
    setErrors(result.errors)
    ;(result.errors.address ? streetRef : labelRef).current?.focus()
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <Field label="Address" error={errors.address}>
        <Input
          ref={streetRef}
          size="large"
          autoComplete="off"
          value={draft.address}
          onValueChange={(next) => set({ address: next })}
        />
      </Field>
      <Field label="Apartment, suite or floor" description="Optional">
        <Input
          size="large"
          autoComplete="off"
          value={draft.unit}
          onValueChange={(unit) => set({ unit })}
        />
      </Field>
      <Field
        label="Label"
        description="Optional. Home, Work or a name of your own"
        error={errors.label}
      >
        <Input
          ref={labelRef}
          size="large"
          autoComplete="off"
          maxLength={24}
          value={draft.label}
          onValueChange={(label) => set({ label })}
        />
      </Field>
      <Field label="Drop-off">
        <Radio.Group
          value={draft.dropOff}
          onValueChange={(dropOff) => set({ dropOff: String(dropOff) })}
        >
          {dropOffs.map((d) => (
            <Radio key={d} value={d} label={d} />
          ))}
        </Radio.Group>
      </Field>
      <div className="flex gap-2">
        {onRemove ? (
          <Button size="large" appearance="secondary" onClick={onRemove}>
            Remove
          </Button>
        ) : null}
        <Button size="large" type="submit" className="flex-1">
          Save address
        </Button>
      </div>
    </form>
  )
}
