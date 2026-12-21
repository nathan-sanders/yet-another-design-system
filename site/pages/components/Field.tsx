import { AtSign, Search } from 'lucide-react'

import { Checkbox } from '../../../src/components/Checkbox'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Input, InputGroup } from '../../../src/components/Input'
import { Radio } from '../../../src/components/Radio'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { FieldPlayground } from './FieldPlayground'

const heroCode = `<Field label="Display name" description="Shown next to your comments">
  <Input placeholder="Ada Lovelace" />
</Field>`

const errorCode = `<Field
  label="Email"
  description="We'll only use it to sign you in"
  error="Email must include an @"
>
  <Input defaultValue="nathan.example.com" />
</Field>
<Field label="Border only" description="\`invalid\` with no message" invalid>
  <Input placeholder="Placeholder..." />
</Field>`

const statesCode = `<Field label="Default" description="Sub label">
  <Input placeholder="Placeholder..." />
</Field>
<Field label="With a message" description="Sub label" error="That name is already taken">
  <Input placeholder="Placeholder..." />
</Field>
<Field label="Disabled with a message" description="Sub label" error="Still readable at 40%" disabled>
  <Input placeholder="Placeholder..." />
</Field>`

const controlsCode = `<Field label="Input Group" description="The same field, with addons">
  <InputGroup>
    <InputGroup.Addon align="inline-start" icon={Search} />
    <InputGroup.Input placeholder="Search..." />
    <InputGroup.Addon align="inline-end" icon={AtSign} />
  </InputGroup>
</Field>
<Field label="Checkbox" description="The label above names the set">
  <Checkbox label="Email me about updates" />
</Field>
<Field label="Radio" description="Ditto — each option keeps its own label">
  <Radio.Group aria-label="Plan" defaultValue="monthly">
    <Radio value="monthly" label="Monthly" />
    <Radio value="yearly" label="Yearly" />
  </Radio.Group>
</Field>`

const nativeCode = `<Field label="Display name" validationMode="onBlur">
  <Input required placeholder="Ada Lovelace" />
</Field>`

