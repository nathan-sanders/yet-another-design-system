import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Resize playground's state and the code it writes, as plain data so
 * `resizeCode.test.ts` can check it without a browser.
 */
export const ORIENTATIONS = ['vertical', 'horizontal'] as const
export const SIZED = ['before', 'after'] as const

/** The valueText control's choices. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'
export const PIXELS = 'pixels'
export const VALUE_TEXTS = [NONE, PIXELS] as const

/** The stories' ranges: a sidebar 160–480 wide, a preview 96–320 tall. */
export const RANGES = {
  vertical: { value: '240', min: '160', max: '480' },
  horizontal: { value: '160', min: '96', max: '320' },
} as const

export interface ResizeValues {
  label: string
  orientation: (typeof ORIENTATIONS)[number]
  /** Numbers as typed: empty or not a number falls back. */
  value: string
  min: string
  max: string
  unit: string
  step: string
  /** Empty means left out, which is `step`. */
  largeStep: string
  valueText: (typeof VALUE_TEXTS)[number]
  sized: (typeof SIZED)[number]
}

/** Where the playground starts: the stories' sidebar, stepping 8 and 40. */
export const RESIZE_START: ResizeValues = {
  label: 'Resize Sidebar',
  orientation: 'vertical',
  ...RANGES.vertical,
  unit: '1',
  step: '8',
  largeStep: '40',
  valueText: PIXELS,
  sized: 'before',
}

/** The value as the handle gets it, so the code and the preview agree on a bad entry. */
export function numbers(values: ResizeValues) {
  const range = RANGES[values.orientation]
  const step = typedNumber(values.step) ?? 1
  return {
    value: typedNumber(values.value) ?? Number(range.value),
    min: typedNumber(values.min) ?? Number(range.min),
    max: typedNumber(values.max) ?? Number(range.max),
    unit: typedNumber(values.unit) ?? 1,
    step,
    largeStep: typedNumber(values.largeStep) ?? step,
  }
}

export const PIXELS_CODE = 'valueText={(value) => `${value} pixels`}'

/**
 * The state the handle reads and writes, then the handle. The component's
 * own defaults (`unit` 1, `step` 1, `largeStep` equal to `step`, `sized`
 * before) are left out; `label`, `orientation`, `value`, `min`, `max` and
 * `onResize` are required, so always written.
 */
export function resizeCode(values: ResizeValues) {
  const n = numbers(values)
  const element = jsxElement('ResizeHandle', [
    stringAttribute('label', values.label),
    `orientation="${values.orientation}"`,
    'value={size}',
    `min={${n.min}}`,
    `max={${n.max}}`,
    'onResize={setSize}',
    n.unit !== 1 && `unit={${n.unit}}`,
    n.step !== 1 && `step={${n.step}}`,
    n.largeStep !== n.step && `largeStep={${n.largeStep}}`,
    values.valueText === PIXELS && PIXELS_CODE,
    values.sized !== 'before' && `sized="${values.sized}"`,
  ])
  return `const [size, setSize] = useState(${n.value})\n\n${element}`
}
