import { useState } from 'react'
import {
  ChartArea,
  ChartColumn,
  ChartLine,
  ChartPie,
  Gauge,
  Table as TableIcon,
} from 'lucide-react'

import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Icon } from '../../../src/components/Icon'
import { Radio } from '../../../src/components/Radio'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { RadioPlayground } from './RadioPlayground'

const heroCode = `<Radio.Group aria-label="Sort by" defaultValue="date">
  <Radio value="date" label="Date" />
  <Radio value="name" label="Name" />
  <Radio value="type" label="Type" />
</Radio.Group>`

const descriptionCode = `<Radio.Group aria-label="Plan" defaultValue="team">
  <Radio value="solo" label="Solo" description="One editor. Everything else included." />
  <Radio
    value="team"
    label="Team"
    description="Up to ten editors, shared libraries, and roles."
  />
  <Radio
    value="org"
    label="Organization"
    description="Unlimited editors, SSO, and an audit log."
  />
</Radio.Group>`

const containerCode = `<Radio.Group aria-label="Delivery" defaultValue="express">
  <Radio inContainer value="standard" label="Standard" />
  <Radio inContainer value="express" label="Express" />
  <Radio inContainer value="invalid" label="Invalid" invalid />
  <Radio inContainer value="disabled" label="Disabled" disabled />
</Radio.Group>`

const fieldCode = `const [value, setValue] = useState<string | undefined>(undefined)

<Field
  label="Notification preference"
  description="Choose how you would like to be notified"
  error={value == null ? "Please select a notification method" : undefined}
>
  <Radio.Group value={value} onValueChange={setValue}>
    <Radio value="email" label="Email" />
    <Radio value="sms" label="SMS" />
    <Radio value="push" label="Push notification" />
  </Radio.Group>
</Field>`

const VIZ = [
  { value: 'line', label: 'Line', icon: ChartLine },
  { value: 'area', label: 'Area', icon: ChartArea },
  { value: 'bar', label: 'Bar', icon: ChartColumn },
  { value: 'donut', label: 'Donut', icon: ChartPie },
  { value: 'gauge', label: 'Gauge', icon: Gauge },
  { value: 'table', label: 'Table', icon: TableIcon },
]

const cardCode = `<Text id="viz-label" render={<span />} weight="semibold">
  Visualization
</Text>
<Radio.Group aria-labelledby="viz-label" defaultValue="line" className="grid grid-cols-3">
  {viz.map((option) => (
    <Radio.Card
      key={option.value}
      value={option.value}
      className="items-center gap-1 text-center"
    >
      <Icon icon={option.icon} />
      <Text render={<span />} size="sm">
        {option.label}
      </Text>
    </Radio.Card>
  ))}
</Radio.Group>`

/** The InField story: the Field asks the question and carries the message. */
function NotificationField() {
  const [value, setValue] = useState<string | undefined>(undefined)
  return (
    <Field
      label="Notification preference"
      description="Choose how you would like to be notified"
      error={value == null ? 'Please select a notification method' : undefined}
      className="w-80"
    >
      <Radio.Group value={value} onValueChange={setValue}>
        <Radio value="email" label="Email" />
        <Radio value="sms" label="SMS" />
        <Radio value="push" label="Push notification" />
      </Radio.Group>
    </Field>
  )
}

