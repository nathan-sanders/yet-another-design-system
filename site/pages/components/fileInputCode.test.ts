import { describe, expect, it } from 'vitest'

import { FILE_INPUT_DEFAULTS, bytesLiteral, fileInputCode, typedCount } from './fileInputCode'

describe('fileInputCode', () => {
  it('writes the name and leaves every default out', () => {
    expect(fileInputCode(FILE_INPUT_DEFAULTS)).toBe('<FileInput aria-label="Attachment" />')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      fileInputCode({
        ...FILE_INPUT_DEFAULTS,
        ariaLabel: '',
        accept: '.pdf,.docx',
        maxSize: '5000000',
        invalid: true,
      }),
    ).toBe('<FileInput accept=".pdf,.docx" maxSize={5_000_000} invalid />')
  })

  it('leaves out a limit that is empty or not a whole number', () => {
    expect(fileInputCode({ ...FILE_INPUT_DEFAULTS, maxSize: 'lots', maxFiles: '2.5' })).toBe(
      '<FileInput aria-label="Attachment" />',
    )
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      fileInputCode({
        ...FILE_INPUT_DEFAULTS,
        ariaLabel: 'Photos',
        mode: 'dropzone',
        multiple: true,
        accept: 'image/*',
        maxSize: '10_000_000',
        maxFiles: '3',
      }),
    ).toBe(`<FileInput
  aria-label="Photos"
  mode="dropzone"
  multiple
  accept="image/*"
  maxSize={10_000_000}
  maxFiles={3}
/>`)
  })
})

describe('typedCount and bytesLiteral', () => {
  it('read a typed number with or without separators, and write one back', () => {
    expect(typedCount('1_000')).toBe(1000)
    expect(typedCount('')).toBeUndefined()
    expect(bytesLiteral(184000)).toBe('184_000')
    expect(bytesLiteral(512)).toBe('512')
  })
})
