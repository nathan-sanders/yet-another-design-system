import { itemById } from '../data/menu'
import { PROTEIN_PLATES, storeById } from '../data/stores'
import type { Cents, MenuItem, Nutrition, Option, Store } from '../data/types'

/** Which options are picked, by group. */
export type Choices = Record<string, string[]>

/** One row of the cart. The same item with other choices is another row. */
export interface CartLine {
  id: string
  itemId: string
  quantity: number
  choices: Choices
  /** Ounces, for an item with the Portion slider. */
  portion?: number
  instructions?: string
}

export type Tip = { kind: 'percent'; percent: number } | { kind: 'custom'; amount: Cents }

/** The Portion slider's range (`40006473:2002`). */
export const PORTION = { min: 4, regular: 6, max: 10 }

/**
 * The rates behind the file's numbers: a $33.00 cart pays $1.95 service, $3.38
 * tax and a 15% tip of $4.95, for $44.27. The Pricing and fees sheet
 * (`40006602:2467`) states the 5.9%, the $2.00 and the $12; the tax is
 * Chicago's 10.25%, which is what $3.38 on $33.00 comes to; and Cart's
 * "Add $2.00 more for a $0 delivery fee" puts free delivery at $35.
 */
export const SERVICE_RATE = 0.059
export const TAX_RATE = 0.1025
export const SMALL_ORDER_MINIMUM: Cents = 1200
export const SMALL_ORDER_FEE: Cents = 200
export const FREE_DELIVERY_AT: Cents = 3500

/**
 * Yet Pass (`40006617:5265`): $0 delivery "on orders over $12", which are also the
 * "eligible" ones for a reduced service fee. The file gives no rate; half is this app's.
 */
export const PASS_MINIMUM: Cents = 1200
export const PASS_SERVICE_RATE = SERVICE_RATE / 2

