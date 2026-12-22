import type { PlacedOrder } from '../state/context'
import { lineId, totalsOf, type Tip } from '../state/pricing'
import { storeById } from './stores'

const DAY = 86_400_000

/** A time of day, `days` ago. */
export function ago(days: number, hours: number, minutes: number) {
  const date = new Date(Date.now() - days * DAY)
  return date.setHours(hours, minutes, 0, 0)
}

function past(
  storeId: string,
  placedAt: number,
  items: [itemId: string, quantity?: number][],
  tip: Tip,
): PlacedOrder {
  const lines = items.map(([itemId, quantity = 1]) => {
    const line = { itemId, choices: {} }
    return { ...line, quantity, id: lineId(line) }
  })
  return {
    id: `past-${storeId}`,
    storeId,
    placedAt,
    lines,
    totals: totalsOf(lines, storeById(storeId)!.deliveryFee, tip),
    payment: 'Apple Pay',
  }
}

/**
 * The three past orders on Orders (`40006546:1881`), as many days apart as
 * the file's Nov 12, 9 and 6, so there is always a history to look at. The
 * bills come out at the file's totals under the app's own rates.
 */
export const history: PlacedOrder[] = [
  past('wrap-and-roll', ago(2, 12, 20), [['chicken-caesar-wrap'], ['sweet-potato-fries']], {
    kind: 'custom',
    amount: 326,
  }),
  past(
    'green-basket',
    ago(5, 17, 40),
    [
      ['rainbow-chard'],
      ['oat-milk'],
      ['sourdough'],
      ['pineapple'],
      ['sweet-corn', 4],
      ['celery-hearts'],
      ['mango-chunks'],
      ['cremini-mushrooms'],
    ],
    { kind: 'custom', amount: 500 },
  ),
  past('corner-table', ago(8, 8, 15), [['flat-white'], ['almond-croissant']], {
    kind: 'custom',
    amount: 0,
  }),
]
