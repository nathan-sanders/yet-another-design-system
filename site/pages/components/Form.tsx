import { useState } from 'react'

import { Button } from '../../../src/components/Button'
import { Checkbox } from '../../../src/components/Checkbox'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Form, type FormErrors } from '../../../src/components/Form'
import { Input } from '../../../src/components/Input'
import { Select } from '../../../src/components/Select'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { FormPlayground } from './FormPlayground'

/**
 * Every form on this page submits to nothing. The handler still has to be
 * there: a `<form>` without one navigates the page on submit.
 */
const ignore = () => {}

const heroCode = `<Form onFormSubmit={save}>
  <Field name="name" label="Full name">
    <Input required autoComplete="name" placeholder="Ada Lovelace" />
  </Field>
  <Field name="email" label="Email" description="We'll only use it to sign you in">
    <Input type="email" required autoComplete="email" placeholder="ada@example.com" />
  </Field>
  <Field name="role" label="Role" nativeLabel={false}>
    <Select required placeholder="Select role…">
      <Select.Item value="designer">Designer</Select.Item>
      <Select.Item value="engineer">Engineer</Select.Item>
      <Select.Item value="manager">Manager</Select.Item>
    </Select>
  </Field>
  <Field name="terms" label="Terms">
    <Checkbox required label="I accept the terms of service" />
  </Field>
  <Form.Actions>
    <Button appearance="secondary">Cancel</Button>
    <Button type="submit">Create account</Button>
  </Form.Actions>
</Form>`

const rowsCode = `<Form onFormSubmit={save}>
  <Form.Row>
    <Field name="first" label="First name">
      <Input autoComplete="given-name" />
    </Field>
    <Field name="last" label="Last name">
      <Input autoComplete="family-name" />
    </Field>
  </Form.Row>
  <Field name="street" label="Street address">
    <Input autoComplete="street-address" />
  </Field>
  <Form.Row>
    <Field name="city" label="City">
      <Input autoComplete="address-level2" />
    </Field>
    <Field name="state" label="State">
      <Input autoComplete="address-level1" />
    </Field>
    <Field name="zip" label="ZIP">
      <Input autoComplete="postal-code" inputMode="numeric" />
    </Field>
  </Form.Row>
  <Form.Actions>
    <Button appearance="secondary">Cancel</Button>
    <Button type="submit">Save address</Button>
  </Form.Actions>
</Form>`

const actionsCode = `<Form.Actions>
  <Button appearance="secondary">Cancel</Button>
  <Button type="submit">Save</Button>
</Form.Actions>
<Form.Actions align="start">…</Form.Actions>
<Form.Actions align="stretch">…</Form.Actions>`

const serverErrorsCode = `const [errors, setErrors] = useState<FormErrors>({})

<Form
  errors={errors}
  onFormSubmit={async (values) => {
    const result = await register(values)
    setErrors(result.errors ?? {})
  }}
>
  <Field name="email" label="Email">
    <Input type="email" required defaultValue="taken@example.com" />
  </Field>
  <Form.Actions>
    <Button type="submit">Continue</Button>
  </Form.Actions>
</Form>`

const validateCode = `<Form validationMode="onBlur" onFormSubmit={save}>
  <Field
    name="username"
    label="Username"
    validate={(value) => (/\\s/.test(String(value)) ? "No spaces in a username" : null)}
  >
    <Input required placeholder="ada" />
  </Field>
  <Field name="password" label="Password">
    <Input type="password" required autoComplete="new-password" />
  </Field>
  <Field
    name="confirm"
    label="Confirm password"
    validationMode="onChange"
    validate={(value, values) => (value === values.password ? null : "Passwords do not match")}
  >
    <Input type="password" required autoComplete="new-password" />
  </Field>
  <Form.Actions>
    <Button type="submit">Create account</Button>
  </Form.Actions>
</Form>`

/**
 * The ServerErrors story's form: the first Continue comes back with the email
 * taken, after a pretend round trip, and the message clears as you edit.
 */
function ServerErrorsForm() {
  const [errors, setErrors] = useState<FormErrors>({})
  const [saving, setSaving] = useState(false)

  return (
    <Form
      errors={errors}
      onFormSubmit={async (values) => {
        setSaving(true)
        await new Promise((resolve) => setTimeout(resolve, 200))
        setSaving(false)
        setErrors(
          values.email === 'taken@example.com' ? { email: 'That email is already registered' } : {},
        )
      }}
    >
      <Field name="email" label="Email">
        <Input type="email" required defaultValue="taken@example.com" />
      </Field>
      <Form.Actions>
        <Button type="submit" disabled={saving}>
          {saving ? 'Checking…' : 'Continue'}
        </Button>
      </Form.Actions>
    </Form>
  )
}

