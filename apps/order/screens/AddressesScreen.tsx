import { MapPin, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'

import { Autocomplete, Banner, Button, cn, Heading, useToast } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { AddressChoices, CurrentLocation } from '../components/AddressChoices'
import { AddressForm } from '../components/AddressForm'
import { DetailRow } from '../components/DetailRow'
import { Footer } from '../components/Footer'
import { Problem } from '../components/Problem'
import { Scroller } from '../components/Scroller'
import { Sheet } from '../components/Sheet'
import { Pin, StreetMap } from '../components/StreetMap'
import { TopBar } from '../components/TopBar'
import {
  addressDetail,
  addressIcon,
  findAddress,
  placeName,
  places,
  sameText,
  UNCLEAR,
  type Address,
} from '../data/addresses'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'

const suggested = places.map((p) => ({ value: p.street, label: placeName(p) }))

/**
 * Addresses (`40006548:2229`), and Out of range (`40006608:4025`) at
 * `?find=900 Marigold Way, Fox Hollow`. `?add=` and `?edit=<id>` open the form,
 * and `?manage` is what Edit turns on.
 */
export function AddressesScreen() {
  useTitle('Addresses')
  const location = useLocation()
  const navigate = useNavigate()
  const { add: addToast } = useToast()
  const back = backFrom(location, '/home')
  const { addresses, deliverTo, setDeliverTo, saveAddress, removeAddress } = useOrder()
  const [params, setParams] = useSearchParams()

  const find = params.get('find') ?? ''
  const tooFar = findAddress(find).kind === 'far'
  const managing = params.has('manage')
  const [query, setQuery] = useState(find)
  const [unclear, setUnclear] = useState(false)
  const [picked, setPicked] = useState(deliverTo.id)
  const chosen = addresses.find((a) => a.id === picked) ?? deliverTo

  /** Sets what is given, drops what is `null`, and leaves the rest. */
  const change = (next: Record<string, string | null>) =>
    setParams(
      (now) => {
        const params = new URLSearchParams(now)
        for (const [key, value] of Object.entries(next)) {
          if (value === null) params.delete(key)
          else params.set(key, value)
        }
        return params
      },
      { replace: true, preventScrollReset: true, state: location.state },
    )

  const choose = (id: string) => {
    setPicked(id)
    setQuery('')
    setUnclear(false)
    change({ find: null, add: null, edit: null })
  }

  const look = (text: string) => {
    const found = findAddress(text)
    setUnclear(found.kind === 'unclear')
    if (found.kind === 'far') change({ find: text.trim() })
    if (found.kind !== 'here') return
    const saved = addresses.find((a) => sameText(a.street, found.street))
    if (saved) choose(saved.id)
    else change({ find: null, add: text.trim() })
  }

  const remove = (address: Address) => {
    const index = addresses.indexOf(address)
    const wasDeliverTo = address.id === deliverTo.id
    removeAddress(address.id)
    change({ edit: null })
    addToast({
      title: 'Address removed',
      description: address.street,
      action: {
        label: 'Undo',
        onClick: () => {
          saveAddress(address, index)
          if (wasDeliverTo) setDeliverTo(address.id)
        },
      },
    })
  }

  const editing = addresses.find((a) => a.id === params.get('edit'))
  const adding = params.get('add')
  const target = editing ? { address: editing } : adding !== null ? { prefill: adding } : undefined
  // The sheet keeps what it held while it slides away.
  const [held, setHeld] = useState<{ address?: Address; prefill?: string }>(target ?? {})
  if (target && (target.address !== held.address || target.prefill !== held.prefill))
    setHeld(target)

  return (
    <>
      <main className="flex flex-1 flex-col gap-5 px-4 pt-2 pb-6">
        <TopBar title="Addresses" to={back} back="Close" icon={X} />

        <form
          role="search"
          className="flex flex-col gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            look(query)
          }}
        >
          <Autocomplete
            size="large"
            startIcon={null}
            aria-label="Search for an address"
            placeholder="Search for an address"
            items={suggested}
            emptyMessage="Press Enter to use what you typed"
            invalid={tooFar || unclear}
            value={query}
            onValueChange={(next, { reason }) => {
              setQuery(next)
              setUnclear(false)
              if (reason === 'item-press') look(next)
              else if (find) change({ find: null })
            }}
          />
          {/* Enter needs it: Autocomplete's own hidden input stops a form without one (FINDINGS 52). */}
          <button type="submit" hidden />
          {unclear ? <Problem id="address-problem">{UNCLEAR}</Problem> : null}
        </form>

        {tooFar ? (
          <Banner
            type="danger"
            title="We don’t deliver here yet"
            action={
              <Button
                size="small"
                appearance="overlay"
                render={<Link to="/pickup" state={{ back: `/addresses?${params}` }} />}
              >
                See pickup
              </Button>
            }
          >
            Try a different address, or switch to pickup.
          </Banner>
        ) : (
          <Scroller label="Labels" gap="gap-2">
            {addresses
              .filter((a) => a.label)
              .map((a) => (
                <li key={a.id} className="shrink-0">
                  <Button
                    appearance="secondary"
                    startIcon={addressIcon(a)}
                    onClick={() => choose(a.id)}
                  >
                    {a.label}
                  </Button>
                </li>
              ))}
            <li className="shrink-0">
              <Button
                appearance="secondary"
                startIcon={Plus}
                aria-haspopup="dialog"
                onClick={() => change({ edit: chosen.id })}
              >
                Add label
              </Button>
            </li>
          </Scroller>
        )}

        <StreetMap plan="addresses" className="h-32 shrink-0 rounded-container-inner">
          <Pin icon={MapPin} x={167} y={46} />
        </StreetMap>

        <CurrentLocation back={back} />

        <section aria-labelledby="saved" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <Heading level={2} size="lg" weight="bold" id="saved">
              Saved addresses
            </Heading>
            <button
              type="button"
              aria-label={managing ? 'Done editing addresses' : 'Edit addresses'}
              onClick={() => change({ manage: managing ? null : '1' })}
              className={cn(
                'cursor-pointer rounded-sm font-semibold text-(--order-offer)',
                ...focusRing,
              )}
            >
              {managing ? 'Done' : 'Edit'}
            </button>
          </div>
          {managing ? (
            <ul className="-my-2 flex flex-col">
              {addresses.map((a) => (
                <DetailRow
                  key={a.id}
                  icon={addressIcon(a)}
                  title={a.street}
                  detail={addressDetail(a)}
                  onClick={() => change({ edit: a.id })}
                />
              ))}
            </ul>
          ) : (
            <AddressChoices
              label="Saved addresses"
              addresses={addresses}
              value={chosen.id}
              onChange={choose}
            />
          )}
        </section>
      </main>

      <Footer className="flex-col gap-2">
        <Button
          size="large"
          disabled={tooFar}
          onClick={() => {
            setDeliverTo(chosen.id)
            navigate(back)
          }}
        >
          Deliver here
        </Button>
        <Button
          size="large"
          appearance="secondary"
          startIcon={Plus}
          aria-haspopup="dialog"
          onClick={() => change({ add: '' })}
        >
          Add a new address
        </Button>
      </Footer>

      <Sheet
        title={held.address ? 'Edit address' : 'New address'}
        open={target !== undefined}
        onOpenChange={(open) => {
          if (!open) change({ add: null, edit: null })
        }}
      >
        <AddressForm
          key={held.address?.id ?? `new ${held.prefill}`}
          address={held.address}
          prefill={held.prefill}
          saved={addresses}
          onSave={(address) => {
            saveAddress(address)
            choose(address.id)
          }}
          // There is always one to deliver to.
          onRemove={held.address && addresses.length > 1 ? () => remove(held.address!) : undefined}
        />
      </Sheet>
    </>
  )
}
