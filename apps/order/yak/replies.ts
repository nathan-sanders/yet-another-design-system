import type { QuestionnaireAnswers } from 'yet-another-design-system'

import { dietsLabel } from '../data/diets'
import { itemById, menu } from '../data/menu'
import { PROTEIN_PLATES, storeById } from '../data/stores'
import type { Cents, MenuItem, Store } from '../data/types'
import type { PlacedOrder } from '../state/context'
import { money, namesOf } from '../state/pricing'
import type { Report } from '../state/refunds'
import { arrivalWindow, clock, dayLabel, deliveredAt, stageAt } from '../state/tracking'
import { dishes, type Diet, type Dish } from './dishes'

/** What somebody asked for, as far as Yak can check it. */
export interface Wants {
  diets: Diet[]
  highProtein?: boolean
  /** Costs less than this. */
  under?: Cents
  /** Arrives in this many minutes, or fewer. */
  minutes?: number
  /** Words to find in a dish, its store or what the store serves. */
  words: string[]
  /** They named something Yak has no data on, such as nuts. */
  uncheckable?: boolean
}

export interface Reply {
  /** The thought row, and what is inside it. */
  summary: string
  tools: string[]
  text: string[]
  /** Item ids. */
  dishes?: string[]
  wants?: Wants
  /** Offers the two questions under the dishes. */
  narrow?: boolean
  /** An order to show, and what to do about it. */
  order?: { id: string; action: 'track' | 'receipt' | 'report' | 'refund' | 'reorder' }
  followUps: string[]
}

export const FILE_QUESTION = 'High-protein, under $15, fast.'
const [WHERE, MISSING, USUAL] = [
  'Where is my order?',
  'Something was missing',
  'Order the same again',
] as const
export const starters = {
  home: [FILE_QUESTION, 'Something sweet', 'A vegetarian dinner', WHERE],
  help: [WHERE, MISSING, USUAL, FILE_QUESTION],
}

/** The file's count, for a city bigger than this demo's data. */
const NEARBY = 14
const HIGH_PROTEIN = 30
/** "Fast": the file's three are "all under 25 min". */
const FAST = 24

const dietLabels: Record<Diet, string> = {
  'dairy-free': 'Dairy-free',
  vegetarian: 'Vegetarian',
  spicy: 'Spicy',
  sweet: 'Sweet',
}

/** The file draws the first; the second is written to go with it. */
export const questions = [
  {
    name: 'diet',
    prompt: 'Want me to narrow it down?',
    description: 'Pick one, or tell me more.',
    choices: [
      { value: 'dairy-free', label: 'Keep it dairy-free' },
      { value: 'vegetarian', label: 'Vegetarian only' },
      { value: 'spicy', label: 'Make it spicy' },
    ],
    input: { 'aria-label': 'Tell Yak something else', placeholder: 'Tell Yak something else…' },
  },
  {
    name: 'time',
    prompt: 'How soon do you want it?',
    description: 'From when you order.',
    choices: [
      { value: '15', label: 'Within 15 minutes' },
      { value: '20', label: 'Within 20 minutes' },
      { value: 'any', label: 'No rush' },
    ],
  },
]

const filler = new Set(
  'the and for with want something anything some please can you get find show dinner lunch food eat order near under over less than fast quick high protein good hungry have tonight today would like that this what vegetarian vegan veggie dairy free spicy sweet dessert minutes mins within but not too really make keep only from'.split(
    ' ',
  ),
)

export const storeOfDish = (item: MenuItem): Store => storeById(item.storeId) ?? PROTEIN_PLATES

/** The dishes a word is about: by their own words, or failing that by their store's. */
function named(word: string): Dish[] {
  const own = dishes.filter(({ itemId }) => {
    const { name, description } = itemById(itemId)!
    return `${name} ${description}`.toLowerCase().includes(word)
  })
  if (own.length > 0) return own
  return dishes.filter(({ itemId }) => {
    const store = storeOfDish(itemById(itemId)!)
    return [store.name, ...store.tags].join(' ').toLowerCase().includes(word)
  })
}

export function read(prompt: string): Wants {
  const text = prompt.toLowerCase()
  const diets: Diet[] = []
  if (/dairy|lactose|vegan/.test(text)) diets.push('dairy-free')
  if (/vegetarian|veggie|vegan|meatless|no meat/.test(text)) diets.push('vegetarian')
  if (/spicy|\bheat\b/.test(text)) diets.push('spicy')
  if (/\bsweet\b(?! potato)|dessert|treat/.test(text)) diets.push('sweet')
  const price = /\$\s*(\d+(?:\.\d+)?)/.exec(text)
  const minutes = /(\d+)\s*min/.exec(text)
  return {
    diets,
    highProtein: /protein/.test(text) || undefined,
    under: price ? Math.round(Number(price[1]) * 100) : undefined,
    minutes: minutes ? Number(minutes[1]) : /fast|quick|soon|hurry/.test(text) ? FAST : undefined,
    // Only words some dish has, so "tonight" never empties a search.
    words: (text.match(/[a-z]{3,}/g) ?? [])
      .filter((w) => !filler.has(w))
      .map((w) => w.replace(/s$/, ''))
      .filter((w) => named(w).length > 0),
    uncheckable:
      /\bnuts?\b|peanut|gluten|celiac|shellfish|\beggs?\b|\bsoy\b|sesame|allerg|vegan|halal|kosher/.test(
        text,
      ) || undefined,
  }
}

