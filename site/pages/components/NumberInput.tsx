import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { NumberInput } from '../../../src/components/NumberInput'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { NumberInputPlayground } from './NumberInputPlayground'

const heroCode = `<Field label="Team size" description="People on the team">
  <NumberInput min={1} max={50} defaultValue={3} />
</Field>`

const unitsCode = `<Field label="Completion" description="Percent of the work done">
  <NumberInput units="%" min={0} max={100} step={5} defaultValue={75} />
</Field>
<Field label="Storage" description="Per workspace">
  <NumberInput units="GB" min={0} defaultValue={256} />
</Field>`

const formattedCode = `<Field label="Budget" description="Annual, before tax">
  <NumberInput
    defaultValue={1234234}
    step={1000}
    format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
  />
</Field>`

const scrubCode = `<Field label="Opacity" description="Drag the grip, or use the buttons">
  <NumberInput scrubbable units="%" min={0} max={100} defaultValue={40} />
</Field>`

const statesCode = `<Field label="Invalid" description="Sub label" error="Enter a number above zero">
  <NumberInput defaultValue={-5} />
</Field>
<Field label="Disabled" description="Sub label" disabled>
  <NumberInput defaultValue={12} />
</Field>
<Field label="Read only" description="Not editable, not dimmed">
  <NumberInput defaultValue={12} readOnly />
</Field>`

