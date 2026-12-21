import { describe, expect, it } from 'vitest'

import { AVATAR_DEFAULTS, avatarCode } from './avatarCode'

describe('avatarCode', () => {
  it('writes what the playground starts with, defaults left out', () => {
    expect(avatarCode(AVATAR_DEFAULTS)).toBe(`<Avatar
  name="Nathan Sanders"
  src="/avatars/nathan-sanders.png"
  status="online"
/>`)
  })

  it('writes initials with no photo and no status', () => {
    expect(avatarCode({ ...AVATAR_DEFAULTS, src: false, status: 'None' })).toBe(
      '<Avatar name="Nathan Sanders" />',
    )
  })

  it('writes a count, and leaves a status label out when there is no status', () => {
    expect(
      avatarCode({
        ...AVATAR_DEFAULTS,
        name: '',
        src: false,
        count: '3',
        status: 'None',
        statusLabel: 'Away',
      }),
    ).toBe('<Avatar count={3} />')
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      avatarCode({
        ...AVATAR_DEFAULTS,
        src: false,
        size: 'large',
        status: 'unavailable',
        statusLabel: 'In a meeting',
        surface: 'card-primary',
      }),
    ).toBe(`<Avatar
  name="Nathan Sanders"
  size="large"
  status="unavailable"
  statusLabel="In a meeting"
  surface="card-primary"
/>`)
  })
})
