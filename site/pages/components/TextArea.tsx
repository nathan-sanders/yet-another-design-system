import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Text } from '../../../src/components/Text'
import { TextArea } from '../../../src/components/TextArea'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { TextAreaPlayground } from './TextAreaPlayground'

const heroCode = `<Field label="Description" description="What should reviewers know?">
  <TextArea placeholder="Describe the change..." />
</Field>`

const counterCode = `<Field label="Status update" description="Keep it short">
  <TextArea maxLength={80} defaultValue="Shipped the new text area today." />
</Field>
<Field label="Over the limit" description="Nothing was truncated">
  <TextArea
    maxLength={40}
    defaultValue="This is rather more than forty characters of text, and all of it is still here."
  />
</Field>`

const resizeCode = `<Field label="None" description="Fixed at its rows">
  <TextArea placeholder="Placeholder..." resize="none" />
</Field>
<Field label="Six rows" description="rows={6}">
  <TextArea placeholder="Placeholder..." rows={6} />
</Field>`

const statesCode = `<Field label="Invalid" error="Say a little more than that.">
  <TextArea defaultValue="Fine." />
</Field>
<Field label="Disabled with a value" description="Sub label" disabled>
  <TextArea defaultValue="Already filled in, across what could be several lines." />
</Field>`

/** The tokens the box, its text and its counter paint with (`TextArea/styles.ts`, `Input/styles.ts`). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Text',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'What was typed, on the field’s fill.',
  },
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'The italic placeholder, and the counter under its limit, on the field’s fill.',
  },
  {
    part: 'Counter over',
    foreground: 'content-danger',
    background: 'input-background',
    against: 'The counter past its limit, on the field’s fill.',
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
          storybook="components-textarea--playground"
          code={heroCode}
          description="A description field in a Field, which supplies the label and the sub-label. Three rows by default."
          preview={
            <div className="w-80">
              <Field label="Description" description="What should reviewers know?">
                <TextArea placeholder="Describe the change..." />
              </Field>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="TextArea" registry="text-area">
          TextArea is free text that runs past one line: a description, a comment, a message. It is
          Input’s box with a textarea inside, so it looks and validates like every other field, and
          like Input it takes its label from a Field. For a single-line value like a name or an
          email, use Input. For a message box that grows as you type and sends on Enter, use
          ChatComposer.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-counter"
              title="TextArea — Counter"
              subtitle="A limit that reports and never truncates"
            >
              <ExampleCard
                storybook="components-textarea--with-counter"
                code={counterCode}
                description={
                  <>
                    <Code>maxLength</Code> shows a count in the corner, in characters as a person
                    counts them. Past the limit the count turns red and the field invalid, and
                    nothing is cut off.
                  </>
                }
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="Status update" description="Keep it short">
                      <TextArea maxLength={80} defaultValue="Shipped the new text area today." />
                    </Field>
                    <Field label="Over the limit" description="Nothing was truncated">
                      <TextArea
                        maxLength={40}
                        defaultValue="This is rather more than forty characters of text, and all of it is still here."
                      />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-resize"
              title="TextArea — Rows and resize"
              subtitle="Height is rows, never size"
            >
              <ExampleCard
                storybook="components-textarea--resize"
                code={resizeCode}
                description={
                  <>
                    <Code>rows</Code> sets the starting height. By default the corner grip pulls the
                    field taller; <Code>resize="none"</Code> fixes it, for a slot that can’t grow.
                  </>
                }
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="None" description="Fixed at its rows">
                      <TextArea placeholder="Placeholder..." resize="none" />
                    </Field>
                    <Field label="Six rows" description="rows={6}">
                      <TextArea placeholder="Placeholder..." rows={6} />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example id="example-states" title="TextArea — States" subtitle="Invalid and disabled">
              <ExampleCard
                storybook="components-textarea--states"
                code={statesCode}
                description="A Field’s error marks the text area invalid and is read with it. Disabled on the Field reaches the text area too."
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="Invalid" error="Say a little more than that.">
                      <TextArea defaultValue="Fine." />
                    </Field>
                    <Field label="Disabled with a value" description="Sub label" disabled>
                      <TextArea defaultValue="Already filled in, across what could be several lines." />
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
                'Text area',
                <>
                  The native <Code>{'<textarea>'}</Code>, as tall as its <Code>rows</Code>. Its
                  padding fills the box, so a click anywhere in the field places the caret.
                </>,
              ],
              ['Placeholder', 'An example of the answer, in italic Content Subtle.'],
              [
                'Counter',
                <>
                  With <Code>maxLength</Code> only. The count against the limit, as{' '}
                  <Code>41/80</Code>, in the bottom corner beside the grip.
                </>,
              ],
              [
                'Resize grip',
                'The browser’s own, in the bottom-right corner. Gone with resize="none".',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/TextArea/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for free text that runs past one line: a description, a comment, a message.',
            },
            {
              kind: 'do',
              text: 'Give it a name. A Field around it, or an aria-label where the surrounding context already says what it is for.',
            },
            {
              kind: 'do',
              text: 'Set a character limit when one exists. The counter shows the count as they type and turns red past the limit, without cutting anything off.',
            },
            {
              kind: 'do',
              text: 'Set the rows to the answer you expect. Three lines ask for a sentence or two; eight ask for the whole story.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for a single-line value like a name or an email. Input is the field for those.',
            },
            {
              kind: 'dont',
              text: 'Do not explain the field in the placeholder. It disappears exactly when somebody needs to check what was asked.',
            },
            {
              kind: 'dont',
              text: 'Do not rely on the counter to enforce a limit. It reports and warns; the form that submits the value decides.',
            },
            {
              kind: 'dont',
              text: 'Do not turn off resizing unless the field sits in a fixed-height slot. Pulling a field taller is how people read back what they wrote.',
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
            It is a native <Code>{'<textarea>'}</Code>, so the browser handles every key. Nothing
            here is custom.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves focus into the field, then to the next control. It never types a tab character. A disabled field is skipped.',
              ],
              ['Typing', 'Enters text at the caret. The usual editing keys work as in any field.'],
              [
                'Enter',
                'Starts a new line. Unlike an Input, it never submits the form the field is in.',
              ],
            ]}
          />
          <Text>
            The resize grip is the browser’s and takes a pointer, not a key. <Code>rows</Code> is
            what sets a height a keyboard user gets.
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
                  A native <Code>{'<textarea>'}</Code>, announced as a multi-line text box. No ARIA
                  role is added.
                </>,
              ],
              [
                'Name',
                <>
                  The Field’s label, through its <Code>htmlFor</Code>, or <Code>aria-label</Code>{' '}
                  when it stands alone. A placeholder is not a name.
                </>,
              ],
              [
                'Description',
                <>
                  A Field’s sub-label and validation message, and the counter’s count, all read
                  through <Code>aria-describedby</Code>.
                </>,
              ],
              [
                'Over the limit',
                <>
                  The text area reports <Code>aria-invalid</Code>, and the counter becomes a polite
                  live region until the text is back under the limit.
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
                'Disabled',
                'The native disabled attribute. Announced as unavailable and skipped by Tab.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens the field paints with, in both themes, at this page’s
            neutral ramp. Text needs 4.5:1; the border and the focus ring need 3:1 (WCAG 2.2 AA,
            1.4.3 and 1.4.11). Disabled fields are exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** TextArea, in the template of Button's three frames. */
export function TextAreaPage() {
  return (
    <ComponentPage
      title="TextArea"
      source="src/components/TextArea"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TextAreaPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
