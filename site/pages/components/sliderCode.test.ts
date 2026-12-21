import { describe, expect, it } from 'vitest'

import { SLIDER_DEFAULTS, resolveSlider, sliderCode } from './sliderCode'

describe('sliderCode', () => {
  it('leaves every default out but the label and the value', () => {
    expect(sliderCode(SLIDER_DEFAULTS)).toBe('<Slider label="Volume" defaultValue={40} />')
  })

  it('writes a range, and names its handles only when asked', () => {
    const range = { ...SLIDER_DEFAULTS, defaultValue: 'range' as const }
    expect(sliderCode(range)).toBe('<Slider label="Volume" defaultValue={[20, 80]} />')
    expect(sliderCode({ ...range, thumbLabels: true })).toBe(`<Slider
  label="Volume"
  defaultValue={[20, 80]}
  thumbLabels={["Minimum", "Maximum"]}
/>`)
  })

  it('leaves thumbLabels off a single handle, where it names nothing', () => {
    expect(sliderCode({ ...SLIDER_DEFAULTS, thumbLabels: true })).toBe(
      '<Slider label="Volume" defaultValue={40} />',
    )
  })

  it('names an unlabeled slider with aria-label, and drops a description it cannot carry', () => {
    expect(sliderCode({ ...SLIDER_DEFAULTS, label: '', description: 'Loudness' })).toBe(
      '<Slider aria-label="Volume" defaultValue={40} />',
    )
  })

  it('places the value and five marks inside a changed min and max', () => {
    const values = { ...SLIDER_DEFAULTS, min: '-50', max: '50', marks: 'Five' as const }
    expect(resolveSlider(values).defaultValue).toBe(-10)
    expect(sliderCode(values)).toBe(`<Slider
  label="Volume"
  defaultValue={-10}
  min={-50}
  max={50}
  marks={[-50, -25, 0, 25, 50]}
/>`)
  })

  it('falls back to 0 to 100 when the bounds are not a range', () => {
    expect(resolveSlider({ ...SLIDER_DEFAULTS, min: '80', max: '20' })).toMatchObject({
      min: 0,
      max: 100,
    })
  })

  it('writes the tooltip only when it is set against the derivation', () => {
    expect(sliderCode({ ...SLIDER_DEFAULTS, valueTooltip: 'true' })).toBe(
      '<Slider label="Volume" defaultValue={40} valueTooltip />',
    )
    expect(
      sliderCode({ ...SLIDER_DEFAULTS, numberInput: false, valueTooltip: 'false', bounds: false }),
    ).toBe(`<Slider
  label="Volume"
  defaultValue={40}
  bounds={false}
  numberInput={false}
  valueTooltip={false}
/>`)
  })

  it('writes the bounds labels only while the bounds show', () => {
    const values = { ...SLIDER_DEFAULTS, minLabel: 'Quiet', maxLabel: 'Loud' }
    expect(sliderCode(values)).toBe(`<Slider
  label="Volume"
  defaultValue={40}
  minLabel="Quiet"
  maxLabel="Loud"
/>`)
    expect(sliderCode({ ...values, bounds: false })).toBe(
      '<Slider label="Volume" defaultValue={40} bounds={false} />',
    )
  })
})
