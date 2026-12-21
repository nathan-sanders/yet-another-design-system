import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { TextArea } from '../../../src/components/TextArea'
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
  RESIZES,
  SIZES,
  TEXT_AREA_DEFAULTS,
  textAreaCode,
  typedInteger,
  type TextAreaValues,
} from './textAreaCode'

/**
 * The Properties tab: a live TextArea, the code for it, and a table of the
 * props a reader sets, each with a control.
 */
export function TextAreaPlayground() {
  const [values, setValues] = useState(TEXT_AREA_DEFAULTS)
  const set =
    <K extends keyof TextAreaValues>(key: K) =>
    (value: TextAreaValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'aria-label',
      type: 'string',
      description:
        'The name, when no Field labels the text area. Inside a Field, leave it out: the label names it.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'placeholder',
      type: 'string',
      description:
        'An example of the answer, set in italic. Not a label: it goes when typing starts.',
      control: (
        <TextControl label="placeholder" value={values.placeholder} onChange={set('placeholder')} />
      ),
    },
    {
      name: 'defaultValue',
      type: 'string',
      description: (
        <>
          The starting text, when uncontrolled. Use <Code>value</Code> and{' '}
          <Code>onValueChange</Code> to control it.
        </>
      ),
      control: (
        <TextControl
          label="defaultValue"
          value={values.defaultValue}
          onChange={set('defaultValue')}
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description:
        'Changes the padding and the type, not the height: 64, 80 or 88px at three rows. Defaults to default.',
      control: (
        <ChoiceControl
          label="size"
          value={values.size}
          options={SIZES}
          onChange={set('size')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'rows',
      type: 'number',
      description: 'Visible lines of text, which set the height. Defaults to 3.',
      control: <TextControl label="rows" value={values.rows} onChange={set('rows')} numeric />,
    },
    {
      name: 'resize',
      type: union(RESIZES),
      description:
        'Vertical lets the reader pull the field taller, never wider. None is for a fixed-height slot. Defaults to vertical.',
      control: (
        <ChoiceControl
          label="resize"
          value={values.resize}
          options={RESIZES}
          onChange={set('resize')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'maxLength',
      type: 'number',
      description:
        'Shows a count in the corner. It does not stop typing: past the limit the count turns red and the field invalid.',
      control: (
        <TextControl
          label="maxLength"
          value={values.maxLength}
          onChange={set('maxLength')}
          placeholder="None"
          numeric
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description:
        'A red border and aria-invalid, for a text area on its own. Inside a Field, set it on the Field.',
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'The native attribute. Fades the box to 40% and takes it out of the tab order.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-80">
          <TextArea
            // The counter reads `defaultValue` once, so a new one remounts it.
            key={values.defaultValue}
            aria-label={values.ariaLabel || undefined}
            placeholder={values.placeholder || undefined}
            defaultValue={values.defaultValue || undefined}
            size={values.size}
            rows={typedInteger(values.rows)}
            resize={values.resize}
            maxLength={typedInteger(values.maxLength)}
            invalid={values.invalid}
            disabled={values.disabled}
          />
        </div>
      }
      code={textAreaCode(values)}
      rows={rows}
      nameWidth={140}
      note={
        <>
          Every other native <Code>{'<textarea>'}</Code> attribute passes through, including{' '}
          <Code>name</Code>, <Code>required</Code>, <Code>readOnly</Code> and <Code>ref</Code>. The
          native <Code>onChange</Code> does not: use Base UI’s <Code>onValueChange</Code>.{' '}
          <Code>className</Code> goes on the bordered box.
        </>
      }
    />
  )
}
