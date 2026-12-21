import { describe, expect, it } from 'vitest'

import { PAGINATION_DEFAULTS, paginationCode } from './paginationCode'

describe('paginationCode', () => {
  it('writes the required count and leaves every default out', () => {
    expect(paginationCode(PAGINATION_DEFAULTS)).toBe('<Pagination totalItems={100} />')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      paginationCode({
        ...PAGINATION_DEFAULTS,
        totalItems: '95',
        defaultPage: '10',
        hasPageSize: false,
      }),
    ).toBe('<Pagination totalItems={95} defaultPage={10} hasPageSize={false} />')
  })

  it('drops hasPageJump while the navigation it lives in is off', () => {
    expect(
      paginationCode({ ...PAGINATION_DEFAULTS, hasNavigation: false, hasPageJump: false }),
    ).toBe('<Pagination totalItems={100} hasNavigation={false} />')
  })

  it('writes 0 for an empty count and breaks a long tag', () => {
    expect(
      paginationCode({
        ...PAGINATION_DEFAULTS,
        totalItems: '',
        defaultPageSize: '50',
        hasRange: false,
        ariaLabel: 'Accounts pagination',
      }),
    ).toBe(`<Pagination
  totalItems={0}
  defaultPageSize={50}
  hasRange={false}
  aria-label="Accounts pagination"
/>`)
  })
})
