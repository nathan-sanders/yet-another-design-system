import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Pagination playground's state and the code it writes, as plain data so
 * `paginationCode.test.ts` can check it without a browser.
 */

/** Pagination's own `pageSizeOptions`, which is also what `defaultPageSize` can start on here. */
export const PAGE_SIZES = ['10', '20', '50', '100'] as const

/** Pagination's own landmark name. */
export const DEFAULT_LABEL = 'Pagination'

export interface PaginationValues {
  /** As typed. */
  totalItems: string
  /** As typed. */
  defaultPage: string
  defaultPageSize: (typeof PAGE_SIZES)[number]
  hasRange: boolean
  hasPageSize: boolean
  hasNavigation: boolean
  hasPageJump: boolean
  ariaLabel: string
}

export const PAGINATION_DEFAULTS: PaginationValues = {
  totalItems: '100',
  defaultPage: '1',
  defaultPageSize: '10',
  hasRange: true,
  hasPageSize: true,
  hasNavigation: true,
  hasPageJump: true,
  ariaLabel: DEFAULT_LABEL,
}

/** A typed whole number, or nothing when the field is empty or not a number. */
export const typedCount = (value: string) => {
  const number = Number(value)
  return value.trim() !== '' && Number.isFinite(number)
    ? Math.max(0, Math.floor(number))
    : undefined
}

/**
 * The code for what the preview shows. `totalItems` is required, so it is
 * always written (0 when the field is empty); the rest only when they differ
 * from Pagination's defaults.
 */
export function paginationCode(values: PaginationValues) {
  const page = typedCount(values.defaultPage)
  return jsxElement('Pagination', [
    `totalItems={${typedCount(values.totalItems) ?? 0}}`,
    page !== undefined && page !== 1 && `defaultPage={${page}}`,
    values.defaultPageSize !== '10' && `defaultPageSize={${values.defaultPageSize}}`,
    !values.hasRange && 'hasRange={false}',
    !values.hasPageSize && 'hasPageSize={false}',
    !values.hasNavigation && 'hasNavigation={false}',
    // The page jump lives inside the navigation group, so it is only written while that shows.
    values.hasNavigation && !values.hasPageJump && 'hasPageJump={false}',
    values.ariaLabel !== DEFAULT_LABEL && stringAttribute('aria-label', values.ariaLabel),
  ])
}
