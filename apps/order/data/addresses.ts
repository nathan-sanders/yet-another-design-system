import { Briefcase, House, MapPin, type LucideIcon } from 'lucide-react'

export const dropOffs = ['Leave it at my door', 'Meet in the lobby', 'Hand it to me']

export interface Address {
  id: string
  street: string
  city: string
  /** Apartment, suite or floor. */
  unit?: string
  /** Home, Work, or a name of your own. */
  label?: string
  dropOff: string
}

/** The file's three (`40006548:2229`), with Home first. */
export const savedAddresses: [Address, ...Address[]] = [
  {
    id: 'penny-lane',
    street: '123 Penny Lane',
    city: 'Chicago, IL 60607',
    label: 'Home',
    dropOff: 'Leave it at my door',
  },
  {
    id: 'monroe',
    street: '200 W Monroe St',
    city: 'Chicago, IL 60606',
    label: 'Work',
    dropOff: 'Meet in the lobby',
  },
  {
    id: 'juniper',
    street: '48 Juniper Ct',
    city: 'Chicago, IL 60607',
    dropOff: 'Hand it to me',
  },
]

/** What the search suggests: a few made-up places, and the file's one that is too far. */
export const places = [
  { street: '410 N Canal St', city: 'Chicago, IL 60654' },
  { street: '912 W Fulton St', city: 'Chicago, IL 60607' },
  { street: '75 E Lake St', city: 'Chicago, IL 60601' },
  { street: '1550 N Damen Ave', city: 'Chicago, IL 60622' },
  { street: '900 Marigold Way', city: 'Fox Hollow' },
]

/** "Near W Fulton St". The demo never asks the browser where you are. */
export const HERE = '912 W Fulton St, Chicago'

const town = (city: string) => city.split(',')[0]!
export const placeName = (a: { street: string; city: string }) => `${a.street}, ${town(a.city)}`

export type Found =
  | { kind: 'here'; street: string; city: string }
  /** Somewhere Yet Order does not go. */
  | { kind: 'far' }
  /** Not an address yet. */
  | { kind: 'unclear' }

/** Reads a typed address. With no real map behind it, any numbered street in Chicago is one. */
export function findAddress(text: string): Found {
  const [first = '', ...rest] = text.split(',')
  const street = first.trim().replace(/\s+/g, ' ')
  const where = rest.join(',').trim()
  if (!/^\d+\w*\s.*[a-z]{2}/i.test(street)) return { kind: 'unclear' }
  const known = [...savedAddresses, ...places].find((p) => sameText(p.street, street))
  const city = where || known?.city || 'Chicago, IL'
  if (!/^chicago\b/i.test(city)) return { kind: 'far' }
  const zip = /\b\d{5}\b/.exec(city)?.[0]
  return {
    kind: 'here',
    street: known?.street ?? street,
    city: zip ? `Chicago, IL ${zip}` : (known?.city ?? 'Chicago, IL'),
  }
}

export const sameText = (a = '', b = '') => a.trim().toLowerCase() === b.trim().toLowerCase()

/** "Home · Apt 4 · Leave it at my door" */
export const addressDetail = (a: Address) =>
  [a.label, a.unit, a.dropOff].filter(Boolean).join(' · ')

export const addressIcon = (a: Address): LucideIcon =>
  sameText(a.label, 'Home') ? House : sameText(a.label, 'Work') ? Briefcase : MapPin

export interface Draft {
  address: string
  unit: string
  label: string
  dropOff: string
}

export const draftOf = (a: Address): Draft => ({
  address: placeName(a),
  unit: a.unit ?? '',
  label: a.label ?? '',
  dropOff: a.dropOff,
})

/** What is wrong with a draft, by field, or the address it makes. */
export function checkDraft(
  draft: Draft,
  id: string,
  saved: Address[],
): { address: Address } | { errors: { address?: string; label?: string } } {
  const others = saved.filter((a) => a.id !== id)
  const found = findAddress(draft.address)
  const label = draft.label.trim()
  const unit = draft.unit.trim()
  const errors: { address?: string; label?: string } = {}
  if (found.kind === 'unclear') errors.address = UNCLEAR
  else if (found.kind === 'far') errors.address = 'We don’t deliver here yet. Try another address.'
  else if (others.some((a) => sameText(a.street, found.street) && sameText(a.unit, unit)))
    errors.address = 'You already saved this address.'
  if (label && others.some((a) => sameText(a.label, label)))
    errors.label = `Another address is already called ${label}.`
  if (found.kind !== 'here' || errors.address || errors.label) return { errors }
  // The field shows only the town, so an address left alone keeps its ZIP code.
  const before = saved.find((a) => a.id === id)
  const city =
    before && sameText(before.street, found.street) && !/\d{5}/.test(found.city)
      ? before.city
      : found.city
  return {
    address: {
      id,
      street: found.street,
      city,
      unit: unit || undefined,
      label: label || undefined,
      dropOff: draft.dropOff,
    },
  }
}

export const UNCLEAR = 'Start with a street number, like 123 Penny Lane.'
