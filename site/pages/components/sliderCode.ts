import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Slider playground's state and the code it writes, as plain data so
 * `sliderCode.test.ts` can check it without a browser.
 */

/**
 * The two shapes a value can take: one handle at 40% of the track, or a range
 * from 20% to 80%. An array is what makes it a range.
 */
export const VALUES = ['one handle', 'range'] as const
export type ValueShape = (typeof VALUES)[number]

/** `valueTooltip`'s choices: left to derive from `numberInput`, or set either way. */
export const DERIVED = 'Derived'
export const TOOLTIPS = [DERIVED, 'true', 'false'] as const

/** `marks`' choices: none, or five evenly spaced from min to max, as Figma draws them. */
export const NONE = 'None'
export const MARKS = [NONE, 'Five'] as const

/** The name the preview gives a slider whose label was cleared, so it is never unnamed. */
export const UNLABELED = 'Volume'

/** The names `thumbLabels` gives a range's two handles. */
export const THUMB_LABELS = ['Minimum', 'Maximum'] as const

export interface SliderValues {
  label: string
  description: string
  defaultValue: ValueShape
  /** As typed: empty or not a number means the prop is left out. */
  min: string
  max: string
  step: string
  bounds: boolean
  minLabel: string
  maxLabel: string
  marks: (typeof MARKS)[number]
  numberInput: boolean
  valueTooltip: (typeof TOOLTIPS)[number]
  /** Written only on a range, which is the only place it names anything. */
  thumbLabels: boolean
  disabled: boolean
}

export const SLIDER_DEFAULTS: SliderValues = {
  label: 'Volume',
  description: '',
  defaultValue: 'one handle',
  min: '0',
  max: '100',
  step: '1',
  bounds: true,
  minLabel: '',
  maxLabel: '',
  marks: NONE,
  numberInput: true,
  valueTooltip: DERIVED,
  thumbLabels: false,
  disabled: false,
}

/** A typed number, or the fallback when the field holds something that isn't one. */
export const numberOr = (typed: string, fallback: number) => {
  const parsed = Number(typed)
  return typed.trim() !== '' && Number.isFinite(parsed) ? parsed : fallback
}

/** What the preview renders from the controls: the numbers resolved, the derivations done. */
export function resolveSlider(values: SliderValues) {
  let min = numberOr(values.min, 0)
  let max = numberOr(values.max, 100)
  if (max <= min) [min, max] = [0, 100]
  const typedStep = numberOr(values.step, 1)
  const step = typedStep > 0 ? typedStep : 1
  const range = values.defaultValue === 'range'
  const span = max - min
  return {
    min,
    max,
    step,
    range,
    defaultValue: range ? [min + span * 0.2, min + span * 0.8] : min + span * 0.4,
    marks: values.marks === NONE ? undefined : [0, 1, 2, 3, 4].map((i) => min + (span * i) / 4),
    valueTooltip: values.valueTooltip === DERIVED ? undefined : values.valueTooltip === 'true',
  }
}

/** A number as the code writes it: no trailing float noise. */
const num = (value: number) => String(Number(value.toFixed(6)))

/**
 * The code for what the preview shows, with every default left out. The
 * value is always written, since it is what decides one handle or two, and
 * with no label the slider is named by `aria-label`, which the types require.
 */
export function sliderCode(values: SliderValues) {
  const r = resolveSlider(values)
  const value = Array.isArray(r.defaultValue)
    ? `[${r.defaultValue.map(num).join(', ')}]`
    : num(r.defaultValue)
  return jsxElement('Slider', [
    values.label
      ? stringAttribute('label', values.label)
      : stringAttribute('aria-label', UNLABELED),
    values.label && values.description && stringAttribute('description', values.description),
    `defaultValue={${value}}`,
    r.min !== 0 && `min={${num(r.min)}}`,
    r.max !== 100 && `max={${num(r.max)}}`,
    r.step !== 1 && `step={${num(r.step)}}`,
    !values.bounds && 'bounds={false}',
    values.bounds && values.minLabel && stringAttribute('minLabel', values.minLabel),
    values.bounds && values.maxLabel && stringAttribute('maxLabel', values.maxLabel),
    r.marks && `marks={[${r.marks.map(num).join(', ')}]}`,
    !values.numberInput && 'numberInput={false}',
    r.valueTooltip !== undefined && (r.valueTooltip ? 'valueTooltip' : 'valueTooltip={false}'),
    r.range &&
      values.thumbLabels &&
      `thumbLabels={[${THUMB_LABELS.map((name) => `"${name}"`).join(', ')}]}`,
    values.disabled && 'disabled',
  ])
}
