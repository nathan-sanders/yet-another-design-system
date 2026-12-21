import { describe, expect, it } from 'vitest'

import { BUDGET_CODE, STACKED_BAR_DEFAULTS, stackedBarCode } from './stackedBarCode'

describe('stackedBarCode', () => {
  it('writes the Playground story’s bar on one line', () => {
    expect(stackedBarCode(STACKED_BAR_DEFAULTS)).toBe(
      '<StackedBar label="Campaign budget" segments={budget} />',
    )
  })

  it('writes decorative in place of the label, and the small size', () => {
    expect(stackedBarCode({ ...STACKED_BAR_DEFAULTS, decorative: true, size: 'small' })).toBe(
      '<StackedBar decorative segments={budget} size="small" />',
    )
  })

  it('declares the budget as the stories do', () => {
    expect(BUDGET_CODE).toBe(`const budget = [
  { label: "Paid", value: 3200 },
  { label: "Allocated", value: 4800 },
  { label: "Unallocated", value: 2000 },
]`)
  })
})
