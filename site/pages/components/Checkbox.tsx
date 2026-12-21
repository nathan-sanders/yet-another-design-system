import { useState } from 'react'

import { Checkbox } from '../../../src/components/Checkbox'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { CheckboxPlayground } from './CheckboxPlayground'

const heroCode = `<Checkbox label="Default" />
<Checkbox label="Indeterminate" indeterminate />
<Checkbox label="Selected" checked />`

const descriptionCode = `<Checkbox
  label="Email me about updates"
  description="Roughly one a month. Unsubscribe any time."
/>
<Checkbox
  label="Share anonymous usage data"
  description="Helps us work out which features are worth keeping."
  defaultChecked
/>`

const containerCode = `<Checkbox inContainer label="Standard" description="Ships in 3–5 days." />
<Checkbox inContainer label="Express" description="Next day, £6." defaultChecked />
<Checkbox inContainer label="Invalid" invalid />
<Checkbox inContainer label="Disabled" disabled />`

const groupCode = `const allValues = ["mentions", "replies", "messages"]
const [value, setValue] = useState(["mentions"])

<Checkbox.Group
  allValues={allValues}
  value={value}
  onValueChange={setValue}
  selectAll="Select all"
  aria-label="Notifications"
>
  <Checkbox name="mentions" label="Mentions" />
  <Checkbox name="replies" label="Replies" />
  <Checkbox name="messages" label="Direct messages" />
</Checkbox.Group>`

const fieldCode = `const [value, setValue] = useState<string[]>([])

<Field
  label="Notifications"
  description="Pick at least one"
  error={value.length === 0 ? "Choose how you want to hear from us" : undefined}
>
  <Checkbox.Group value={value} onValueChange={setValue}>
    <Checkbox name="email" label="Email" />
    <Checkbox name="sms" label="SMS" />
  </Checkbox.Group>
</Field>`

/** The Group story: a select-all parent whose mixed state the group works out. */
function NotificationsGroup() {
  const [value, setValue] = useState(['mentions'])
  return (
    <Checkbox.Group
      allValues={['mentions', 'replies', 'messages']}
      value={value}
      onValueChange={setValue}
      selectAll="Select all"
      aria-label="Notifications"
      className="w-80"
    >
      <Checkbox name="mentions" label="Mentions" />
      <Checkbox name="replies" label="Replies" />
      <Checkbox name="messages" label="Direct messages" />
    </Checkbox.Group>
  )
}

