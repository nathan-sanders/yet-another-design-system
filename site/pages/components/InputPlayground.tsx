import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Input } from '../../../src/components/Input'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { APPEARANCES, INPUT_DEFAULTS, SIZES, TYPES, inputCode, type InputValues } from './inputCode'

/**
 * The Properties tab: a live Input, the code for it, and a table of the props
 * a reader sets, each with a control. InputGroup's props are in the Overview's
 * Parts section.
 */
export function InputPlayground() {
  const [values, setValues] = useState(INPUT_DEFAULTS)
  const set =
    <K extends keyof InputValues>(key: K) =>
    (value: InputValues[K]) =>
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
      name: 'type',
      type: 'HTMLInputTypeAttribute',
      description: 'The native attribute. Defaults to text.',
      control: (
        <ChoiceControl label="type" value={values.type} options={TYPES} onChange={set('type')} />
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
      name: 'size',
      type: union(SIZES),
      description: '24, 32 or 40px tall, Button’s scale. Defaults to default.',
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
      name: 'appearance',
      type: union(APPEARANCES),
      description:
        'Ghost has no fill or border until you hover or focus it. For a search entry with an icon or label beside it.',
      control: (
        <ChoiceControl
          label="appearance"
          value={values.appearance}
          options={APPEARANCES}
          onChange={set('appearance')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description:
        'A red border and aria-invalid, for an input on its own. Inside a Field, set it on the Field.',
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
          <Input
            aria-label={values.ariaLabel || undefined}
            type={values.type}
            placeholder={values.placeholder || undefined}
            size={values.size}
            appearance={values.appearance}
            invalid={values.invalid}
            disabled={values.disabled}
          />
        </div>
      }
      code={inputCode(values)}
      rows={rows}
      nameWidth={124}
      typeWidth={200}
      note={
        <>
          Every other native <Code>{'<input>'}</Code> attribute passes through, including{' '}
          <Code>value</Code>, <Code>defaultValue</Code>, <Code>name</Code>, <Code>required</Code>,{' '}
          <Code>onChange</Code> and <Code>ref</Code>, as does Base UI’s <Code>onValueChange</Code>.{' '}
          <Code>className</Code> goes on the bordered box. InputGroup’s props, and its parts’, are
          under Parts on the Overview.
        </>
      }
    />
  )
}
