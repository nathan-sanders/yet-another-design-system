import type {
  AutocompleteItemData,
  AutocompleteItemGroup,
} from '../../../src/components/Autocomplete'
import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Autocomplete playground's state and the code it writes, as plain data
 * so `autocompleteCode.test.ts` can check it without a browser.
 */

/** The stories' recent searches. */
export const RECENT: AutocompleteItemData[] = [
  { value: 'annual report', label: 'annual report' },
  { value: 'brand guidelines', label: 'brand guidelines' },
  { value: 'design tokens', label: 'design tokens' },
  { value: 'onboarding checklist', label: 'onboarding checklist' },
  { value: 'quarterly roadmap', label: 'quarterly roadmap' },
]

/** The stories' cities, each with its country as the description. */
export const CITIES: AutocompleteItemData[] = [
  { value: 'Amsterdam', label: 'Amsterdam', description: 'Netherlands' },
  { value: 'Auckland', label: 'Auckland', description: 'New Zealand' },
  { value: 'Bangalore', label: 'Bangalore', description: 'India' },
  { value: 'Barcelona', label: 'Barcelona', description: 'Spain' },
  { value: 'Lisbon', label: 'Lisbon', description: 'Portugal' },
  { value: 'Nairobi', label: 'Nairobi', description: 'Kenya' },
  { value: 'São Paulo', label: 'São Paulo', description: 'Brazil' },
  { value: 'Toronto', label: 'Toronto', description: 'Canada' },
]

/** The stories' people, as initials (the `WithAvatars` story gives Ada a photo). */
export const PEOPLE: AutocompleteItemData[] = [
  {
    value: 'Ada Lovelace',
    label: 'Ada Lovelace',
    description: 'Analytical Engine',
    avatar: { name: 'Ada Lovelace', status: 'online' },
  },
  {
    value: 'Alan Turing',
    label: 'Alan Turing',
    description: 'Computing Machinery',
    avatar: { name: 'Alan Turing' },
  },
  {
    value: 'Grace Hopper',
    label: 'Grace Hopper',
    description: 'COBOL',
    avatar: { name: 'Grace Hopper', status: 'offline' },
  },
  {
    value: 'Katherine Johnson',
    label: 'Katherine Johnson',
    description: 'Orbital mechanics',
    avatar: { name: 'Katherine Johnson' },
  },
]

/** The stories' grouped list: recent searches, then saved ones. */
export const GROUPED: AutocompleteItemGroup[] = [
  { value: 'Recent', items: RECENT.slice(0, 3) },
  {
    value: 'Saved searches',
    items: [
      { value: 'is:open assignee:me', label: 'is:open assignee:me' },
      { value: 'label:blocked', label: 'label:blocked' },
    ],
  },
]

/** The items control's choices, by the name the code calls them. */
export const DATASETS = {
  recent: RECENT,
  cities: CITIES,
  people: PEOPLE,
  grouped: GROUPED,
} as const
export const DATASET_NAMES = Object.keys(DATASETS) as (keyof typeof DATASETS)[]

export const SIZES = ['small', 'default', 'large'] as const
export const APPEARANCES = ['default', 'ghost', 'bare'] as const
export const MODES = ['list', 'both', 'inline', 'none'] as const

/** The startIcon control's choices. `Search` is the default; `None` writes `null`. */
export const NONE = 'None'
export const ICON_NAMES = ['Search', 'MapPin', 'Hash', 'Clock', NONE] as const

/** The component's own defaults, which the code leaves out. */
export const PLACEHOLDER = 'Search…'
export const EMPTY_MESSAGE = 'No results found.'

export interface AutocompleteValues {
  items: keyof typeof DATASETS
  size: (typeof SIZES)[number]
  appearance: (typeof APPEARANCES)[number]
  startIcon: (typeof ICON_NAMES)[number]
  placeholder: string
  emptyMessage: string
  mode: (typeof MODES)[number]
  openOnInputClick: boolean
  autoHighlight: boolean
  invalid: boolean
  disabled: boolean
  ariaLabel: string
}

export const AUTOCOMPLETE_DEFAULTS: AutocompleteValues = {
  items: 'recent',
  size: 'default',
  appearance: 'default',
  startIcon: 'Search',
  placeholder: 'Search anything…',
  emptyMessage: EMPTY_MESSAGE,
  mode: 'list',
  openOnInputClick: false,
  autoHighlight: false,
  invalid: false,
  disabled: false,
  ariaLabel: 'Search',
}

/** The code for what the preview shows, with every default left out. */
export function autocompleteCode(values: AutocompleteValues) {
  return jsxElement('Autocomplete', [
    `items={${values.items}}`,
    values.size !== 'default' && `size="${values.size}"`,
    values.appearance !== 'default' && `appearance="${values.appearance}"`,
    values.startIcon === NONE
      ? 'startIcon={null}'
      : values.startIcon !== 'Search' && `startIcon={${values.startIcon}}`,
    values.placeholder &&
      values.placeholder !== PLACEHOLDER &&
      stringAttribute('placeholder', values.placeholder),
    values.emptyMessage &&
      values.emptyMessage !== EMPTY_MESSAGE &&
      stringAttribute('emptyMessage', values.emptyMessage),
    values.mode !== 'list' && `mode="${values.mode}"`,
    values.openOnInputClick && 'openOnInputClick',
    values.autoHighlight && 'autoHighlight',
    values.invalid && 'invalid',
    values.disabled && 'disabled',
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
  ])
}
