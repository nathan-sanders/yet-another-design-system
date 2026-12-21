import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Input } from '../../../src/components/Input'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  union,
  type PropRow,
} from '../../docs/Playground'
import { FIELD_DEFAULTS, VALIDATION_MODES, fieldCode, type FieldValues } from './fieldCode'

/**
 * The Properties tab: a live Field around a required Input, the code for it,
 * and a table of the props a reader sets, each with a control.
 */
export function FieldPlayground() {
  const [values, setValues] = useState(FIELD_DEFAULTS)
  const set =
    <K extends keyof FieldValues>(key: K) =>
    (value: FieldValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'ReactNode',
      description: 'The visible label, and the control’s accessible name. Required.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'description',
      type: 'ReactNode',
      description: 'The sub-label under it, read as the control’s description. Off unless given.',
      control: (
        <TextControl label="description" value={values.description} onChange={set('description')} />
      ),
    },
    {
      name: 'error',
      type: 'ReactNode',
      description:
        'A validation message decided outside the Field. Giving one marks the field invalid too.',
      control: <TextControl label="error" value={values.error} onChange={set('error')} />,
    },
    {
      name: 'invalid',
      type: 'boolean',
      description:
        'Marks the control invalid with no message: a red border and aria-invalid on it.',
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Disables the control inside and fades the label, sub-label and message to 40%.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
    {
      name: 'validationMode',
      type: union(VALIDATION_MODES),
      description: (
        <>
          When the browser’s checks and <Code>validate</Code> run. Defaults to the Form’s, or
          onSubmit. Clear the field to see a message.
        </>
      ),
      control: (
        <ChoiceControl
          label="validationMode"
          value={values.validationMode}
          options={VALIDATION_MODES}
          onChange={set('validationMode')}
        />
      ),
    },
    {
      name: 'nativeLabel',
      type: 'boolean',
      description:
        'Whether the label is a real <label>. Leave it on for an input; turn it off when the control is a button, such as a Select.',
      control: (
        <ToggleControl
          label="nativeLabel"
          checked={values.nativeLabel}
          onChange={set('nativeLabel')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-80">
          <Field
            label={values.label}
            description={values.description || undefined}
            error={values.error || undefined}
            invalid={values.invalid}
            disabled={values.disabled}
            validationMode={values.validationMode}
            nativeLabel={values.nativeLabel}
          >
            <Input required placeholder="Ada Lovelace" />
          </Field>
        </div>
      }
      code={fieldCode(values)}
      rows={rows}
      nameWidth={144}
      note={
        <>
          Every other Base UI <Code>Field.Root</Code> prop passes through: <Code>name</Code>, which
          a Form reads, <Code>validate</Code>, <Code>validationDebounceTime</Code> and{' '}
          <Code>className</Code> among them. The raw parts are under Parts on the Overview.
        </>
      }
    />
  )
}
