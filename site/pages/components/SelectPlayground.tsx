import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Select } from '../../../src/components/Select'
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
  APPLES,
  FIELD_LABEL,
  NONE,
  PLAYGROUND_START,
  SIZES,
  VALUE_CHOICES,
  selectCode,
  type SelectValues,
} from './selectCode'

const labelOfValue = (value: string) =>
  APPLES.find((apple) => apple.value === value)?.label ?? value

/** The Properties tab: a live Select in its Field, the code for it, and a control per prop. */
export function SelectPlayground() {
  const [values, setValues] = useState(PLAYGROUND_START)
  const set =
    <K extends keyof SelectValues>(key: K) =>
    (value: SelectValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const chosen = values.defaultValue === NONE ? undefined : values.defaultValue

  const rows: PropRow[] = [
    {
      name: 'placeholder',
      type: 'ReactNode',
      description: 'Shown in italic Content/Subtle until a value is chosen. Defaults to Select….',
      control: (
        <TextControl label="placeholder" value={values.placeholder} onChange={set('placeholder')} />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'The trigger’s height: 24, 32 or 40. Defaults to default.',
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
      name: 'hug',
      type: 'boolean',
      description:
        'Shrinks the trigger to its value instead of filling its container. For a filter beside a Button.',
      control: <ToggleControl label="hug" checked={values.hug} onChange={set('hug')} />,
    },
    {
      name: 'multiple',
      type: 'boolean',
      description:
        'Takes several values. Each row gets a checkbox, the trigger reads “Gala +2 more”, and the list opens below the trigger instead of over it.',
      control: (
        <ToggleControl label="multiple" checked={values.multiple} onChange={set('multiple')} />
      ),
    },
    {
      name: 'defaultValue',
      type: 'Value | Value[]',
      description: (
        <>
          The value it starts with: an array when <Code>multiple</Code> is on. For a controlled
          select, pass <Code>value</Code> and <Code>onValueChange</Code> instead.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultValue"
          value={values.defaultValue}
          options={VALUE_CHOICES}
          onChange={set('defaultValue')}
          labelOf={labelOfValue}
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description: 'Draws the trigger’s border in Feedback/Danger and sets aria-invalid.',
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades the trigger to 40% and takes it out of the tab order.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <Field label={FIELD_LABEL} nativeLabel={false} className="w-80">
          <Select
            // `defaultValue` is read once, and its shape follows `multiple`,
            // so a change to either remounts the select.
            key={`${values.multiple}-${values.defaultValue}`}
            placeholder={values.placeholder}
            size={values.size}
            hug={values.hug}
            multiple={values.multiple}
            defaultValue={chosen && (values.multiple ? [chosen] : chosen)}
            invalid={values.invalid}
            disabled={values.disabled}
          >
            {APPLES.map(({ value, label }) => (
              <Select.Item key={value} value={value}>
                {label}
              </Select.Item>
            ))}
          </Select>
        </Field>
      }
      code={selectCode(values)}
      rows={rows}
      nameWidth={140}
      note={
        <>
          Base UI’s Select.Root props pass through, among them <Code>value</Code>,{' '}
          <Code>onValueChange</Code>, <Code>open</Code>, <Code>onOpenChange</Code>,{' '}
          <Code>name</Code>, <Code>required</Code> and <Code>readOnly</Code>, with{' '}
          <Code>className</Code> going to the trigger. Without a Field, give it an{' '}
          <Code>aria-label</Code>. The rows’ own props are on <Code>Select.Item</Code> and{' '}
          <Code>Select.Group</Code>, listed under Parts on the Overview.
        </>
      }
    />
  )
}
