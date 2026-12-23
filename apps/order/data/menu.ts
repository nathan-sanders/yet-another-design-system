import { photos } from './photos'
import { storeById } from './stores'
import type { Aisle, Cents, MenuItem, MenuSection, OptionGroup } from './types'

/**
 * Protein Plates' menu: the six items on its Store screen (`40006472:2009`)
 * and the two more that Cart suggests (`40006473:2364`). The chicken plate's
 * options are the Item screen's (`40006473:2002`); the grain bowl's follow
 * what the cart says is in it. The rest come as they are.
 */
const base: OptionGroup = {
  id: 'base',
  label: 'Base',
  max: 1,
  defaults: ['brown-rice'],
  options: [
    {
      id: 'brown-rice',
      label: 'Brown rice',
      detail: '210 cal',
      calories: 210,
      protein: 5,
      carbs: 34,
    },
    { id: 'farro', label: 'Farro', detail: '190 cal', calories: 190, protein: 7, carbs: 30 },
    {
      id: 'mixed-greens',
      label: 'Mixed greens',
      detail: '35 cal',
      calories: 35,
      protein: 2,
      carbs: 4,
    },
  ],
}

export const menu: MenuItem[] = [
  {
    id: 'grilled-chicken-plate',
    name: 'Grilled Chicken Plate',
    photo: photos.grilledChicken,
    price: 1350,
    section: 'plates',
    featured: true,
    description:
      'Charred chicken thigh over a base of your choice, with seasonal greens and lemon tahini.',
    liked: { percent: 94, votes: 320 },
    nutrition: { calories: 520, protein: 46, carbs: 38 },
    portions: true,
    groups: [
      base,
      {
        id: 'protein',
        label: 'Protein',
        max: 1,
        defaults: ['grilled-chicken'],
        options: [
          { id: 'grilled-chicken', label: 'Grilled chicken', detail: '38g protein', protein: 38 },
          {
            id: 'seared-salmon',
            label: 'Seared salmon',
            detail: '34g protein',
            protein: 34,
            price: 300,
          },
          { id: 'crispy-tofu', label: 'Crispy tofu', detail: '22g protein', protein: 22 },
          {
            id: 'braised-beef',
            label: 'Braised beef',
            detail: '36g protein',
            protein: 36,
            price: 200,
          },
        ],
      },
      {
        id: 'toppings',
        label: 'Toppings',
        max: 3,
        defaults: ['charred-greens', 'roasted-squash'],
        options: [
          { id: 'charred-greens', label: 'Charred greens', detail: '' },
          { id: 'roasted-squash', label: 'Roasted squash', detail: '' },
          { id: 'pickled-onions', label: 'Pickled onions', detail: '' },
          { id: 'avocado', label: 'Avocado', detail: '', price: 150 },
        ],
      },
    ],
  },
  {
    id: 'harvest-grain-bowl',
    name: 'Harvest Grain Bowl',
    photo: photos.grainBowl,
    price: 1250,
    section: 'bowls',
    featured: true,
    description: 'Warm grains with roasted vegetables, chickpeas and a dressing of your choice.',
    liked: { percent: 91, votes: 210 },
    groups: [
      { ...base, defaults: ['farro'] },
      {
        id: 'protein',
        label: 'Protein',
        max: 1,
        defaults: ['chickpeas'],
        options: [
          { id: 'chickpeas', label: 'Chickpeas', detail: '' },
          { id: 'crispy-tofu', label: 'Crispy tofu', detail: '' },
          { id: 'grilled-chicken', label: 'Grilled chicken', detail: '', price: 300 },
        ],
      },
      {
        id: 'dressing',
        label: 'Dressing',
        max: 1,
        defaults: ['lemon-tahini'],
        options: [
          { id: 'lemon-tahini', label: 'Lemon tahini', detail: '' },
          { id: 'green-goddess', label: 'Green goddess', detail: '' },
        ],
      },
    ],
  },
  {
    id: 'quinoa-citrus-bowl',
    name: 'Quinoa Citrus Bowl',
    photo: photos.harvestBowl,
    price: 1175,
    section: 'bowls',
    featured: true,
    description: 'Quinoa, orange, radish and herbs',
    liked: { percent: 89, votes: 96 },
  },
  {
    id: 'crunchy-celery-salad',
    name: 'Crunchy Celery Salad',
    photo: photos.celerySalad,
    price: 925,
    section: 'sides',
    featured: true,
    description: 'Celery, parsley, green apple',
    liked: { percent: 86, votes: 58 },
  },
  {
    id: 'street-corn',
    name: 'Street Corn',
    photo: photos.streetCorn,
    price: 525,
    section: 'sides',
    description: 'Grilled corn, lime crema, cotija',
  },
  {
    id: 'mango-shaved-ice',
    name: 'Mango Shaved Ice',
    photo: photos.mangoShavedIce,
    price: 600,
    section: 'sides',
    description: 'Shaved ice, fresh mango, condensed milk',
  },
  {
    id: 'green-smoothie',
    name: 'Green Smoothie',
    photo: photos.greenSmoothies,
    price: 700,
    section: 'drinks',
    description: 'Spinach, mango, ginger, oat milk',
  },
  {
    id: 'pineapple-cooler',
    name: 'Pineapple Cooler',
    photo: photos.pineappleSmoothies,
    price: 650,
    section: 'drinks',
    description: 'Pineapple, coconut water, lime',
  },
]

