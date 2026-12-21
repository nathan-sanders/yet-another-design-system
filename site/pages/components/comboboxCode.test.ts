import { describe, expect, it } from 'vitest'

import { COMBOBOX_DEFAULTS, DESTINATIONS, comboboxCode } from './comboboxCode'

describe('comboboxCode', () => {
  it('leaves the component’s defaults out', () => {
    expect(
      comboboxCode({
        ...COMBOBOX_DEFAULTS,
        placeholder: 'Select…',
        searchPlaceholder: 'Search…',
        ariaLabel: '',
      }),
    ).toBe('<Combobox items={countries} />')
  })

  it('writes the playground’s starting point one attribute a line', () => {
    expect(comboboxCode(COMBOBOX_DEFAULTS)).toBe(`<Combobox
  items={countries}
  placeholder="Select country"
  searchPlaceholder="e.g. Japan"
  aria-label="Country"
/>`)
  })

  it('drops the single-select props from a multi select', () => {
    expect(
      comboboxCode({
        ...COMBOBOX_DEFAULTS,
        items: 'people',
        multiple: true,
        indicator: 'radio',
        placeholder: 'Add reviewers…',
        ariaLabel: 'Reviewers',
      }),
    ).toBe(`<Combobox
  items={people}
  multiple
  placeholder="Add reviewers…"
  aria-label="Reviewers"
/>`)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      comboboxCode({
        ...COMBOBOX_DEFAULTS,
        size: 'small',
        indicator: 'radio',
        placeholder: '',
        searchPlaceholder: '',
        emptyMessage: 'No "match"',
        invalid: true,
        disabled: true,
        ariaLabel: '',
      }),
    ).toBe(`<Combobox
  items={countries}
  size="small"
  indicator="radio"
  emptyMessage={"No \\"match\\""}
  invalid
  disabled
/>`)
  })

  it('groups the destinations by region', () => {
    expect(DESTINATIONS.map((group) => group.items.length)).toEqual([3, 4, 5])
  })
})
