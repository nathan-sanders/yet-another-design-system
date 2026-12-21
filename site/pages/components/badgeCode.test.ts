import { describe, expect, it } from 'vitest'

import { BADGE_DEFAULTS, badgeCode } from './badgeCode'

describe('badgeCode', () => {
  it('leaves every default out', () => {
    expect(badgeCode(BADGE_DEFAULTS)).toBe('<Badge>Badge</Badge>')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      badgeCode({ ...BADGE_DEFAULTS, children: 'Approved', color: 'green', startIcon: 'Check' }),
    ).toBe('<Badge color="green" startIcon={Check}>Approved</Badge>')
  })

  it('self-closes an icon-only badge', () => {
    expect(badgeCode({ ...BADGE_DEFAULTS, children: '', color: 'blue', startIcon: 'Circle' })).toBe(
      '<Badge color="blue" startIcon={Circle} />',
    )
  })

  it('braces a label holding JSX punctuation', () => {
    expect(badgeCode({ ...BADGE_DEFAULTS, children: '<3' })).toBe('<Badge>{"<3"}</Badge>')
  })
})
