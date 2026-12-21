import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The ProgressBar playground's state and the code it writes, as plain data so
 * `progressBarCode.test.ts` can check it without a browser.
 */
export const TYPES = ['default', 'success', 'warning', 'danger'] as const

export type ProgressMark = number | { value: number; label?: string }

/** The marks control's choices: none, one labeled target, or three bare ticks. */
export const MARKS: Record<string, { marks?: ProgressMark[]; code?: string }> = {
  None: {},
  'Free tier': {
    marks: [{ value: 80, label: 'Free tier' }],
    code: 'marks={[{ value: 80, label: "Free tier" }]}',
  },
  Quarters: { marks: [25, 50, 75], code: 'marks={[25, 50, 75]}' },
}

export interface ProgressBarValues {
  label: string
  /** Empty leaves `label` out, and `aria-label` names the bar instead. */
  ariaLabel: string
  /** As typed: empty means `value={null}`, the indeterminate bar. */
  value: string
  max: string
  type: (typeof TYPES)[number]
  valueLabel: boolean
  labelHidden: boolean
  marks: keyof typeof MARKS
  disabled: boolean
}

export const PROGRESS_BAR_DEFAULTS: ProgressBarValues = {
  label: 'Uploading files',
  ariaLabel: '',
  value: '45',
  max: '100',
  type: 'default',
  valueLabel: false,
  labelHidden: false,
  marks: 'None',
  disabled: false,
}

/**
 * The code for what the preview shows. `value` is always written, since an
 * empty field is `null` and not the default; the rest only when they differ.
 */
export function progressBarCode(values: ProgressBarValues) {
  const value = typedNumber(values.value)
  const max = typedNumber(values.max)
  return jsxElement('ProgressBar', [
    values.label && stringAttribute('label', values.label),
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
    `value={${value ?? 'null'}}`,
    max !== undefined && max !== 100 && `max={${max}}`,
    values.type !== PROGRESS_BAR_DEFAULTS.type && `type="${values.type}"`,
    values.valueLabel && 'valueLabel',
    values.labelHidden && 'labelHidden',
    MARKS[values.marks].code,
    values.disabled && 'disabled',
  ])
}