/** Radio.Card's Playground story: six chart types as cards in a grid. */
function VisualizationCards() {
  return (
    <div className="flex w-full max-w-96 flex-col gap-2">
      <Text id="radio-viz-label" render={<span />} weight="semibold">
        Visualization
      </Text>
      <Radio.Group
        aria-labelledby="radio-viz-label"
        defaultValue="line"
        className="grid grid-cols-3"
      >
        {VIZ.map((option) => (
          <Radio.Card
            key={option.value}
            value={option.value}
            className="items-center gap-1 text-center"
          >
            <Icon icon={option.icon} />
            <Text render={<span />} size="sm">
              {option.label}
            </Text>
          </Radio.Card>
        ))}
      </Radio.Group>
    </div>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-radio--playground"
          code={heroCode}
          description="Three options in a group. The group holds the value, and exactly one stays picked."
          preview={
            <Radio.Group aria-label="Sort by" defaultValue="date" className="w-auto">
              <Radio value="date" label="Date" />
              <Radio value="name" label="Name" />
              <Radio value="type" label="Type" />
            </Radio.Group>
          }
        />,
        <ComponentUsage key="usage" name="Radio" registry="radio">
          Radio picks exactly one option from a list you can see all of, with room to explain each
          one. Options always go in a <Code>Radio.Group</Code>, which holds the value. When each
          option is something to look at, like a chart type or a template, use{' '}
          <Code>Radio.Card</Code>. For a compact strip beside a Button, use SegmentedControl; for
          too many options to show at once, Select; for any number of answers, Checkbox.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-description"
              title="Radio — Description"
              subtitle="Room to explain each option"
            >
              <ExampleCard
                storybook="components-radio--with-description"
                code={descriptionCode}
                description="This is what a radio list is for: options that need a sentence each. Short options beside a button are a SegmentedControl."
                preview={
                  <Radio.Group aria-label="Plan" defaultValue="team" className="max-w-96">
                    <Radio
                      value="solo"
                      label="Solo"
                      description="One editor. Everything else included."
                    />
                    <Radio
                      value="team"
                      label="Team"
                      description="Up to ten editors, shared libraries, and roles."
                    />
                    <Radio
                      value="org"
                      label="Organization"
                      description="Unlimited editors, SSO, and an audit log."
                    />
                  </Radio.Group>
                }
              />
            </Example>
            <Example
              id="example-container"
              title="Radio — In container"
              subtitle="A card around each option"
            >
              <ExampleCard
                storybook="components-radio--in-container"
                code={containerCode}
                description="The card highlights on hover and takes the focus ring, so the dial inside draws none of its own."
                preview={
                  <Radio.Group aria-label="Delivery" defaultValue="express" className="max-w-96">
                    <Radio inContainer value="standard" label="Standard" />
                    <Radio inContainer value="express" label="Express" />
                    <Radio inContainer value="invalid" label="Invalid" invalid />
                    <Radio inContainer value="disabled" label="Disabled" disabled />
                  </Radio.Group>
                }
              />
            </Example>
            <Example
              id="example-field"
              title="Radio — In a Field"
              subtitle="The Field asks the question and carries the message"
            >
              <ExampleCard
                storybook="components-radio--in-field"
                code={fieldCode}
                description="Each option keeps its own label. The Field names the group, and marks every option invalid at once."
                preview={<NotificationField />}
              />
            </Example>
            <Example
              id="example-card"
              title="Radio.Card"
              subtitle="Options you look at rather than read"
            >
              <ExampleCard
                storybook="components-radio-card--playground"
                code={cardCode}
                description="Cards take free content and draw no dial. The selected card is Clickable Card’s selected surface. The layout is yours: pass a grid as the group’s className."
                preview={<VisualizationCards />}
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
                'Dial',
                'The 20px circle. Input/Selected fills it when picked, with an 8px dot in Input/Selected Foreground.',
              ],
              ['Label', 'The option’s answer. Part of the hit target.'],
              ['Description', 'An optional second line under the label.'],
              ['Container', 'The optional card around the option, drawn by inContainer.'],
              [
                'Radio.Group',
                'Holds the value, the one tab stop and the arrow keys. Stacked 8px apart, or in a row.',
              ],
              [
                'Radio.Card',
                'An option drawn as a card, with free content and no dial. Picked, it takes Background Subtle and the emphasized border.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            <Code>Radio.Group</Code> holds the value for its options. <Code>Radio.Card</Code> is an
            option drawn as a card, and goes inside the same group. A card is a{' '}
            <Code>{'<button>'}</Code>, so its children are phrasing content: spans, icons and{' '}
            <Code>{'<Text render={<span />}>'}</Code>, not a <Code>{'<div>'}</Code> or a heading.
          </Text>
          <TwoColumns
            label="Radio.Group props"
            head={['Radio.Group', 'Description']}
            first={160}
            rows={[
              ['children', 'Radio or Radio.Card elements.'],
              [
                'orientation',
                <>
                  <Code>'vertical' | 'horizontal'</Code>. Defaults to vertical. Presentation only.
                </>,
              ],
              [
                'value',
                <>
                  The picked option’s value. Or <Code>defaultValue</Code>, uncontrolled.
                </>,
              ],
              ['onValueChange', 'Called with the new value when an option is picked.'],
              ['name', 'Submits the value with a form under this name.'],
              ['disabled', 'Disables every option in the group.'],
              [
                'aria-label',
                'Names the group when it stands alone. Inside a Field, the Field’s label does it.',
              ],
            ]}
          />
          <TwoColumns
            label="Radio.Card props"
            head={['Radio.Card', 'Description']}
            first={160}
            rows={[
              ['value', 'Required. What the group selects this card by.'],
              [
                'children',
                'The card’s content. It names the card unless you pass aria-labelledby.',
              ],
              [
                'emphasis',
                <>
                  <Code>'default' | 'ghost'</Code>. Defaults to default, the bordered card. Ghost’s
                  border matches its fill.
                </>,
              ],
              [
                'padding',
                <>
                  <Code>0 | 2 | 3 | 4</Code>, a spacing step. Defaults to 3, 12px.
                </>,
              ],
              [
                'disabled',
                'Fades the card to 40%. A disabled group or Field does it to all of them.',
              ],
              [
                'aria-labelledby',
                'Points the name at the card’s title, for a card with more than a title in it. Pair it with aria-describedby for the rest.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Radio/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it when exactly one answer is allowed and the options need room to be explained.',
            },
            { kind: 'do', text: 'Keep it to between two and seven options.' },
            {
              kind: 'do',
              text: 'Put the question, the description and the message on a Field above the group. Each option keeps its own label.',
            },
            {
              kind: 'do',
              text: 'Use Radio Cards when each option is something to look at, like a chart type or a report template. Keep sentences in a radio list.',
            },
            {
              kind: 'do',
              text: 'Give every card a short title. It is what a screen reader announces as the option; the rest of the card describes it.',
            },
            {
              kind: 'dont',
              text: 'Do not run more than four options horizontally. They wrap awkwardly past that.',
            },
            {
              kind: 'dont',
              text: 'Do not use a radio list where the options are short and sit beside a button. That is a Segmented Control.',
            },
            {
              kind: 'dont',
              text: 'Do not offer a radio group somebody may want to answer with nothing. A radio cannot be unpicked once it is picked.',
            },
            {
              kind: 'dont',
              text: 'Do not mix card sizes in one group. Keep the grid even, one card size per row.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/**
 * The tokens Radio paints with (`radioDial` and the row in
 * `Checkbox/styles.ts`, and `radioCard` in `Card/styles.ts`).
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
    part: 'Dial, unpicked',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'Input/Border, the dial’s outline, on the canvas.',
    minimum: 3,
  },
  {
    part: 'Dial, picked',
    foreground: 'input-selected',
    background: 'surface-canvas',
    against: 'Input/Selected on the canvas.',
    minimum: 3,
  },
  {
    part: 'Dot',
    foreground: 'input-selected-foreground',
    background: 'input-selected',
    against: 'The dot in Input/Selected Foreground on the Input/Selected dial.',
    minimum: 3,
  },
  {
    part: 'Radio.Card text',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'Content/Primary on a picked card’s Background Subtle, the lower of its two fills.',
  },
  {
    part: 'Radio.Card, picked',
    foreground: 'surface-border-emphasized',
    background: 'surface-canvas',
    against: 'The picked card’s Border Emphasized on the canvas.',
    minimum: 3,
  },
  {
    part: 'Invalid',
    foreground: 'feedback-danger-highlight',
    background: 'surface-canvas',
    against: 'The Feedback/Danger border on the canvas, on a dial or a card.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring on the canvas, round the dial or the card.',
    minimum: 3,
  },
]

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            The group is one tab stop, and the arrow keys move inside it. Selection follows focus,
            as a radio group should. Radio.Card works the same way.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={160}
            rows={[
              [
                'Tab',
                'Moves focus into the group, onto the picked option or the first if none is. Tab again leaves it.',
              ],
              [
                'Arrow keys',
                'Move to the next or previous option and pick it, wrapping at the ends and skipping disabled options. All four work whichever way the group runs.',
              ],
              ['Space', 'Picks the focused option, when focus arrived with nothing picked.'],
              ['Enter', 'Does nothing. A radio activates on Space only.'],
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
                  Each option is <Code>role="radio"</Code> with <Code>aria-checked</Code>, inside a{' '}
                  <Code>role="radiogroup"</Code>, from Base UI. Radio.Card is the same, on a{' '}
                  <Code>{'<button>'}</Code>, and never sets <Code>aria-current</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  An option is named by its own label, through <Code>aria-labelledby</Code>, even
                  inside a Field. A card is named by its content, or by the title you point{' '}
                  <Code>aria-labelledby</Code> at. The group is named by the Field around it, or by
                  its own <Code>aria-label</Code>.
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
                'Invalid',
                <>
                  <Code>aria-invalid</Code>, set by the <Code>invalid</Code> prop or by an invalid
                  Field.
                </>,
              ],
              [
                'Disabled',
                <>
                  <Code>aria-disabled</Code> on the option. A disabled group also sets it on the
                  radiogroup.
                </>,
              ],
              [
                'Form value',
                <>
                  A hidden radio input per option, out of the accessibility tree, submits the
                  group’s value under its <Code>name</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1, and the dial, dot, picked card and focus ring 3:1 (WCAG
            2.2 AA, 1.4.3 and 1.4.11). A disabled option is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Radio`, with Radio.Card, built from the Button template. */
export function RadioPage() {
  return (
    <ComponentPage
      title="Radio"
      source="src/components/Radio"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <RadioPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
