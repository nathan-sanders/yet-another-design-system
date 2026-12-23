import { savedAddresses } from '../data/addresses'
import { GREEN_BASKET } from '../data/groceries'
import { itemById } from '../data/menu'
import { PROTEIN_PLATES, storeById } from '../data/stores'
import type { PlacedOrder } from './context'
import { defaultChoices, lineId, totalsOf } from './pricing'
import { swapFor } from './swap'

const plates = ['grilled-chicken-plate', 'harvest-grain-bowl', 'green-smoothie']
const basket = ['rainbow-chard', 'oat-milk', 'sourdough']

const demos: Record<string, { storeId: string; items: string[] } & Partial<PlacedOrder>> = {
  // Order tracking / Running late (`40006608:4387`).
  'running-late': { storeId: PROTEIN_PLATES.id, items: plates, held: 'preparing', late: 15 },
  // Order tracking / Substitution sheet (`40006610:4193`).
  substitution: { storeId: GREEN_BASKET, items: basket, held: 'preparing' },
  // Order tracking / Lock screen Live Activity (`40006625:6808`).
  'on-the-way': { storeId: PROTEIN_PLATES.id, items: plates, held: 'on-the-way' },
}

/**
 * An order nobody placed, standing still at a stage a real one is through in
 * twelve seconds, or never in. It is only at its address, not on Orders.
 */
export function demoOrder(id: string | undefined, now: number): PlacedOrder | undefined {
  const demo = id !== undefined && Object.hasOwn(demos, id) ? demos[id] : undefined
  if (!demo) return undefined
  const { items, storeId, ...rest } = demo
  const lines = items.map((itemId) => {
    const line = { itemId, choices: defaultChoices(itemById(itemId)!) }
    return { ...line, quantity: 1, id: lineId(line) }
  })
  return {
    id: id!,
    storeId,
    placedAt: now,
    lines,
    totals: totalsOf(lines, storeById(storeId)!.deliveryFee, { kind: 'percent', percent: 15 }),
    payment: 'Apple Pay',
    address: savedAddresses[0],
    swap: swapFor(storeId, lines, true),
    ...rest,
  }
}
