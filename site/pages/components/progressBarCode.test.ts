import { describe, expect, it } from 'vitest'

import { PROGRESS_BAR_DEFAULTS, progressBarCode } from './progressBarCode'

describe('progressBarCode', () => {
  it('writes the label and the value, and leaves every default out', () => {
    expect(progressBarCode(PROGRESS_BAR_DEFAULTS)).toBe(
      '<ProgressBar label="Uploading files" value={45} />',
    )
  })

  it('writes an empty value as null, the indeterminate bar', () => {
    expect(progressBarCode({ ...PROGRESS_BAR_DEFAULTS, value: '' })).toBe(
      '<ProgressBar label="Uploading files" value={null} />',
    )
  })

  it('names the bar with aria-label when there is no label', () => {
    expect(progressBarCode({ ...PROGRESS_BAR_DEFAULTS, label: '', ariaLabel: 'Sync' })).toBe(
      '<ProgressBar aria-label="Sync" value={45} />',
    )
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      progressBarCode({
        ...PROGRESS_BAR_DEFAULTS,
        label: 'Storage used',
        value: '75',
        type: 'warning',
        valueLabel: true,
        marks: 'Free tier',
      }),
    ).toBe(`<ProgressBar
  label="Storage used"
  value={75}
  type="warning"
  valueLabel
  marks={[{ value: 80, label: "Free tier" }]}
/>`)
  })

  it('writes max only when it differs from 100', () => {
    expect(progressBarCode({ ...PROGRESS_BAR_DEFAULTS, value: '3', max: '5' })).toBe(
      '<ProgressBar label="Uploading files" value={3} max={5} />',
    )
  })
})