/** The tokens the box, the value and the steppers paint with (`NumberInput.tsx`, `Input/styles.ts`). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Value',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'The number, on the field’s fill.',
  },
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'The italic placeholder, and the units, on the field’s fill.',
  },
  {
    part: 'Stepper icon',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'The − and + glyphs on the field’s fill.',
    minimum: 3,
  },
  {
    part: 'Scrub grip',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'The grip’s glyph on the field’s fill.',
    minimum: 3,
  },
  {
    part: 'Border on Canvas',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'The box’s edge, which identifies the control, on the page.',
    minimum: 3,
  },
  {
    part: 'Border on a card',
    foreground: 'input-border',
    background: 'surface-background-primary',
    against: 'The same edge on Background Primary.',
    minimum: 3,
  },
  {
    part: 'Invalid border',
    foreground: 'feedback-danger-highlight',
    background: 'surface-canvas',
    against: 'The invalid edge on the page.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring on the page.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-numberinput--playground"
          code={heroCode}
          description="A team size from 1 to 50, in a Field. The value centers between the − and + buttons."
          preview={
            <div className="w-80">
              <Field label="Team size" description="People on the team">
                <NumberInput min={1} max={50} defaultValue={3} />
              </Field>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="NumberInput" registry="number-input">
          NumberInput is an exact number somebody may want to nudge: a quantity, a percentage, a
          headcount. It is Input’s box with a − and a + at each end, and it takes its label from a
          Field. For a number chosen by feel, use Slider. For a number that is really a code, such
          as a phone number or a year, use Input, and for a code somebody was sent, OTPInput.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-units"
              title="NumberInput — Units"
              subtitle="A unit inside the field"
            >
              <ExampleCard
                storybook="components-numberinput--with-units"
                code={unitsCode}
                description={
                  <>
                    <Code>units</Code> sits after the number, in the field’s subtle text. With{' '}
                    <Code>min</Code> and <Code>max</Code> set, a button disables itself at its
                    bound.
                  </>
                }
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="Completion" description="Percent of the work done">
                      <NumberInput units="%" min={0} max={100} step={5} defaultValue={75} />
                    </Field>
                    <Field label="Storage" description="Per workspace">
                      <NumberInput units="GB" min={0} defaultValue={256} />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-formatted"
              title="NumberInput — Formatted"
              subtitle="Currency, through Intl"
            >
              <ExampleCard
                storybook="components-numberinput--formatted"
                code={formattedCode}
                description={
                  <>
                    <Code>format</Code> takes any <Code>Intl.NumberFormatOptions</Code>, and{' '}
                    <Code>locale</Code> sets whose conventions it follows.
                  </>
                }
                preview={
                  <div className="w-80">
                    <Field label="Budget" description="Annual, before tax">
                      <NumberInput
                        defaultValue={1234234}
                        step={1000}
                        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-scrubbable"
              title="NumberInput — Scrubbable"
              subtitle="Drag the grip to change the value"
            >
              <ExampleCard
                storybook="components-numberinput--scrubbable"
                code={scrubCode}
                description="A grip at the leading edge changes the value as you drag it sideways. The buttons and arrow keys still work."
                preview={
                  <div className="w-80">
                    <Field label="Opacity" description="Drag the grip, or use the buttons">
                      <NumberInput scrubbable units="%" min={0} max={100} defaultValue={40} />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-states"
              title="NumberInput — States"
              subtitle="Invalid, disabled and read only"
            >
              <ExampleCard
                storybook="components-numberinput--states"
                code={statesCode}
                description="Validity and disabled come from the Field. Read only keeps the value readable and focusable, and stops it changing."
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field
                      label="Invalid"
                      description="Sub label"
                      error="Enter a number above zero"
                    >
                      <NumberInput defaultValue={-5} />
                    </Field>
                    <Field label="Disabled" description="Sub label" disabled>
                      <NumberInput defaultValue={12} />
                    </Field>
                    <Field label="Read only" description="Not editable, not dimmed">
                      <NumberInput defaultValue={12} readOnly />
                    </Field>
                  </div>
                }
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
                'Input’s bordered fill. It carries the focus ring, the invalid border and the disabled fade.',
              ],
              [
                'Scrub grip',
                <>
                  With <Code>scrubbable</Code> only. A leading grip you drag sideways.
                </>,
              ],
              [
                'Decrease',
                'A − button at the leading edge, square at the field’s inner height. Disabled at min.',
              ],
              ['Value', 'The number, centered between the buttons, or left-aligned without them.'],
              [
                'Units',
                <>
                  With <Code>units</Code> only. A unit after the number.
                </>,
              ],
              ['Increase', 'A + button at the trailing edge. Disabled at max.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/NumberInput/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for an exact number somebody may want to nudge: a quantity, a percentage, a headcount.',
            },
            {
              kind: 'do',
              text: 'Show the unit inside the field. A % or a GB belongs beside the number, not in the sub label.',
            },
            {
              kind: 'do',
              text: 'Set a min and a max. The steppers disable themselves at the bounds, which says where the limits are before anybody reaches one.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for a number that is really a code. A phone number, a card number or a year wants Input, and a code somebody was sent wants OTP Input.',
            },
            {
              kind: 'dont',
              text: 'Do not switch the steppers off and leave nothing in their place. Without them this is an Input with a numeric keyboard, and Input is the component for that.',
            },
            {
              kind: 'dont',
              text: 'Do not reach for it when the value is approximate. Slider is the control for a number chosen by feel.',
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
            The keys are Base UI’s NumberField. The field is one tab stop: the − and + buttons are
            kept out of the tab order, and the arrow keys do their job.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Moves focus into the field, then on. A disabled field is skipped.'],
              [
                'Up and down arrows',
                <>
                  Raise or lower the value by <Code>step</Code>, clamped to <Code>min</Code> and{' '}
                  <Code>max</Code>.
                </>,
              ],
              [
                'Shift + arrows',
                <>
                  Step by <Code>largeStep</Code>, 10 by default.
                </>,
              ],
              [
                'Alt + arrows',
                <>
                  Step by <Code>smallStep</Code>, 0.1 by default.
                </>,
              ],
              [
                'Home and End',
                <>
                  Jump to <Code>min</Code> or <Code>max</Code>, when it is set.
                </>,
              ],
              [
                'Typing',
                'Takes digits and the characters a number needs. Anything else is ignored. Leaving the field commits what was typed.',
              ],
            ]}
          />
          <Text>
            A read-only field still takes focus, but the arrow keys and both buttons stop changing
            the value.
          </Text>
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
                  A text box, which Base UI describes as “Number field” through{' '}
                  <Code>aria-roledescription</Code>. The box around it is a{' '}
                  <Code>role="group"</Code>. A touch keyboard opens on numbers.
                </>,
              ],
              [
                'Name',
                <>
                  The Field’s label, or <Code>aria-label</Code> when it stands alone. The role
                  description is not a name, so an unnamed field is still unnamed.
                </>,
              ],
              [
                'Buttons',
                <>
                  Named Decrease and Increase, each pointing at the field with{' '}
                  <Code>aria-controls</Code>. At a bound the button is disabled.
                </>,
              ],
              [
                'Description',
                <>
                  A Field’s sub-label and validation message, read through{' '}
                  <Code>aria-describedby</Code>.
                </>,
              ],
              [
                'Invalid',
                <>
                  <Code>aria-invalid</Code>, from the <Code>invalid</Code> prop or from the Field
                  around it.
                </>,
              ],
              [
                'Decoration',
                'The units are plain text after the field, and the grip and the button glyphs are hidden from assistive technology.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens the field paints with, in both themes, at this page’s
            neutral ramp. Text needs 4.5:1; the border, the glyphs and the focus ring need 3:1 (WCAG
            2.2 AA, 1.4.3 and 1.4.11). Disabled fields and a button disabled at its bound are
            exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** NumberInput, in the template of Button's three frames. */
export function NumberInputPage() {
  return (
    <ComponentPage
      title="NumberInput"
      source="src/components/NumberInput"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <NumberInputPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
