import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Pagination } from '../../../src/components/Pagination'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  type PropRow,
} from '../../docs/Playground'
import {
  PAGE_SIZES,
  PAGINATION_DEFAULTS,
  paginationCode,
  typedCount,
  type PaginationValues,
} from './paginationCode'

/**
 * The Properties tab: a live bar, the code for it, and a table of the props a
 * caller sets, each with a control.
 */
export function PaginationPlayground() {
  const [values, setValues] = useState(PAGINATION_DEFAULTS)
  const set =
    <K extends keyof PaginationValues>(key: K) =>
    (value: PaginationValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const totalItems = typedCount(values.totalItems) ?? 0
  const defaultPage = typedCount(values.defaultPage) ?? 1
  const defaultPageSize = Number(values.defaultPageSize)

  const rows: PropRow[] = [
    {
      name: 'totalItems',
      type: 'number',
      description:
        'Required. How many items there are across every page. The bar takes counts, not rows: you slice the data.',
      control: (
        <TextControl
          label="totalItems"
          value={values.totalItems}
          onChange={set('totalItems')}
          numeric
        />
      ),
    },
    {
      name: 'defaultPage',
      type: 'number',
      description: (
        <>
          The page it starts on, 1-based. Defaults to 1. Pass <Code>page</Code> and{' '}
          <Code>onPageChange</Code> instead to control it.
        </>
      ),
      control: (
        <TextControl
          label="defaultPage"
          value={values.defaultPage}
          onChange={set('defaultPage')}
          numeric
        />
      ),
    },
    {
      name: 'defaultPageSize',
      type: 'number',
      description: (
        <>
          Items per page to start with. Defaults to 10. Changing it in the bar returns you to page
          1. Pass <Code>pageSize</Code> and <Code>onPageSizeChange</Code> to control it.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultPageSize"
          value={values.defaultPageSize}
          options={PAGE_SIZES}
          onChange={set('defaultPageSize')}
        />
      ),
    },
    {
      name: 'hasRange',
      type: 'boolean',
      description:
        'The “1 – 10 of 100 items” text, worked out from the counts. Defaults to true. Turn it off when the total is not known.',
      control: (
        <ToggleControl label="hasRange" checked={values.hasRange} onChange={set('hasRange')} />
      ),
    },
    {
      name: 'hasPageSize',
      type: 'boolean',
      description: 'The “10 per page” Select. Defaults to true.',
      control: (
        <ToggleControl
          label="hasPageSize"
          checked={values.hasPageSize}
          onChange={set('hasPageSize')}
        />
      ),
    },
    {
      name: 'hasNavigation',
      type: 'boolean',
      description:
        'The whole right-hand group: the page Select and the previous and next buttons with it. Defaults to true.',
      control: (
        <ToggleControl
          label="hasNavigation"
          checked={values.hasNavigation}
          onChange={set('hasNavigation')}
        />
      ),
    },
    {
      name: 'hasPageJump',
      type: 'boolean',
      description:
        'The page Select and “of 10 pages”. Defaults to true. Off, the arrows stay. It sits inside the navigation group, so it does nothing while that is off.',
      control: (
        <ToggleControl
          label="hasPageJump"
          checked={values.hasPageJump}
          onChange={set('hasPageJump')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Names the nav landmark. Defaults to Pagination. Give each bar on a page its own.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-full">
          {/* The defaults are read once, so a new default remounts the bar. */}
          <Pagination
            key={`${totalItems}-${defaultPage}-${defaultPageSize}`}
            totalItems={totalItems}
            defaultPage={defaultPage}
            defaultPageSize={defaultPageSize}
            hasRange={values.hasRange}
            hasPageSize={values.hasPageSize}
            hasNavigation={values.hasNavigation}
            hasPageJump={values.hasPageJump}
            aria-label={values.ariaLabel || undefined}
          />
        </div>
      }
      code={paginationCode(values)}
      rows={rows}
      nameWidth={152}
      note={
        <>
          The controlled pairs are <Code>page</Code> with <Code>onPageChange</Code> and{' '}
          <Code>pageSize</Code> with <Code>onPageSizeChange</Code>; <Code>onPageChange(1)</Code>{' '}
          also fires when a new page size moves you back from another page.{' '}
          <Code>pageSizeOptions</Code> sets the page-size choices (10, 20, 50 and 100 by default).
          Every other <Code>{'<nav>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>.
        </>
      }
    />
  )
}
