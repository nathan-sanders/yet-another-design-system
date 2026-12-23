import { describe, expect, it } from 'vitest'

import { history } from '../data/history'
import { itemById } from '../data/menu'
import type { PlacedOrder } from '../state/context'
import { dishes } from './dishes'
import { badgeOf, dishReply, FILE_QUESTION, narrowed, read, replyTo, starters } from './replies'

const now = Date.now()
const known = { orders: history, reports: {}, now }
const ask = (prompt: string) => replyTo(prompt, known)

describe('dietary preferences', () => {
  const minding = (prompt: string, ...diets: string[]) => replyTo(prompt, { ...known, diets })
  const dietsOf = (id: string) => dishes.find((d) => d.itemId === id)!.diets

  it('keeps every suggestion to them', () => {
    for (const prompt of [FILE_QUESTION, 'Something sweet', 'find me a lobster roll']) {
      const reply = minding(prompt, 'Vegetarian')
      expect(reply.dishes!.length).toBeGreaterThan(0)
      for (const id of reply.dishes!) expect(dietsOf(id)).toContain('vegetarian')
      expect(reply.tools[0]).toBe('Read your preferences: Vegetarian')
    }
  })

  it('says what it cannot check', () => {
    for (const diet of ['Vegan', 'Gluten-free', 'Halal'])
      expect(minding(FILE_QUESTION, diet).text.join()).toContain('I can only check for dairy')
    expect(minding(FILE_QUESTION, 'Dairy-free').text.join()).not.toContain('I can only check')
  })
})

describe('finding a dish', () => {
  it("answers the file's question with the file's three", () => {
    const reply = ask(FILE_QUESTION)
    expect(reply.dishes).toEqual([
      'grilled-chicken-plate',
      'salmon-poke-bowl',
      'turkey-avocado-wrap',
    ])
    expect(reply.text).toEqual(['Three good fits, all under 25 min.'])
    expect(reply.dishes!.map((id) => badgeOf(id, reply.wants!))).toEqual([
      '46g protein',
      '38g protein',
      '32g protein',
    ])
    expect(reply.narrow).toBe(true)
  })

  it('knows only dishes that exist', () => {
    for (const { itemId } of dishes) expect(itemById(itemId), itemId).toBeDefined()
  })

  it('narrows by both answers', () => {
    const { wants } = ask(FILE_QUESTION)
    expect(narrowed(wants!, { diet: 'spicy', time: 'any' }).dishes).toEqual(['salmon-poke-bowl'])
    expect(narrowed(wants!, { diet: 'dairy-free', time: '15' }).dishes).toEqual([
      'turkey-avocado-wrap',
    ])
  })

  it('lets go of protein before a diet, and says so', () => {
    const { wants } = ask(FILE_QUESTION)
    const reply = narrowed(wants!, { diet: 'vegetarian', time: '20' })
    expect(reply.text[0]).toContain('let go of high protein')
    for (const id of reply.dishes!)
      expect(dishes.find((d) => d.itemId === id)!.diets).toContain('vegetarian')
  })

  it('never claims to have checked what it cannot', () => {
    const { wants } = ask(FILE_QUESTION)
    expect(narrowed(wants!, { diet: 'no nuts', time: 'any' }).text.join()).toContain(
      'ask the store',
    )
    expect(narrowed(wants!, { diet: 'zzz', time: 'any' }).text.join()).toContain('left it out')
    expect(ask('I have a peanut allergy').text.join()).toContain('ask the store')
  })

  it('finds by a word, and keeps sweet potato out of sweet', () => {
    expect(ask('a wrap please').dishes).toEqual(['turkey-avocado-wrap', 'chicken-caesar-wrap'])
    expect(ask('Something sweet').dishes).not.toContain('sweet-potato-fries')
    expect(read('sweet potato').diets).toEqual([])
  })

  it('picks up a search that found nothing, and never blames a real dish', () => {
    const reply = ask('Find me birria ramen')
    expect(reply.text[0]).toContain('birria ramen')
    expect(reply.dishes?.[0]).toBe('grilled-chicken-plate')
    expect(ask('Find me a wrap').dishes).toContain('turkey-avocado-wrap')
  })

  it('says when there is nothing', () => {
    expect(dishReply({ diets: ['sweet', 'spicy'], words: [] }, true).dishes).toEqual([])
  })
})

describe('orders', () => {
  const live: PlacedOrder = { ...history[0]!, id: 'live', placedAt: now }

  it('tracks a live one and gives the receipt of an old one', () => {
    expect(replyTo('Where is my order?', { ...known, orders: [live, ...history] }).order).toEqual({
      id: 'live',
      action: 'track',
    })
    expect(ask('Where is my order?').order?.action).toBe('receipt')
  })

  it('reports the last delivered one, never a live one, and only once', () => {
    const id = history[0]!.id
    const orders = [live, ...history]
    expect(replyTo('Something was missing', { ...known, orders }).order).toEqual({
      id,
      action: 'report',
    })
    const refund = { to: 'credit', amount: 700 } as const
    const reports = { [id]: { reason: 'missing', lines: [], note: '', refund } as const }
    const reply = replyTo('refund', { orders, now, reports: reports as never })
    expect(reply.order?.action).toBe('refund')
    expect(reply.text[0]).toContain('$7.00')
  })

  it('has an answer for every chip it offers', () => {
    const seen = new Set<string>()
    const queue = [...starters.home, ...starters.help]
    while (queue.length > 0) {
      const prompt = queue.pop()!
      if (seen.has(prompt)) continue
      seen.add(prompt)
      const reply = ask(prompt)
      expect(reply.summary, prompt).not.toBe('Read your message')
      queue.push(...reply.followUps)
    }
    expect(ask('asdf').followUps.length).toBeGreaterThan(0)
  })
})