const idOf = (name: string) => name.toLowerCase().replaceAll(' ', '-')

/**
 * What the past orders and Yak's suggestions are made of (`40006546:1881`, `40006624:6000`).
 */
const elsewhere: MenuItem[] = (
  [
    ['wrap-and-roll', 'Chicken Caesar Wrap', 1400, 'Grilled chicken, romaine, parmesan'],
    ['wrap-and-roll', 'Sweet Potato Fries', 700, 'With chipotle mayo'],
    ['wrap-and-roll', 'Turkey Avocado Wrap', 1125, 'Roast turkey, avocado, greens'],
    ['bowl-and-barrel', 'Salmon Poke Bowl', 1400, 'Salmon, rice, edamame, spicy mayo'],
    ['corner-table', 'Flat White', 369, '8 oz, whole milk'],
    ['corner-table', 'Almond Croissant', 299, 'Baked this morning'],
  ] satisfies [store: string, name: string, price: Cents, description: string][]
).map(([storeId, name, price, description]) => ({
  id: idOf(name),
  storeId,
  name,
  price,
  description,
  photo: storeById(storeId)!.photo,
}))

/** Green Basket Market's (`40006546:1652`), and the two its past order adds: oat milk and sourdough. */
const groceries: MenuItem[] = (
  [
    ['Rainbow Chard', 299, '/ bunch', '1 bunch', 'produce', photos.chardLeaves],
    ['Organic Rainbow Chard', 349, '/ bunch', '1 bunch', 'produce', photos.chardLeaves],
    ['Seasonal Veggie Box', 1400, 'each', '1 box', 'produce', photos.freshVegetables],
    ['Cremini Mushrooms', 329, '/ 8 oz', '8 oz', 'produce', photos.chefChopping],
    ['Garden Salad Kit', 649, 'each', '1 kit', 'produce', photos.saladBowl],
    ['Pineapple', 399, 'each', '1 each', 'produce', photos.pineappleSmoothies],
    ['Sweet Corn', 89, 'each', '1 ear', 'produce', photos.streetCorn],
    ['Celery Hearts', 219, '/ bag', '1 bag', 'produce', photos.celerySalad],
    ['Oat Milk', 549, '/ 64 oz', '64 oz', 'dairy'],
    ['Sourdough', 899, '/ loaf', '1 loaf', 'bakery'],
    ['Mango Chunks', 549, '/ lb', '1 lb', 'frozen', photos.greenSmoothies],
  ] satisfies [
    name: string,
    price: Cents,
    unit: string,
    description: string,
    aisle: Aisle,
    photo?: string,
  ][]
).map(([name, price, unit, description, aisle, photo]) => ({
  id: idOf(name),
  storeId: 'green-basket',
  name,
  price,
  unit,
  description,
  aisle,
  sale: name === 'Rainbow Chard',
  unlisted: name === 'Organic Rainbow Chard',
  photo: photo ?? storeById('green-basket')!.photo,
}))

export const allItems = [...menu, ...elsewhere, ...groceries]

/** What a store other than Protein Plates sells, that the file names. */
export const menuOf = (storeId: string) =>
  allItems.filter((i) => i.storeId === storeId && !i.unlisted)

export const itemById = (id: string | undefined) => allItems.find((item) => item.id === id)

/** Where the last word of its name does not say what it is: "Sorry about the flat white". */
const shortNames: Record<string, string> = {
  'mango-shaved-ice': 'shaved ice',
  'oat-milk': 'oat milk',
  'celery-hearts': 'celery',
  'mango-chunks': 'mango',
  'flat-white': 'flat white',
}

export const shortName = (id: string) =>
  shortNames[id] ?? itemById(id)!.name.split(' ').at(-1)!.toLowerCase()

export const sections: { id: MenuSection; label: string }[] = [
  { id: 'plates', label: 'Plates' },
  { id: 'bowls', label: 'Bowls' },
  { id: 'sides', label: 'Sides' },
  { id: 'drinks', label: 'Drinks' },
]

/** What Cart suggests, in the file's order. */
export const suggested = [
  'pineapple-cooler',
  'street-corn',
  'mango-shaved-ice',
  'crunchy-celery-salad',
].map((id) => itemById(id)!)