const asksForFood = (w: Wants) =>
  w.diets.length > 0 ||
  w.words.length > 0 ||
  Boolean(w.highProtein || w.under || w.minutes || w.uncheckable)

function matches(wants: Wants): Dish[] {
  const found = dishes.filter((dish) => {
    const item = itemById(dish.itemId)!
    return (
      wants.diets.every((d) => dish.diets.includes(d)) &&
      (!wants.highProtein || dish.protein >= HIGH_PROTEIN) &&
      (wants.under === undefined || item.price < wants.under) &&
      (wants.minutes === undefined || storeOfDish(item).minutes <= wants.minutes) &&
      wants.words.every((w) => named(w).includes(dish))
    )
  })
  return found.toSorted((a, b) => b.protein - a.protein).slice(0, 3)
}

/** What can give way when nothing fits, in order. What somebody can't eat never does. */
const loosen: { of: (w: Wants) => boolean; without: (w: Wants) => Wants; said: string }[] = [
  {
    of: (w) => Boolean(w.highProtein),
    without: (w) => ({ ...w, highProtein: undefined }),
    said: 'high protein',
  },
  {
    of: (w) => w.minutes !== undefined,
    without: (w) => ({ ...w, minutes: undefined }),
    said: 'the time',
  },
  { of: (w) => w.words.length > 0, without: (w) => ({ ...w, words: [] }), said: 'the dish' },
  {
    of: (w) => w.under !== undefined,
    without: (w) => ({ ...w, under: undefined }),
    said: 'the price',
  },
]

const counts = ['', 'One', 'Two', 'Three']

/** The green badge beside the price: what was asked for. */
export function badgeOf(itemId: string, wants: Wants): string | undefined {
  const dish = dishes.find((d) => d.itemId === itemId)
  if (wants.highProtein && dish) return `${dish.protein}g protein`
  return wants.diets[0] && dietLabels[wants.diets[0]]
}

const UNCHECKED =
  'I can only check for dairy and meat. For an allergy or anything else, ask the store before you order.'

export function dishReply(asked: Wants, narrow: boolean): Reply {
  let wants = asked
  let found = matches(wants)
  const dropped: string[] = []
  for (const step of loosen) {
    if (found.length > 0) break
    if (!step.of(wants)) continue
    wants = step.without(wants)
    dropped.push(step.said)
    found = matches(wants)
  }

  const tools = [
    `Searched ${NEARBY} stores near you`,
    ...asked.words.map((w) => `Looked for “${w}”`),
    asked.highProtein && `Kept dishes with ${HIGH_PROTEIN}g of protein or more`,
    asked.under !== undefined && `Kept dishes under ${money(asked.under)}`,
    ...asked.diets.map((d) => `Kept ${dietLabels[d].toLowerCase()} dishes`),
    asked.minutes !== undefined &&
      `Kept stores ${asked.minutes === FAST ? 'under 25' : `within ${asked.minutes}`} minutes away`,
    dropped.length > 0 && `Found none, so let go of ${dropped.join(' and ')}`,
  ].filter((t): t is string => Boolean(t))

  const n = found.length
  const time =
    wants.minutes === undefined
      ? ''
      : `, ${n > 1 ? 'all ' : ''}${wants.minutes === FAST ? 'under 25 min' : `within ${wants.minutes} min`}`
  const text =
    n === 0
      ? ['I couldn’t find a dish like that near you.']
      : dropped.length > 0
        ? [
            `Nothing has all of that, so I let go of ${dropped.join(' and ')}. ${counts[n]} close ${n > 1 ? 'ones' : 'one'}${time}.`,
          ]
        : [`${counts[n]} good ${n > 1 ? 'fits' : 'fit'}${time}.`]
  if (asked.uncheckable) text.push(UNCHECKED)

  return {
    summary: `Checked ${NEARBY} stores near you`,
    tools,
    text,
    dishes: found.map((d) => d.itemId),
    wants,
    narrow: narrow && n > 1,
    followUps: narrow && n > 1 ? [] : ['Something sweet', WHERE],
  }
}

