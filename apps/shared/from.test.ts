import { describe, expect, it } from 'vitest'

import { fromParam } from './from'

const read = (from: string) => fromParam(new URLSearchParams({ from }))

describe('fromParam', () => {
  it('keeps a page of the app, with its query', () => {
    expect(read('/plan/ideas')).toBe('/plan/ideas')
    expect(read('/plan/campaigns?view=timeline&sort=dates')).toBe(
      '/plan/campaigns?view=timeline&sort=dates',
    )
  })

  it.each(['//evil.example/x', '/\\evil.example', 'https://evil.example/x'])(
    'drops %s, which a router link would take off the site',
    (from) => {
      expect(read(from)).toBeUndefined()
    },
  )

  it('drops a script, a relative path and an empty value', () => {
    expect(read('javascript:alert(1)')).toBeUndefined()
    expect(read('plan/ideas')).toBeUndefined()
    expect(read('')).toBeUndefined()
  })

  it('is undefined when the link has none', () => {
    expect(fromParam(new URLSearchParams())).toBeUndefined()
  })
})
