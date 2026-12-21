import { describe, expect, it } from 'vitest'

import { AUTOCOMPLETE_DEFAULTS, autocompleteCode } from './autocompleteCode'

describe('autocompleteCode', () => {
  it('leaves the component’s defaults out', () => {
    expect(
      autocompleteCode({ ...AUTOCOMPLETE_DEFAULTS, placeholder: 'Search…', ariaLabel: '' }),
    ).toBe('<Autocomplete items={recent} />')
  })

  it('writes the playground’s starting point one attribute a line', () => {
    expect(autocompleteCode(AUTOCOMPLETE_DEFAULTS)).toBe(`<Autocomplete
  items={recent}
  placeholder="Search anything…"
  aria-label="Search"
/>`)
  })

  it('writes no icon as null and another icon as its component', () => {
    const base = { ...AUTOCOMPLETE_DEFAULTS, placeholder: '', ariaLabel: '' }
    expect(autocompleteCode({ ...base, startIcon: 'None' })).toBe(
      '<Autocomplete items={recent} startIcon={null} />',
    )
    expect(autocompleteCode({ ...base, items: 'cities', startIcon: 'MapPin' })).toBe(
      '<Autocomplete items={cities} startIcon={MapPin} />',
    )
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      autocompleteCode({
        ...AUTOCOMPLETE_DEFAULTS,
        size: 'large',
        appearance: 'ghost',
        mode: 'both',
        openOnInputClick: true,
        autoHighlight: true,
        invalid: true,
        disabled: true,
      }),
    ).toBe(`<Autocomplete
  items={recent}
  size="large"
  appearance="ghost"
  placeholder="Search anything…"
  mode="both"
  openOnInputClick
  autoHighlight
  invalid
  disabled
  aria-label="Search"
/>`)
  })
})