export const money = (cents: Cents) =>
  `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** "$0 delivery fee", without the cents it does not have. */
export const feeLabel = (cents: number) => `${cents === 0 ? '$0' : money(cents)} delivery fee`

export const defaultChoices = (item: MenuItem): Choices =>
  Object.fromEntries((item.groups ?? []).map((g) => [g.id, g.defaults]))

/** The picked options, in the order the item lists them. */
export function pickedOptions(item: MenuItem, choices: Choices): Option[] {
  return (item.groups ?? []).flatMap((g) => g.options.filter((o) => choices[g.id]?.includes(o.id)))
}

export const unitPrice = (item: MenuItem, choices: Choices): Cents =>
  item.price + pickedOptions(item, choices).reduce((sum, o) => sum + (o.price ?? 0), 0)

/** What the choices make of the dish: swaps change it, and the portion scales it. */
export function nutritionOf(
  item: MenuItem,
  choices: Choices,
  portion = PORTION.regular,
): Nutrition | undefined {
  if (!item.nutrition) return undefined
  const picked = pickedOptions(item, choices)
  const standard = pickedOptions(item, defaultChoices(item))
  const total = (key: keyof Nutrition) => {
    const sum = (options: Option[]) => options.reduce((n, o) => n + (o[key] ?? 0), 0)
    return Math.round(
      ((item.nutrition![key] + sum(picked) - sum(standard)) * portion) / PORTION.regular,
    )
  }
  return { calories: total('calories'), protein: total('protein'), carbs: total('carbs') }
}

/** Two adds of the same thing, made the same way, are one row. */
export const lineId = (line: Omit<CartLine, 'id' | 'quantity'>) =>
  JSON.stringify([
    line.itemId,
    Object.entries(line.choices).map(([group, ids]) => [group, [...ids].sort()]),
    line.portion ?? PORTION.regular,
    line.instructions?.trim() ?? '',
  ])

const storeOfItem = (itemId: string): Store =>
  storeById(itemById(itemId)?.storeId) ?? PROTEIN_PLATES

/** Whose cart it is. An empty one is Protein Plates', which has the menu. */
export const storeOf = (lines: Pick<CartLine, 'itemId'>[]): Store =>
  lines[0] ? storeOfItem(lines[0].itemId) : PROTEIN_PLATES

/** A cart holds one store's items, so one from another store starts it over. */
export const startsOver = (lines: CartLine[], itemId: string) =>
  lines.length > 0 && storeOf(lines) !== storeOfItem(itemId)

/** On to the end, or in at `index`; more of the same is one row. */
export function withLine(
  lines: CartLine[],
  line: Omit<CartLine, 'id'>,
  index = lines.length,
): CartLine[] {
  const id = lineId(line)
  if (startsOver(lines, line.itemId)) return [{ ...line, id }]
  return lines.some((l) => l.id === id)
    ? lines.map((l) => (l.id === id ? { ...l, quantity: l.quantity + line.quantity } : l))
    : lines.toSpliced(index, 0, { ...line, id })
}

/** "Rainbow Chard · Oat Milk · Sourdough and 8 more", counting items, not rows. */
export function namesOf(lines: CartLine[], shown = 3): string {
  const named = lines.slice(0, shown)
  const more = itemCount(lines.slice(shown))
  const names = named.map((l) => itemById(l.itemId)!.name).join(' · ')
  return more > 0 ? `${names} and ${more} more` : names
}

/** The gray line under an item's name in the cart. */
export function lineSummary(line: CartLine): string {
  const item = itemById(line.itemId)!
  const options = pickedOptions(item, line.choices).map((o) => o.label)
  const parts = options.length > 0 ? options : [item.description]
  if (line.portion !== undefined && line.portion !== PORTION.regular)
    parts.push(`${line.portion} oz`)
  if (line.instructions?.trim()) parts.push(`“${line.instructions.trim()}”`)
  return parts.join(' · ')
}

export const linePrice = (line: CartLine): Cents =>
  unitPrice(itemById(line.itemId)!, line.choices) * line.quantity

export const itemCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.quantity, 0)

export const countOrders = (n: number) => (n === 1 ? 'order' : `${n} orders`)

export const countLabel = (n: number) => `${n} ${n === 1 ? 'item' : 'items'}`

export interface Totals {
  subtotal: Cents
  deliveryFee: Cents
  serviceFee: Cents
  smallOrderFee: Cents
  tax: Cents
  tip: Cents
  /** Yet Order credit taken off the total, when there is any. */
  credit?: Cents
  total: Cents
  /** What Yet Pass took off the two fees, on an order it covered. */
  pass?: { delivery: Cents; service: Cents }
}

export function totalsOf(
  lines: CartLine[],
  storeFee: Cents,
  tip: Tip,
  creditLeft: Cents = 0,
  member = false,
): Totals {
  const subtotal = lines.reduce((sum, l) => sum + linePrice(l), 0)
  const covered = member && subtotal >= PASS_MINIMUM
  const usualDelivery = subtotal >= FREE_DELIVERY_AT ? 0 : storeFee
  const usualService = Math.round(subtotal * SERVICE_RATE)
  const deliveryFee = covered ? 0 : usualDelivery
  const serviceFee = covered ? Math.round(subtotal * PASS_SERVICE_RATE) : usualService
  const smallOrderFee = subtotal < SMALL_ORDER_MINIMUM ? SMALL_ORDER_FEE : 0
  const tax = Math.round(subtotal * TAX_RATE)
  const tipAmount = tip.kind === 'percent' ? Math.round((subtotal * tip.percent) / 100) : tip.amount
  const before = subtotal + deliveryFee + serviceFee + smallOrderFee + tax + tipAmount
  const credit = Math.min(creditLeft, before)
  return {
    subtotal,
    deliveryFee,
    serviceFee,
    smallOrderFee,
    tax,
    tip: tipAmount,
    credit,
    total: before - credit,
    ...(covered ? { pass: { delivery: usualDelivery, service: usualService - serviceFee } } : {}),
  }
}

/** The bill after something was added to the tip, from Rate order. */
export const withExtraTip = (totals: Totals, extra: Cents): Totals => ({
  ...totals,
  tip: totals.tip + extra,
  total: totals.total + extra,
})