/**
 * Form paints no color of its own: its three recipes are layout. The color it
 * brings out is the validation message, which Field renders.
 */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Message on Canvas',
    foreground: 'content-danger',
    background: 'surface-canvas',
    against: 'The italic validation message under a field, on the page.',
  },
  {
    part: 'Message on a card',
    foreground: 'content-danger',
    background: 'surface-background-primary',
    against: 'The same message on Background Primary, for a form inside a Card or Panel.',
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-form--playground"
          code={heroCode}
          description="A sign-up form. Submit it empty: nothing is sent, every field is marked, and the first one takes focus."
          preview={
            <div className="w-96">
              <Form onFormSubmit={ignore}>
                <Field name="name" label="Full name">
                  <Input required autoComplete="name" placeholder="Ada Lovelace" />
                </Field>
                <Field name="email" label="Email" description="We'll only use it to sign you in">
                  <Input type="email" required autoComplete="email" placeholder="ada@example.com" />
                </Field>
                <Field name="role" label="Role" nativeLabel={false}>
                  <Select required placeholder="Select role…">
                    <Select.Item value="designer">Designer</Select.Item>
                    <Select.Item value="engineer">Engineer</Select.Item>
                    <Select.Item value="manager">Manager</Select.Item>
                  </Select>
                </Field>
                <Field name="terms" label="Terms">
                  <Checkbox required label="I accept the terms of service" />
                </Field>
                <Form.Actions>
                  <Button appearance="secondary">Cancel</Button>
                  <Button type="submit">Create account</Button>
                </Form.Actions>
              </Form>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Form" registry="form">
          Form is the <Code>{'<form>'}</Code> a set of Fields sits in. It decides when their values
          are checked, keeps submit from sending anything until every field passes, and hands you
          the values keyed by each Field’s <Code>name</Code>. It stacks fields 16px apart; Form.Row
          puts fields that belong together side by side, and Form.Actions is the button row. For a
          single control that only needs a message, Field’s <Code>error</Code> is enough.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-rows"
              title="Form.Row — Fields side by side"
              subtitle="First and last name, city, state and ZIP"
            >
              <ExampleCard
                storybook="components-form--rows"
                code={rowsCode}
                description="Equal columns 16px apart, from 640px of window up. Narrower, the row stacks into one column."
                preview={
                  <div className="w-[28rem]">
                    <Form onFormSubmit={ignore}>
                      <Form.Row>
                        <Field name="first" label="First name">
                          <Input autoComplete="given-name" />
                        </Field>
                        <Field name="last" label="Last name">
                          <Input autoComplete="family-name" />
                        </Field>
                      </Form.Row>
                      <Field name="street" label="Street address">
                        <Input autoComplete="street-address" />
                      </Field>
                      <Form.Row>
                        <Field name="city" label="City">
                          <Input autoComplete="address-level2" />
                        </Field>
                        <Field name="state" label="State">
                          <Input autoComplete="address-level1" />
                        </Field>
                        <Field name="zip" label="ZIP">
                          <Input autoComplete="postal-code" inputMode="numeric" />
                        </Field>
                      </Form.Row>
                      <Form.Actions>
                        <Button appearance="secondary">Cancel</Button>
                        <Button type="submit">Save address</Button>
                      </Form.Actions>
                    </Form>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-actions"
              title="Form.Actions — Alignment"
              subtitle="End, start and stretch"
            >
              <ExampleCard
                storybook="components-form--actions-alignment"
                code={actionsCode}
                description={
                  <>
                    End is the default. Stretch stacks the buttons full width with the last one, the
                    primary, on top, so the children stay in the Cancel-then-Submit order the other
                    two use.
                  </>
                }
                preview={
                  <div className="flex w-96 flex-col gap-8">
                    {(['end', 'start', 'stretch'] as const).map((align) => (
                      <Form key={align} aria-label={`Actions ${align}`} onFormSubmit={ignore}>
                        <Field name={`${align}-email`} label="Email">
                          <Input type="email" defaultValue="ada@example.com" />
                        </Field>
                        <Form.Actions align={align}>
                          <Button appearance="secondary">Cancel</Button>
                          <Button type="submit">Save</Button>
                        </Form.Actions>
                      </Form>
                    ))}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-server-errors"
              title="Form — Server errors"
              subtitle="A message the browser could not have known"
            >
              <ExampleCard
                storybook="components-form--server-errors"
                code={serverErrorsCode}
                description={
                  <>
                    Press Continue. The pretend server says the email is taken, and the message
                    lands under the field through <Code>errors</Code>, keyed by its{' '}
                    <Code>name</Code>. Edit the field and it clears.
                  </>
                }
                preview={
                  <div className="w-96">
                    <ServerErrorsForm />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-validate"
              title="Form — Validate"
              subtitle="Rules the browser can’t check"
            >
              <ExampleCard
                storybook="components-form--validate"
                code={validateCode}
                description={
                  <>
                    The form checks each field as it is left. Confirm password overrides that with
                    its own <Code>validationMode</Code>, and its <Code>validate</Code> reads the
                    other values.
                  </>
                }
                preview={
                  <div className="w-96">
                    <Form validationMode="onBlur" onFormSubmit={ignore}>
                      <Field
                        name="username"
                        label="Username"
                        validate={(value) =>
                          /\s/.test(String(value)) ? 'No spaces in a username' : null
                        }
                      >
                        <Input required placeholder="ada" />
                      </Field>
                      <Field name="password" label="Password">
                        <Input type="password" required autoComplete="new-password" />
                      </Field>
                      <Field
                        name="confirm"
                        label="Confirm password"
                        validationMode="onChange"
                        validate={(value, values) =>
                          value === values.password ? null : 'Passwords do not match'
                        }
                      >
                        <Input type="password" required autoComplete="new-password" />
                      </Field>
                      <Form.Actions>
                        <Button type="submit">Create account</Button>
                      </Form.Actions>
                    </Form>
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>Form comes with two layout parts and the raw primitive under the same name.</Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'Props']}
            first={180}
            rows={[
              [
                'Form',
                <>
                  <Code>validationMode</Code>, <Code>errors</Code>, <Code>onFormSubmit</Code> and{' '}
                  <Code>actionsRef</Code>, plus every native <Code>{'<form>'}</Code> attribute. See
                  Properties.
                </>,
              ],
              [
                'Form.Row',
                <>
                  Two or three Fields in equal columns, 16px apart, from 640px of window up; one
                  column below. Takes any <Code>{'<div>'}</Code> attribute.
                </>,
              ],
              [
                'Form.Actions',
                <>
                  <Code>align</Code>: <Code>'end'</Code> (the default), <Code>'start'</Code> or{' '}
                  <Code>'stretch'</Code>, which stacks the buttons full width with the last child on
                  top. Buttons sit 8px apart.
                </>,
              ],
              [
                'Form.Root',
                'Base UI’s Form itself, without the 16px column, for a form that wants a layout of its own.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Form',
                <>
                  A <Code>{'<form noValidate>'}</Code>, stacking what is inside it 16px apart.
                </>,
              ],
              [
                'Field',
                <>
                  One per control, carrying the label, the message and the <Code>name</Code> the
                  value is submitted under.
                </>,
              ],
              ['Row', 'Optional. Fields that answer one question, side by side.'],
              [
                'Actions',
                <>
                  The button row, last. The submitting button is <Code>type="submit"</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Form/CLAUDE.md and the Figma Docs page (`↪ Form`).
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Put every control in a Field, and put <Code>name</Code> on the Field, so the form
                  can find the field that failed.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Let the browser check what it can — required, email, a pattern — and keep{' '}
                  <Code>validate</Code> for the rules it cannot.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Show server errors through <Code>errors</Code>, keyed by the field’s{' '}
                  <Code>name</Code>. They clear on their own when the person edits that field.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Put the Submit button in Form Actions and make it <Code>type="submit"</Code>, so
                  Enter in any field submits.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Pair fields in a Row only when they belong together — first and last name, city and state.',
            },
            {
              kind: 'dont',
              text: 'Do not validate on every keystroke by default. The form checks on submit and only then follows the field as it changes.',
            },
            {
              kind: 'dont',
              text: 'Do not put unrelated fields side by side. A Row reads as one question.',
            },
            {
              kind: 'dont',
              text: 'Do not disable Submit until the form is valid. Submit, and let the first invalid field take focus.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not wrap a single control in a Form just to get a message. Field’s{' '}
                  <Code>error</Code> does that on its own.
                </>
              ),
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            Form adds no keys of its own: every control inside keeps its own. What it changes is
            what submitting does.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Enter in a text field',
                <>
                  Submits the form, as a native form does, when it has a <Code>type="submit"</Code>{' '}
                  button. Button defaults to <Code>type="button"</Code>, so a form without one can’t
                  be submitted this way.
                </>,
              ],
              [
                'Submit',
                'Every Field is checked first. If any fails, nothing is sent and focus moves to the first invalid control in page order, with its text selected when it is an input.',
              ],
              [
                'Tab',
                <>
                  Moves through the fields and buttons in the order they are written. With{' '}
                  <Code>align="stretch"</Code>, the buttons are reversed in the page as well as on
                  screen, so Tab reaches the primary first, where it is drawn.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  A native <Code>{'<form>'}</Code>. It becomes a form landmark only once it has a
                  name: <Code>aria-label</Code>, or <Code>aria-labelledby</Code> pointing at the
                  heading above it.
                </>,
              ],
              [
                'Validation',
                <>
                  The form is <Code>noValidate</Code>, so the browser’s own bubbles never appear.
                  Each message is the Field’s, wired to its control through{' '}
                  <Code>aria-describedby</Code>, and the control gets <Code>aria-invalid</Code>.
                </>,
              ],
              [
                'Announcing',
                'The message is not a live region. Focus moving to the first invalid field is what brings it to a screen reader: the field’s name, its invalid state and the message are read as it lands.',
              ],
              [
                'Server errors',
                <>
                  An <Code>errors</Code> entry shows the same way. When it arrives after a submit,
                  focus moves to the first invalid field again. It clears when that field is edited.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Form paints no color of its own. The one it brings out is the validation message, which
            Field renders, measured here live in both themes at this page’s neutral ramp against the
            two surfaces a form sits on. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3). The controls’ own
            pairs are on their pages.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Form, Form.Row and Form.Actions, one page, in the template of Button's three frames. */
export function FormPage() {
  return (
    <ComponentPage
      title="Form"
      source="src/components/Form"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <FormPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
