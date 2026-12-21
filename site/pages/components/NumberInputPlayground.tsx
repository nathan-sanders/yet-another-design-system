import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { NumberInput } from '../../../src/components/NumberInput'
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
  APPEARANCES,
  NUMBER_INPUT_DEFAULTS,
  SIZES,
  numberInputCode,
  type NumberInputValues,
} from './numberInputCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: a live NumberInput, the code for it, and a table of the
 * props a reader sets, each with a control.
 */
export function NumberInputPlayground() {
  const [values, setValues] = useState(NUMBER_INPUT_DEFAULTS)
  const set =
    <K extends keyof NumberInputValues>(key: K) =>
    (value: NumberInputValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const number = (name: 'defaultValue' | 'min' | 'max' | 'step', placeholder?: string) => (
    <TextControl
      label={name}
      value={values[name]}
      onChange={set(name)}
      placeholder={placeholder}
      numeric
    />
  )

  const rows: PropRow[] = [
    {
      name: 'aria-label',
      type: 'string',
      description:
        'The name, when no Field labels the field. Inside a Field, leave it out: the label names it.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'defaultValue',
      type: 'number',
      description: (
        <>
          The starting number, when uncontrolled. Use <Code>value</Code> and{' '}
          <Code>onValueChange</Code> to control it.
        </>
      ),
      control: number('defaultValue', 'None'),
    },
    {
      name: 'min',
      type: 'number',
      description: 'The lowest value. Decrease disables itself here, and Home jumps to it.',
      control: number('min', 'None'),
    },
    {
      name: 'max',
      type: 'number',
      description: 'The highest value. Increase disables itself here, and End jumps to it.',
      control: number('max', 'None'),
    },
    {
      name: 'step',
      type: "number | 'any'",
      description:
        'How far the buttons and the arrow keys move the value. Defaults to 1. Shift steps by largeStep (10), Alt by smallStep (0.1).',
      control: number('step', '1'),
    },
    {
      name: 'placeholder',
      type: 'string',
      description: 'Shown, in italic, while the field is empty.',
      control: (
        <TextControl label="placeholder" value={values.placeholder} onChange={set('placeholder')} />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: '24, 32 or 40px tall, Input’s scale. Defaults to default.',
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
      description: 'Ghost has no fill or border until you hover or focus it.',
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
      name: 'steppers',
      type: 'boolean',
      description:
        'The − and + buttons at each end. On by default, and the value centers between them; off, it reads left-aligned.',
      control: (
        <ToggleControl label="steppers" checked={values.steppers} onChange={set('steppers')} />
      ),
    },
    {
      name: 'units',
      type: 'ReactNode',
      description: 'A unit inside the field, after the number: %, GB.',
      control: <TextControl label="units" value={values.units} onChange={set('units')} />,
    },
    {
      name: 'scrubbable',
      type: 'boolean',
      description: 'A leading grip that changes the value as you drag it sideways.',
      control: (
        <ToggleControl
          label="scrubbable"
          checked={values.scrubbable}
          onChange={set('scrubbable')}
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description:
        'A red border and aria-invalid, for a field on its own. Inside a Field, set it on the Field.',
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades the box to 40% and takes the field out of the tab order.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
    {
      name: 'readOnly',
      type: 'boolean',
      description:
        'Still focusable, but the arrow keys and both buttons stop changing the value. Not dimmed.',
      control: (
        <ToggleControl label="readOnly" checked={values.readOnly} onChange={set('readOnly')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-60">
          <NumberInput
            // Uncontrolled: a new starting number remounts it.
            key={values.defaultValue}
            aria-label={values.ariaLabel || undefined}
            defaultValue={typedNumber(values.defaultValue)}
            min={typedNumber(values.min)}
            max={typedNumber(values.max)}
            step={typedNumber(values.step)}
            placeholder={values.placeholder || undefined}
            size={values.size}
            appearance={values.appearance}
            steppers={values.steppers}
            units={values.units || undefined}
            scrubbable={values.scrubbable}
            invalid={values.invalid}
            disabled={values.disabled}
            readOnly={values.readOnly}
          />
        </div>
      }
      code={numberInputCode(values)}
      rows={rows}
      nameWidth={140}
      note={
        <>
          The rest of Base UI’s NumberField.Root props pass through, including <Code>value</Code>,{' '}
          <Code>onValueChange</Code>, <Code>name</Code>, <Code>required</Code>,{' '}
          <Code>largeStep</Code>, <Code>smallStep</Code>, <Code>format</Code> (any{' '}
          <Code>Intl.NumberFormatOptions</Code>) and <Code>locale</Code>. <Code>className</Code>{' '}
          goes on the bordered box. The raw parts (<Code>NumberInput.Root</Code>,{' '}
          <Code>.Increment</Code> and the rest) are attached for a different shape.
        </>
      }
    />
  )
}
