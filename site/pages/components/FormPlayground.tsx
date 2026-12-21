import { useMemo, useState } from 'react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Form } from '../../../src/components/Form'
import { Input } from '../../../src/components/Input'
import { ChoiceControl, Playground, TextControl, union, type PropRow } from '../../docs/Playground'
import { FORM_DEFAULTS, VALIDATION_MODES, formCode, type FormPlaygroundValues } from './formCode'

/**
 * The Properties tab: a live sign-up Form, the code for it, and a table of the
 * props a reader sets, each with a control. Form.Row's and Form.Actions' props
 * are in the Overview's Parts section.
 */
export function FormPlayground() {
  const [values, setValues] = useState(FORM_DEFAULTS)
  const set =
    <K extends keyof FormPlaygroundValues>(key: K) =>
    (value: FormPlaygroundValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  // One object per message, not per render: Form watches `errors` by
  // reference, and a fresh one would undo the field clearing its own entry.
  const errors = useMemo(
    () => (values.emailError ? { email: values.emailError } : undefined),
    [values.emailError],
  )

  const rows: PropRow[] = [
    {
      name: 'validationMode',
      type: union(VALIDATION_MODES),
      description:
        'When fields are checked. onSubmit, the default, waits for the first submit, then follows each field as it changes. A Field’s own validationMode wins.',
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
      name: 'errors',
      type: 'FormErrors',
      description: (
        <>
          Messages from the server, keyed by Field <Code>name</Code>. A field’s entry clears when
          its value changes. Hold it in state. Here, the email field’s message.
        </>
      ),
      control: (
        <TextControl
          label="errors"
          value={values.emailError}
          placeholder="Email’s message"
          onChange={set('emailError')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        'A name for the form, which makes it a form landmark. Or aria-labelledby a heading above it.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-80">
          {/* Remounted when the mode changes, so the new mode starts from a
              form nobody has submitted yet. The handler is a no-op, but it
              has to be there: without one, submitting navigates the page. */}
          <Form
            key={values.validationMode}
            validationMode={values.validationMode}
            errors={errors}
            aria-label={values.ariaLabel || undefined}
            onFormSubmit={() => {}}
          >
            <Field name="name" label="Full name">
              <Input required autoComplete="name" placeholder="Ada Lovelace" />
            </Field>
            <Field name="email" label="Email" description="We'll only use it to sign you in">
              <Input type="email" required autoComplete="email" placeholder="ada@example.com" />
            </Field>
            <Form.Actions>
              <Button appearance="secondary">Cancel</Button>
              <Button type="submit">Create account</Button>
            </Form.Actions>
          </Form>
        </div>
      }
      code={formCode(values)}
      rows={rows}
      nameWidth={152}
      note={
        <>
          Submit the preview empty to see the first invalid field take focus.{' '}
          <Code>onFormSubmit</Code> receives the values keyed by Field <Code>name</Code>, and only
          once every field is valid. <Code>actionsRef</Code> gives a <Code>FormHandle</Code> with{' '}
          <Code>validate(fieldName?)</Code>. Every other native <Code>{'<form>'}</Code> attribute
          passes through, including <Code>onSubmit</Code>, <Code>action</Code>,{' '}
          <Code>className</Code> and <Code>ref</Code>. Form.Row’s and Form.Actions’ props are under
          Parts on the Overview.
        </>
      }
    />
  )
}
