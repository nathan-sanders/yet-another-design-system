import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { FileInput } from '../../../src/components/FileInput'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  FILE_INPUT_DEFAULTS,
  MODES,
  fileInputCode,
  typedCount,
  type FileInputValues,
} from './fileInputCode'

/**
 * The Properties tab: a live FileInput, the code for it, and a table of the
 * props a reader sets, each with a control.
 */
export function FileInputPlayground() {
  const [values, setValues] = useState(FILE_INPUT_DEFAULTS)
  const set =
    <K extends keyof FileInputValues>(key: K) =>
    (value: FileInputValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'aria-label',
      type: 'string',
      description:
        'The name, when no Field labels the input. Inside a Field, leave it out: the label names it.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'mode',
      type: union(MODES),
      description:
        'Input is a compact 32px field. Dropzone is a dashed area that also takes dropped files, with the chosen files listed under it. Defaults to input.',
      control: (
        <ChoiceControl
          label="mode"
          value={values.mode}
          options={MODES}
          onChange={set('mode')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'multiple',
      type: 'boolean',
      description:
        'The native attribute. Allows more than one file; a new choice still replaces the old one.',
      control: (
        <ToggleControl label="multiple" checked={values.multiple} onChange={set('multiple')} />
      ),
    },
    {
      name: 'accept',
      type: 'string',
      description: (
        <>
          Accepted types in the native format: <Code>image/*</Code>, <Code>.pdf,.docx</Code>. The
          picker filters by it, and a drop is checked against it.
        </>
      ),
      control: (
        <TextControl
          label="accept"
          value={values.accept}
          onChange={set('accept')}
          placeholder="Any type"
        />
      ),
    },
    {
      name: 'maxSize',
      type: 'number',
      description: 'The largest accepted file, in bytes. Larger ones are turned away.',
      control: (
        <TextControl
          label="maxSize"
          value={values.maxSize}
          onChange={set('maxSize')}
          placeholder="No limit"
          numeric
        />
      ),
    },
    {
      name: 'maxFiles',
      type: 'number',
      description: (
        <>
          With <Code>multiple</Code>, the most files kept. Extras are turned away.
        </>
      ),
      control: (
        <TextControl
          label="maxFiles"
          value={values.maxFiles}
          onChange={set('maxFiles')}
          placeholder="No limit"
          numeric
        />
      ),
    },
    {
      name: 'placeholder',
      type: 'string',
      description:
        'The text while nothing is chosen. Defaults to “Choose file”, or “Drag a file here or click to browse” in a dropzone, plural with multiple.',
      control: (
        <TextControl label="placeholder" value={values.placeholder} onChange={set('placeholder')} />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description:
        'A red border and aria-invalid, for a file input on its own. Inside a Field, set it on the Field.',
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description:
        'The native attribute. Fades the box to 40%, takes it out of the tab order and disables its remove buttons.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-80">
          <FileInput
            // Turning multiple on or off starts a fresh choice.
            key={String(values.multiple)}
            aria-label={values.ariaLabel || undefined}
            mode={values.mode}
            multiple={values.multiple}
            accept={values.accept || undefined}
            maxSize={typedCount(values.maxSize)}
            maxFiles={typedCount(values.maxFiles)}
            placeholder={values.placeholder || undefined}
            invalid={values.invalid}
            disabled={values.disabled}
          />
        </div>
      }
      code={fileInputCode(values)}
      rows={rows}
      nameWidth={124}
      note={
        <>
          <Code>value</Code> (a <Code>File[]</Code>, at most one without <Code>multiple</Code>) and{' '}
          <Code>onValueChange</Code> are the controlled pair. <Code>onFileReject</Code> hands back
          what the limits turned away, each with a <Code>message</Code> for the Field’s{' '}
          <Code>error</Code>. Every other native <Code>{'<input>'}</Code> attribute passes through,
          including <Code>name</Code>, <Code>required</Code> and <Code>ref</Code>.{' '}
          <Code>className</Code> goes on the outermost element.
        </>
      }
    />
  )
}