/** The GroupPlain story: a Field names the set and carries the message. */
function NotificationsField() {
  const [value, setValue] = useState<string[]>([])
  return (
    <Field
      label="Notifications"
      description="Pick at least one"
      error={value.length === 0 ? 'Choose how you want to hear from us' : undefined}
      className="w-80"
    >
      <Checkbox.Group value={value} onValueChange={setValue}>
        <Checkbox name="email" label="Email" />
        <Checkbox name="sms" label="SMS" />
      </Checkbox.Group>
    </Field>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-checkbox--selected-states"
          code={heroCode}
          description="Unticked, indeterminate and ticked. Ticked and indeterminate share one fill and differ only in the glyph."
          preview={
            <div className="flex flex-col gap-4">
              <Checkbox label="Default" />
              <Checkbox label="Indeterminate" indeterminate />
              <Checkbox label="Selected" checked />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Checkbox" registry="checkbox">
          Checkbox turns one thing on or off, as an intention that a Save button later commits.
          Several together, in a <Code>Checkbox.Group</Code>, let a person pick any number from a
          known set. For a setting that takes effect the moment you let go, use Switch. Where
          exactly one answer is allowed, use Radio.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-description"
              title="Checkbox — Description"
              subtitle="A second line under the label"
            >
              <ExampleCard
                storybook="components-checkbox--with-description"
                code={descriptionCode}
                description="The description sits under the label in Content/Subtle, and is read out after the name."
                preview={
                  <div className="flex flex-col gap-4">
                    <Checkbox
                      label="Email me about updates"
                      description="Roughly one a month. Unsubscribe any time."
                    />
                    <Checkbox
                      label="Share anonymous usage data"
                      description="Helps us work out which features are worth keeping."
                      defaultChecked
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-container"
              title="Checkbox — In container"
              subtitle="A card around each option"
            >
              <ExampleCard
                storybook="components-checkbox--in-container"
                code={containerCode}
                description="The card highlights on hover and takes the focus ring, so the box inside draws none of its own."
                preview={
                  <div className="flex w-full max-w-96 flex-col gap-4">
                    <Checkbox inContainer label="Standard" description="Ships in 3–5 days." />
                    <Checkbox
                      inContainer
                      label="Express"
                      description="Next day, £6."
                      defaultChecked
                    />
                    <Checkbox inContainer label="Invalid" invalid />
                    <Checkbox inContainer label="Disabled" disabled />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-group"
              title="Checkbox — Group"
              subtitle="A select-all box above the options"
            >
              <ExampleCard
                storybook="components-checkbox--group"
                code={groupCode}
                description="The group owns the array value and works out the parent’s state: ticked, unticked or mixed. It needs allValues to tell all from some."
                preview={<NotificationsGroup />}
              />
            </Example>
            <Example
              id="example-field"
              title="Checkbox — Group in a Field"
              subtitle="The Field names the set and carries the message"
            >
              <ExampleCard
                storybook="components-checkbox--group-plain"
                code={fieldCode}
                description="Each box keeps its own label. The Field’s label names the group, and only the Field can carry an error."
                preview={<NotificationsField />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Box',
                'The 20px square. Input/Selected fills it, background and border, when ticked or indeterminate.',
              ],
              ['Glyph', 'A tick, or a dash for indeterminate, at 14px.'],
              ['Label', 'The thing being turned on. Part of the hit target.'],
              ['Description', 'An optional second line under the label.'],
              ['Container', 'The optional card around the row, drawn by inContainer.'],
              ['Slot', 'Content under the row, inside the card.'],
              ['Select all', 'Checkbox.Group’s optional parent box, with a Divider under it.'],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            <Code>Checkbox.Group</Code> holds a set of checkboxes that share one array value. Its
            options are matched by <Code>name</Code>, outside a named Field, where Radio’s carry{' '}
            <Code>value</Code>.
          </Text>
          <TwoColumns
            label="Checkbox.Group props"
            head={['Prop', 'Description']}
            first={160}
            rows={[
              ['children', 'The Checkbox elements.'],
              [
                'orientation',
                <>
                  <Code>'vertical' | 'horizontal'</Code>. Defaults to vertical. A horizontal row
                  shares the width between its options.
                </>,
              ],
              [
                'selectAll',
                'The label for a select-all box above the options, with a Divider under it. Needs allValues.',
              ],
              [
                'allValues',
                'Every option’s value, so the parent can tell all from some from none.',
              ],
              [
                'value',
                <>
                  The ticked options, as <Code>string[]</Code>. Or <Code>defaultValue</Code>,
                  uncontrolled.
                </>,
              ],
              ['onValueChange', 'Called with the new array when a box is ticked or unticked.'],
              ['disabled', 'Disables every box in the group.'],
              [
                'aria-label',
                'Names the group when it stands alone. Inside a Field, the Field’s label does it.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Checkbox/CLAUDE.md and the Figma Docs pages
        // (Checkbox, then Checkbox Group).
        <BestPractices
          key="best-practices"
          practices={[
            { kind: 'do', text: 'Use it for an intention that a Save button later commits.' },
            {
              kind: 'do',
              text: 'Word the label as the thing being turned on, so the meaning of a tick is obvious without reading the state.',
            },
            {
              kind: 'do',
              text: 'Wrap a set in a Field. Only the Field can carry a message, and it marks every control inside it invalid at once.',
            },
            {
              kind: 'do',
              text: 'Reach for the group whenever the boxes belong together. It owns the array value and the parent checkbox’s arithmetic.',
            },
            {
              kind: 'do',
              text: 'Put the question on a Field above the group. The Field names the set; each box keeps its own label.',
            },
            {
              kind: 'do',
              text: 'Pass allValues alongside a select-all option, or the parent cannot tell all from some.',
            },
            {
              kind: 'dont',
              text: 'Do not use a checkbox for something that takes effect the moment you let go. That is a Switch.',
            },
            {
              kind: 'dont',
              text: 'Do not offer indeterminate as a third thing somebody can pick. It reports the state of the boxes underneath it.',
            },
            {
              kind: 'dont',
              text: 'Do not use a lone checkbox where exactly one of several is meant. Radio is for one, checkboxes are for any number.',
            },
            {
              kind: 'dont',
              text: 'Do not compute the parent’s mixed state by hand. The group already does it, and a half-selected parent drawing a tick is the usual result.',
            },
            {
              kind: 'dont',
              text: 'Do not run a long list horizontally. Vertical is easier to scan and does not wrap awkwardly.',
            },
            {
              kind: 'dont',
              text: 'Do not use a checkbox group where only one answer is allowed. Radio Group is the shape for that.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/**
 * The tokens Checkbox paints with (`checkboxBox` and the row in
 * `Checkbox/styles.ts`), each pair as it sits on the page.
 */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'content-primary',
    background: 'surface-canvas',
    against: 'Content/Primary on the canvas.',
  },
  {
    part: 'Description',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'Content/Subtle on the canvas.',
  },
  {
    part: 'Card label',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'Content/Emphasized on the card’s Background Primary.',
  },
  {
    part: 'Box, unticked',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'Input/Border, the box’s outline, on the canvas.',
    minimum: 3,
  },
  {
    part: 'Box, ticked',
    foreground: 'input-selected',
    background: 'surface-canvas',
    against: 'Input/Selected on the canvas. Indeterminate is the same fill.',
    minimum: 3,
  },
  {
    part: 'Glyph',
    foreground: 'input-selected-foreground',
    background: 'input-selected',
    against: 'The tick or dash in Input/Selected Foreground on the Input/Selected fill.',
    minimum: 3,
  },
  {
    part: 'Invalid',
    foreground: 'feedback-danger-highlight',
    background: 'surface-canvas',
    against: 'The Feedback/Danger border on the canvas.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring on the canvas, round the box or the card.',
    minimum: 3,
  },
]

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            The box takes focus, or the card around it draws the ring when it is in a container.
            Base UI’s Checkbox handles the keys, as a native checkbox would.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Tab', 'Moves focus to the next checkbox. A disabled one is skipped.'],
              [
                'Space',
                'Ticks or unticks the box. A select-all box goes from a mix to all, then none, then back to the mix you had.',
              ],
              [
                'Enter',
                'Does not toggle the box. Inside a form, it submits the form, as on a native checkbox.',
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
                  <Code>role="checkbox"</Code> with <Code>aria-checked</Code>, from Base UI.
                  Indeterminate reads as <Code>mixed</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  The label, through <Code>aria-labelledby</Code>. It points at the box’s own label
                  even inside a Field, so the Field’s label never replaces it. Without a label, pass{' '}
                  <Code>aria-label</Code>.
                </>,
              ],
              [
                'Description',
                <>
                  The description, through <Code>aria-describedby</Code>. A surrounding Field’s
                  description and error are added after it.
                </>,
              ],
              [
                'Group',
                <>
                  <Code>Checkbox.Group</Code> is a <Code>role="group"</Code>, named by the Field
                  around it or by its own <Code>aria-label</Code>. The select-all box carries{' '}
                  <Code>aria-controls</Code>, pointing at the boxes it ticks.
                </>,
              ],
              [
                'Invalid',
                <>
                  <Code>aria-invalid</Code>, set by the <Code>invalid</Code> prop or by an invalid
                  Field.
                </>,
              ],
              [
                'Disabled',
                <>
                  <Code>aria-disabled</Code>, and out of the tab order.
                </>,
              ],
              [
                'Form value',
                <>
                  A hidden checkbox input, out of the accessibility tree, submits the value when the
                  box has a <Code>name</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1, and the box, glyph and focus ring 3:1 (WCAG 2.2 AA, 1.4.3
            and 1.4.11). A disabled checkbox is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Checkbox`, built from the Button template: Overview, Properties, Accessibility. */
export function CheckboxPage() {
  return (
    <ComponentPage
      title="Checkbox"
      source="src/components/Checkbox"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <CheckboxPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
