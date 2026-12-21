import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The FileInput playground's state and the code it writes, as plain data so
 * `fileInputCode.test.ts` can check it without a browser.
 */
export const MODES = ['input', 'dropzone'] as const

export interface FileInputValues {
  ariaLabel: string
  mode: (typeof MODES)[number]
  multiple: boolean
  accept: string
  /** As typed, in bytes: empty means the prop is left out. */
  maxSize: string
  /** As typed: empty means the prop is left out. */
  maxFiles: string
  /** Empty means the default prompt for the mode. */
  placeholder: string
  invalid: boolean
  disabled: boolean
}

export const FILE_INPUT_DEFAULTS: FileInputValues = {
  ariaLabel: 'Attachment',
  mode: 'input',
  multiple: false,
  accept: '',
  maxSize: '',
  maxFiles: '',
  placeholder: '',
  invalid: false,
  disabled: false,
}

/** A typed whole number, or nothing when the field is empty or not one. */
export const typedCount = (value: string) => {
  const number = Number(value.replace(/_/g, ''))
  return value.trim() !== '' && Number.isInteger(number) && number >= 0 ? number : undefined
}

/** Bytes as someone writes them in code: `5_000_000`. */
export const bytesLiteral = (bytes: number) => String(bytes).replace(/\B(?=(\d{3})+(?!\d))/g, '_')

/**
 * The code for what the preview shows: `aria-label` whenever it holds
 * something, the rest only when they differ from the default.
 */
export function fileInputCode(values: FileInputValues) {
  const maxSize = typedCount(values.maxSize)
  const maxFiles = typedCount(values.maxFiles)
  return jsxElement('FileInput', [
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
    values.mode !== FILE_INPUT_DEFAULTS.mode && `mode="${values.mode}"`,
    values.multiple && 'multiple',
    values.accept && stringAttribute('accept', values.accept),
    maxSize !== undefined && `maxSize={${bytesLiteral(maxSize)}}`,
    maxFiles !== undefined && `maxFiles={${maxFiles}}`,
    values.placeholder && stringAttribute('placeholder', values.placeholder),
    values.invalid && 'invalid',
    values.disabled && 'disabled',
  ])
}
