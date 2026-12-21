import { countries } from '../../../src/components/Combobox/story-countries'
import type { ComboboxItemData, ComboboxItemGroup } from '../../../src/components/Combobox'
import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Combobox playground's state and the code it writes, as plain data so
 * `comboboxCode.test.ts` can check it without a browser.
 */

/** Every country in ISO 3166-1, the stories' list: too long to scroll, which is the point. */
export { countries }

/** The stories' reviewers. */
export const PEOPLE: ComboboxItemData[] = [
  { value: 'ada', label: 'Ada Lovelace' },
  { value: 'alan', label: 'Alan Turing' },
  { value: 'grace', label: 'Grace Hopper' },
  { value: 'katherine', label: 'Katherine Johnson' },
  { value: 'radia', label: 'Radia Perlman' },
]

const pick = (codes: string[]) => countries.filter((country) => codes.includes(country.value))

/** The `Groups` story's destinations, by region. */
export const DESTINATIONS: ComboboxItemGroup[] = [
  { value: 'Europe', items: pick(['de', 'pt', 'se']) },
  { value: 'Americas', items: pick(['ar', 'br', 'ca', 'mx']) },
  { value: 'Rest of world', items: pick(['au', 'jp', 'ke', 'nz', 'za']) },
]

/** The items control's choices, by the name the code calls them. */
export const DATASETS = { countries, people: PEOPLE, destinations: DESTINATIONS } as const
export const DATASET_NAMES = Object.keys(DATASETS) as (keyof typeof DATASETS)[]

export const SIZES = ['small', 'default', 'large'] as const
export const INDICATORS = ['check', 'radio'] as const

/** The component's own defaults, which the code leaves out. */
export const PLACEHOLDER = 'Select…'
export const SEARCH_PLACEHOLDER = 'Search…'
export const EMPTY_MESSAGE = 'No results found.'

export interface ComboboxValues {
  items: keyof typeof DATASETS
  multiple: boolean
  size: (typeof SIZES)[number]
  indicator: (typeof INDICATORS)[number]
  placeholder: string
  searchPlaceholder: string
  emptyMessage: string
  invalid: boolean
  disabled: boolean
  ariaLabel: string
}

export const COMBOBOX_DEFAULTS: ComboboxValues = {
  items: 'countries',
  multiple: false,
  size: 'default',
  indicator: 'check',
  placeholder: 'Select country',
  searchPlaceholder: 'e.g. Japan',
  emptyMessage: EMPTY_MESSAGE,
  invalid: false,
  disabled: false,
  ariaLabel: 'Country',
}

/**
 * The code for what the preview shows, with every default left out. The
 * single-select props (`indicator`, `searchPlaceholder`) are written only
 * when the combobox is single select, since a multi select ignores them.
 */
export function comboboxCode(values: ComboboxValues) {
  const single = !values.multiple
  return jsxElement('Combobox', [
    `items={${values.items}}`,
    values.multiple && 'multiple',
    values.size !== 'default' && `size="${values.size}"`,
    single && values.indicator !== 'check' && `indicator="${values.indicator}"`,
    values.placeholder &&
      values.placeholder !== PLACEHOLDER &&
      stringAttribute('placeholder', values.placeholder),
    single &&
      values.searchPlaceholder &&
      values.searchPlaceholder !== SEARCH_PLACEHOLDER &&
      stringAttribute('searchPlaceholder', values.searchPlaceholder),
    values.emptyMessage &&
      values.emptyMessage !== EMPTY_MESSAGE &&
      stringAttribute('emptyMessage', values.emptyMessage),
    values.invalid && 'invalid',
    values.disabled && 'disabled',
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
  ])
}