/** The three text parts and the tokens they paint with (`Field.tsx`), on the two surfaces a form sits on. */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'content-emphasized',
    background: 'surface-canvas',
    against: 'Label on the page.',
  },
  {
    part: 'Label on a card',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'Label on Background Primary.',
  },
  {
    part: 'Sub-label',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'Sub-label on the page.',
  },
  {
    part: 'Sub-label on a card',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'Sub-label on Background Primary.',
  },
  {
    part: 'Message',
    foreground: 'content-danger',
    background: 'surface-canvas',
    against: 'The italic validation message on the page.',
  },
  {
    part: 'Message on a card',
    foreground: 'content-danger',
    background: 'surface-background-primary',
    against: 'The validation message on Background Primary.',
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-field--with-description"
          code={heroCode}
          description="A label and a sub-label over an Input. Field wires both to it, with no ids to write."
          preview={
            <div className="w-80">
              <Field label="Display name" description="Shown next to your comments">
                <Input placeholder="Ada Lovelace" />
              </Field>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Field" registry="field">
          Field is the label, sub-label and validation message around a form control. Wrap every
          control in one: Input, InputGroup, TextArea, Select, Combobox, Autocomplete, or a set of
          Checkboxes or Radios, where its label names the set above them. Marking it invalid reaches
          the control inside. For deciding when a whole set of fields is checked, put them in a
          Form.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-error"
              title="Field — Validation message"
              subtitle="A message, or the border alone"
            >
              <ExampleCard
                storybook="components-field--with-error"
                code={errorCode}
                description={
                  <>
                    <Code>error</Code> shows the message and marks the field invalid.{' '}
                    <Code>invalid</Code> alone colors the border and says nothing.
                  </>
                }
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field
                      label="Email"
                      description="We'll only use it to sign you in"
                      error="Email must include an @"
                    >
                      <Input defaultValue="nathan.example.com" />
                    </Field>
                    <Field label="Border only" description="`invalid` with no message" invalid>
                      <Input placeholder="Placeholder..." />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-states"
              title="Field — States"
              subtitle="Default, with a message, and disabled"
            >
              <ExampleCard
                storybook="components-field--states"
                code={statesCode}
                description="Disabled reaches the control inside, and fades the label, sub-label and message to 40%."
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="Default" description="Sub label">
                      <Input placeholder="Placeholder..." />
                    </Field>
                    <Field
                      label="With a message"
                      description="Sub label"
                      error="That name is already taken"
                    >
                      <Input placeholder="Placeholder..." />
                    </Field>
                    <Field
                      label="Disabled with a message"
                      description="Sub label"
                      error="Still readable at 40%"
                      disabled
                    >
                      <Input placeholder="Placeholder..." />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-controls"
              title="Field — Control types"
              subtitle="A field, or a set with its own labels"
            >
              <ExampleCard
                storybook="components-field--control-types"
                code={controlsCode}
                description="Over a Checkbox or a set of Radios, the Field’s label names the set. Each option keeps its own label, which is what makes its text clickable."
                preview={
                  <div className="flex w-80 flex-col gap-8">
                    <Field label="Input Group" description="The same field, with addons">
                      <InputGroup>
                        <InputGroup.Addon align="inline-start" icon={Search} />
                        <InputGroup.Input placeholder="Search..." />
                        <InputGroup.Addon align="inline-end" icon={AtSign} />
                      </InputGroup>
                    </Field>
                    <Field label="Checkbox" description="The label above names the set">
                      <Checkbox label="Email me about updates" />
                    </Field>
                    <Field label="Radio" description="Ditto — each option keeps its own label">
                      <Radio.Group aria-label="Plan" defaultValue="monthly">
                        <Radio value="monthly" label="Monthly" />
                        <Radio value="yearly" label="Yearly" />
                      </Radio.Group>
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-native"
              title="Field — Browser message"
              subtitle="The browser’s own check, on blur"
            >
              <ExampleCard
                storybook="components-field--native-message"
                code={nativeCode}
                description={
                  <>
                    With no <Code>error</Code>, the message is the browser’s, here for{' '}
                    <Code>required</Code>. Type something, delete it and tab away to see it.
                  </>
                }
                preview={
                  <div className="w-80">
                    <Field label="Display name" validationMode="onBlur">
                      <Input required placeholder="Ada Lovelace" />
                    </Field>
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            For a shape other than label, sub-label, control and message, such as a label beside the
            control, Field also carries Base UI’s own parts, unstyled.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'What it is']}
            first={160}
            rows={[
              ['Field.Root', 'The wrapper that wires the parts to the control and holds validity.'],
              [
                'Field.Label',
                <>
                  The label, pointed at the control with <Code>htmlFor</Code>.
                </>,
              ],
              ['Field.Description', 'A line read as the control’s description.'],
              [
                'Field.Error',
                'The message, shown once something reports the value is wrong, and also read as the description.',
              ],
              [
                'Field.Validity',
                <>
                  Hands its children the field’s native <Code>ValidityState</Code>, for a message
                  that reads it.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              ['Label', 'Content Emphasized, semibold. Names the control, or the set below it.'],
              ['Sub-label', 'Content Subtle, right under the label. Off unless given.'],
              ['Control', 'Whatever is passed as children. It takes the Field’s validity.'],
              [
                'Message',
                'The validation message, italic in Content Danger. Shown only while there is one.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Field/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Wrap every form control in a Field, so the label, the sub-label and the message are wired to it without anybody writing an id.',
            },
            {
              kind: 'do',
              text: 'Let the Field carry validity. Marking it invalid reaches the control inside and colors its own border.',
            },
            {
              kind: 'do',
              text: 'Use the sub-label for what somebody needs before they answer, not for what they get told afterwards.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Put <Code>name</Code> on the Field when it is inside a Form. Every control reads
                  it from there, and a Checkbox Group is only reachable that way.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Do not use the placeholder as the label. It goes the moment somebody types, and it is italic because it is not something they entered.',
            },
            {
              kind: 'dont',
              text: 'Do not add a second label to a Checkbox, Radio or Switch. Their own label is what makes the text clickable; the Field names the set above them.',
            },
            {
              kind: 'dont',
              text: 'Do not show a red message beside a neutral border. A message implies the field is invalid, and it should be marked as such.',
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
            Field takes no focus and adds no keys: Tab goes to the control inside, and its own keys
            apply. A click on the label focuses the control. With <Code>nativeLabel</Code> off, the
            click focuses it without pressing it, so a Select’s label does not open the Select.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The wiring is Base UI’s <Code>Field</Code>, which is the reason Field exists: no ids to
            write.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Name',
                <>
                  The label names the control, through <Code>htmlFor</Code> and{' '}
                  <Code>aria-labelledby</Code>. Over a Checkbox or Radio set, each option is still
                  named by its own label.
                </>,
              ],
              [
                'Description',
                <>
                  The sub-label and the message are both on the control’s{' '}
                  <Code>aria-describedby</Code>, so the message is read when the control is focused.
                </>,
              ],
              [
                'Invalid',
                <>
                  <Code>aria-invalid</Code> on the control, from <Code>invalid</Code>,{' '}
                  <Code>error</Code>, or a failed check.
                </>,
              ],
              [
                'Disabled',
                <>
                  The control is disabled. The Field carries <Code>aria-disabled</Code>, so the
                  faded sub-label and message are exempt from contrast checks.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens Field’s text paints with, in both themes, at this page’s
            neutral ramp. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3); disabled text is exempt. The
            control’s own border and focus ring are on its page.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Field, one page, in the template of Button's three frames. */
export function FieldPage() {
  return (
    <ComponentPage
      title="Field"
      source="src/components/Field"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <FieldPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
