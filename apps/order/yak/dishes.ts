/** What Yak can filter on. */
export type Diet = 'dairy-free' | 'vegetarian' | 'spicy' | 'sweet'

export interface Dish {
  itemId: string
  protein: number
  diets: Diet[]
}

/**
 * What Yak knows about each dish beyond its menu. The first three and their
 * protein are the file's (`40006545:1449`); the rest are kept below them so
 * the file's question gets the file's answer.
 */
export const dishes: Dish[] = [
  { itemId: 'grilled-chicken-plate', protein: 46, diets: ['dairy-free'] },
  { itemId: 'salmon-poke-bowl', protein: 38, diets: ['dairy-free', 'spicy'] },
  { itemId: 'turkey-avocado-wrap', protein: 32, diets: ['dairy-free'] },
  { itemId: 'chicken-caesar-wrap', protein: 29, diets: [] },
  { itemId: 'harvest-grain-bowl', protein: 18, diets: ['dairy-free', 'vegetarian'] },
  { itemId: 'quinoa-citrus-bowl', protein: 14, diets: ['dairy-free', 'vegetarian'] },
  { itemId: 'street-corn', protein: 9, diets: ['vegetarian'] },
  { itemId: 'sweet-potato-fries', protein: 4, diets: ['dairy-free', 'vegetarian', 'spicy'] },
  { itemId: 'crunchy-celery-salad', protein: 3, diets: ['dairy-free', 'vegetarian'] },
  { itemId: 'mango-shaved-ice', protein: 4, diets: ['vegetarian', 'sweet'] },
  { itemId: 'almond-croissant', protein: 7, diets: ['vegetarian', 'sweet'] },
  { itemId: 'pineapple-cooler', protein: 1, diets: ['dairy-free', 'vegetarian', 'sweet'] },
  { itemId: 'green-smoothie', protein: 5, diets: ['dairy-free', 'vegetarian'] },
  { itemId: 'flat-white', protein: 6, diets: ['vegetarian'] },
]
