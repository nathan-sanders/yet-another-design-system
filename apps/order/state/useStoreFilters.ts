import { useLocation, useSearchParams } from 'react-router'

import { noFilters, readFilters, writeFilters, type Filters } from '../data/filters'

/** The last is Home's own. */
export type FilterSheet = 'filters' | 'price' | 'address'

const sheets: FilterSheet[] = ['filters', 'price', 'address']

/** The filters in the address, and which sheet is open over them (`?open=filters`). */
export function useStoreFilters() {
  const { state } = useLocation()
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params)
  const open = params.get('open')

  /** All at once: two writes in a row would each start from the address as it was. */
  const change = (edit: (params: URLSearchParams) => URLSearchParams) =>
    setParams((now) => edit(new URLSearchParams(now)), {
      replace: true,
      preventScrollReset: true,
      state,
    })

  return {
    filters,
    /** Closes the sheet as well, since that is where most of them are set. */
    apply: (next: Partial<Filters>) =>
      change((now) => {
        now.delete('open')
        return writeFilters(now, { ...filters, ...next })
      }),
    reset: () => change(() => writeFilters(new URLSearchParams(), noFilters)),
    sheet: sheets.find((s) => s === open),
    setSheet: (sheet: FilterSheet | undefined) =>
      change((now) => {
        if (sheet) now.set('open', sheet)
        else now.delete('open')
        return now
      }),
  }
}

export type StoreFilters = ReturnType<typeof useStoreFilters>
