import { describe, expect, it } from 'vitest'

import { RADIO_DEFAULTS, radioCode } from './radioCode'

describe('radioCode', () => {
  it('leaves every default out', () => {
    expect(radioCode(RADIO_DEFAULTS)).toBe(`<Radio.Group aria-label="Sort by" defaultValue="date">
  <Radio value="date" label="Date" />
  <Radio value="name" label="Name" />
  <Radio value="type" label="Type" />
</Radio.Group>`)
  })

  it('sets the first option’s label and description, and the rest on all three', () => {
    expect(
      radioCode({
        ...RADIO_DEFAULTS,
        label: 'Newest',
        description: 'Most recent first.',
        inContainer: true,
        orientation: 'horizontal',
      }),
    ).toBe(`<Radio.Group orientation="horizontal" aria-label="Sort by" defaultValue="date">
  <Radio
    value="date"
    label="Newest"
    description="Most recent first."
    inContainer
  />
  <Radio value="name" label="Name" inContainer />
  <Radio value="type" label="Type" inContainer />
</Radio.Group>`)
  })

  it('names the first option when its label is cleared', () => {
    expect(radioCode({ ...RADIO_DEFAULTS, label: '', invalid: true })).toContain(
      '<Radio value="date" aria-label="Date" invalid />',
    )
  })
})
