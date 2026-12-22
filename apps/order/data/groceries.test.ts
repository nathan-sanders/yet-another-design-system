import { expect, it } from 'vitest'

import { aisles, boughtBefore, findGroceries, inAisle, SHOWN } from './groceries'
import { history } from './history'
import { menuOf } from './menu'

const names = (items: { name: string }[]) => items.map((i) => i.name)

it("leads with the file's four in Produce, and its four to buy again", () => {
  expect(names(inAisle('produce')).slice(0, SHOWN)).toEqual([
    'Rainbow Chard',
    'Seasonal Veggie Box',
    'Cremini Mushrooms',
    'Garden Salad Kit',
  ])
  expect(names(boughtBefore(history)).slice(0, SHOWN)).toEqual([
    'Pineapple',
    'Sweet Corn',
    'Celery Hearts',
    'Mango Chunks',
  ])
})

it('lists each thing bought here once, and nothing from other stores', () => {
  expect(boughtBefore([...history, ...history])).toHaveLength(8)
  expect(boughtBefore(history.filter((o) => o.storeId !== 'green-basket'))).toEqual([])
})

it('puts every product in an aisle, with what its price buys', () => {
  const all = menuOf('green-basket')
  expect(aisles.flatMap((a) => inAisle(a.id))).toHaveLength(all.length)
  expect(all.filter((i) => !i.unit)).toEqual([])
})

it('finds by name, by aisle, and by half a word', () => {
  expect(names(findGroceries('mush'))).toEqual(['Cremini Mushrooms'])
  expect(names(findGroceries('eggs'))).toEqual(['Oat Milk'])
  expect(findGroceries('produce')).toEqual(inAisle('produce'))
  expect(findGroceries('zzz')).toEqual([])
  expect(findGroceries('  ')).toEqual([])
})