/** The two answers on top of what was asked. A typed one is read like a message. */
export function narrowed(wants: Wants, answers: QuestionnaireAnswers): Reply {
  const { diet, time } = answers
  const typed = typeof diet === 'string' ? read(diet.replace('-', ' ')) : read('')
  const understood = asksForFood(typed)
  const reply = dishReply(
    {
      ...wants,
      diets: [...new Set([...wants.diets, ...typed.diets])],
      words: [...new Set([...wants.words, ...typed.words])],
      highProtein: wants.highProtein ?? typed.highProtein,
      under: typed.under ?? wants.under,
      uncheckable: wants.uncheckable ?? typed.uncheckable,
      minutes: time === 'any' ? undefined : Number(time),
    },
    false,
  )
  return understood
    ? reply
    : {
        ...reply,
        text: [...reply.text, `I couldn’t check for “${String(diet)}”, so I left it out.`],
      }
}

interface Known {
  orders: PlacedOrder[]
  reports: Record<string, Report>
  /** Their dietary preferences, which no reply goes against. */
  diets?: string[]
  now: number
}

export function replyTo(prompt: string, { orders, reports, diets = [], now }: Known): Reply {
  const text = prompt.toLowerCase()
  const live = (o: PlacedOrder) => stageAt(o.placedAt, now) !== 'delivered'
  const delivered = orders.find((o) => !live(o))
  const about = (o: PlacedOrder) => `your ${storeById(o.storeId)!.name} order`
  const looked = { summary: 'Checked your orders', tools: ['Read your recent orders'] }

  if (/\b(cancel|change)\b.*\border|\border\b.*\b(cancel|change)/.test(text))
    return {
      ...looked,
      text: [
        'An order can’t be changed once the store has started on it. If something isn’t right when it arrives, report it and we’ll refund it.',
      ],
      followUps: [WHERE, MISSING],
    }

  if (
    delivered &&
    /missing|wrong|refund|\bcold\b|arrived late|was late|never came|complain/.test(text)
  ) {
    const refund = reports[delivered.id]?.refund
    return {
      ...looked,
      text: refund
        ? [
            `${money(refund.amount)} for ${about(delivered)} went to ${refund.to === 'credit' ? 'Yet Order credit' : delivered.payment}.`,
          ]
        : [
            `Sorry about that. Is it ${about(delivered)}? Tell us what went wrong and we’ll refund it.`,
          ],
      order: { id: delivered.id, action: refund ? 'refund' : 'report' },
      followUps: [WHERE],
    }
  }

  if (delivered && /same again|usual|reorder|order again|last order/.test(text))
    return {
      ...looked,
      text: [`Last time you had ${namesOf(delivered.lines)}. Want the same again?`],
      order: { id: delivered.id, action: 'reorder' },
      followUps: [FILE_QUESTION],
    }

  const latest = orders[0]
  if (latest && /where.*order|order.*(where|status)|\btrack|\beta\b|how long|is it late/.test(text))
    return {
      ...looked,
      text: [
        live(latest)
          ? `It’s on its way through. ${about(latest).replace('your', 'Your')} should arrive ${arrivalWindow(latest.placedAt)}.`
          : `Nothing is on its way. ${about(latest).replace('your', 'Your')} arrived ${dayLabel(deliveredAt(latest.placedAt))} at ${clock(deliveredAt(latest.placedAt))}.`,
      ],
      order: { id: latest.id, action: live(latest) ? 'track' : 'receipt' },
      followUps: live(latest) ? ['Something sweet'] : [MISSING, USUAL],
    }

  const wants = read(prompt)
  const preferred = read(diets.join(' '))
  const minding = (tools: string[]) =>
    diets.length > 0 ? [`Read your preferences: ${dietsLabel(diets)}`, ...tools] : tools
  if (asksForFood(wants)) {
    const reply = dishReply(
      {
        ...wants,
        diets: [...new Set([...wants.diets, ...preferred.diets])],
        uncheckable: wants.uncheckable ?? preferred.uncheckable,
      },
      true,
    )
    return { ...reply, tools: minding(reply.tools) }
  }
  // What Search sends here when it has nothing.
  const [, sought] = /^find me (.+?)[.?!]*$/i.exec(prompt.trim()) ?? []
  if (sought)
    return {
      summary: `Checked ${NEARBY} stores near you`,
      tools: minding([`Searched ${NEARBY} stores near you`, `Looked for “${sought}”`]),
      text: [
        `I couldn’t find ${sought} near you either. These are the best liked dishes nearby.`,
        ...(preferred.uncheckable ? [UNCHECKED] : []),
      ],
      dishes: menu
        .filter((i) => i.liked)
        .filter((i) =>
          preferred.diets.every((d) => dishes.find((x) => x.itemId === i.id)?.diets.includes(d)),
        )
        .toSorted((a, b) => b.liked!.percent - a.liked!.percent)
        .slice(0, 3)
        .map((i) => i.id),
      wants: { diets: preferred.diets, uncheckable: preferred.uncheckable, words: [] },
      followUps: [FILE_QUESTION, 'Something sweet'],
    }

  return {
    summary: 'Read your message',
    tools: ['Looked for a dish or an order in it'],
    text: [
      'I can find dishes by protein, price, diet or time, and help with your orders. Try one of these.',
    ],
    followUps: [FILE_QUESTION, 'Something sweet', WHERE],
  }
}
