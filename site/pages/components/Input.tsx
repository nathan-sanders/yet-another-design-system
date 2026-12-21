import { AtSign, Bold, Copy, Italic, Link as LinkIcon, Paperclip, Search } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Input, InputGroup } from '../../../src/components/Input'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { InputPlayground } from './InputPlayground'

const heroCode = `<Field label="Email" description="We'll only use it to sign you in">
  <Input type="email" placeholder="ada@example.com" />
</Field>`

const sizesCode = `<Input size="small" aria-label="Search" placeholder="Search..." />
<Input aria-label="Search" placeholder="Search..." />
<Input size="large" aria-label="Search" placeholder="Search..." />`

const statesCode = `<Field label="Invalid" description="Sub label" invalid>
  <Input placeholder="Placeholder..." />
</Field>
<Field label="Disabled with a value" description="Sub label" disabled>
  <Input defaultValue="Already filled in" />
</Field>`

const addonsCode = `<Field label="Search" description="Leading and trailing">
  <InputGroup>
    <InputGroup.Addon align="inline-start" icon={Search} />
    <InputGroup.Input placeholder="Search..." />
    <InputGroup.Addon align="inline-end" icon={AtSign} />
  </InputGroup>
</Field>
<Field label="With a button" description="Ghost, so it sits inside the border">
  <InputGroup ring="input">
    <InputGroup.Addon align="inline-start" icon={Link} />
    <InputGroup.Input defaultValue="https://yads.example.com/invite/8bRBn0" readOnly />
    <InputGroup.Addon align="inline-end">
      <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy link" />
    </InputGroup.Addon>
  </InputGroup>
</Field>`

const textCode = `<Field label="Website" description="Include the protocol">
  <InputGroup>
    <InputGroup.Addon align="inline-start">
      <InputGroup.Text>https://</InputGroup.Text>
    </InputGroup.Addon>
    <InputGroup.Input placeholder="example.com" />
  </InputGroup>
</Field>
<Field label="Budget" description="Per month">
  <InputGroup>
    <InputGroup.Addon align="inline-start">
      <InputGroup.Text>$</InputGroup.Text>
    </InputGroup.Addon>
    <InputGroup.Input placeholder="0.00" inputMode="decimal" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>USD</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup>
</Field>`

const mixedCode = `<Field label="Add a comment" description="Markdown is supported">
  <InputGroup ring="input">
    <InputGroup.Addon align="inline-start" icon={AtSign} />
    <InputGroup.Input placeholder="Write something..." />
    <InputGroup.Addon align="block-end">
      <Button appearance="ghost" size="small" startIcon={Bold} aria-label="Bold" />
      <Button appearance="ghost" size="small" startIcon={Italic} aria-label="Italic" />
      <Button appearance="ghost" size="small" startIcon={Paperclip} aria-label="Attach a file" />
    </InputGroup.Addon>
  </InputGroup>
</Field>`

/** The tokens the box, its text and its addons paint with (`Input/styles.ts`). */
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
    against: 'The italic placeholder, and InputGroup.Text, on the field’s fill.',
  },
  {
    part: 'Addon icon',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'An InputGroup icon on the field’s fill.',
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
          storybook="components-input--playground"
          code={heroCode}
          description="An email field in a Field, which supplies the label and the sub-label."
          preview={
            <div className="w-80">
              <Field label="Email" description="We'll only use it to sign you in">
                <Input type="email" placeholder="ada@example.com" />
              </Field>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Input" registry="input">
          Input is a single line of free text with nothing to pick from: a name, an email, a URL.
          InputGroup, from the same import, is that field with something attached: an icon, a unit,
          a button that acts on what was typed. Neither owns a label; wrap it in a Field. For more
          than one line, use TextArea. For a value from a known set, use Select, Combobox or Radio,
          and for free text with suggestions, Autocomplete.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-sizes" title="Input — Sizes" subtitle="Small, default and large">
              <ExampleCard
                storybook="components-input--standalone"
                code={sizesCode}
                description={
                  <>
                    24, 32 and 40px tall, matching Button. Standing alone, with no Field, each takes
                    an <Code>aria-label</Code>: the toolbar search shape.
                  </>
                }
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Input size="small" aria-label="Search" placeholder="Search..." />
                    <Input aria-label="Search" placeholder="Search..." />
                    <Input size="large" aria-label="Search" placeholder="Search..." />
                  </div>
                }
              />
            </Example>
            <Example id="example-states" title="Input — States" subtitle="Invalid and disabled">
              <ExampleCard
                storybook="components-input--states"
                code={statesCode}
                description="Set validity and disabled on the Field, and they reach the input inside. Hover and focus come from the browser."
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="Invalid" description="Sub label" invalid>
                      <Input placeholder="Placeholder..." />
                    </Field>
                    <Field label="Disabled with a value" description="Sub label" disabled>
                      <Input defaultValue="Already filled in" />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-addons"
              title="InputGroup — Addons"
              subtitle="An icon at each end, or a button"
            >
              <ExampleCard
                storybook="components-inputgroup--inline-addons"
                code={addonsCode}
                description={
                  <>
                    <Code>icon</Code> sizes a glyph to the field. A Button goes in as children, and
                    the group takes <Code>ring="input"</Code> so the box only rings for the caret.
                  </>
                }
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="Search" description="Leading and trailing">
                      <InputGroup>
                        <InputGroup.Addon align="inline-start" icon={Search} />
                        <InputGroup.Input placeholder="Search..." />
                        <InputGroup.Addon align="inline-end" icon={AtSign} />
                      </InputGroup>
                    </Field>
                    <Field label="With a button" description="Ghost, so it sits inside the border">
                      <InputGroup ring="input">
                        <InputGroup.Addon align="inline-start" icon={LinkIcon} />
                        <InputGroup.Input
                          defaultValue="https://yads.example.com/invite/8bRBn0"
                          readOnly
                        />
                        <InputGroup.Addon align="inline-end">
                          <Button
                            appearance="ghost"
                            size="small"
                            startIcon={Copy}
                            aria-label="Copy link"
                          />
                        </InputGroup.Addon>
                      </InputGroup>
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-text"
              title="InputGroup — Text"
              subtitle="A prefix, a currency, a unit"
            >
              <ExampleCard
                storybook="components-inputgroup--text-addons"
                code={textCode}
                description="InputGroup.Text is subtle, so it reads as part of the field and not as something typed."
                preview={
                  <div className="flex w-80 flex-col gap-6">
                    <Field label="Website" description="Include the protocol">
                      <InputGroup>
                        <InputGroup.Addon align="inline-start">
                          <InputGroup.Text>https://</InputGroup.Text>
                        </InputGroup.Addon>
                        <InputGroup.Input placeholder="example.com" />
                      </InputGroup>
                    </Field>
                    <Field label="Budget" description="Per month">
                      <InputGroup>
                        <InputGroup.Addon align="inline-start">
                          <InputGroup.Text>$</InputGroup.Text>
                        </InputGroup.Addon>
                        <InputGroup.Input placeholder="0.00" inputMode="decimal" />
                        <InputGroup.Addon align="inline-end">
                          <InputGroup.Text>USD</InputGroup.Text>
                        </InputGroup.Addon>
                      </InputGroup>
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-mixed"
              title="InputGroup — Mixed alignment"
              subtitle="An icon beside the text, actions underneath"
            >
              <ExampleCard
                storybook="components-inputgroup--mixed-alignment"
                code={mixedCode}
                description={
                  <>
                    <Code>align</Code> is per addon, so a glyph can sit inline while a row of
                    actions takes a line of its own.
                  </>
                }
                preview={
                  <div className="w-96">
                    <Field label="Add a comment" description="Markdown is supported">
                      <InputGroup ring="input">
                        <InputGroup.Addon align="inline-start" icon={AtSign} />
                        <InputGroup.Input placeholder="Write something..." />
                        <InputGroup.Addon align="block-end">
                          <Button
                            appearance="ghost"
                            size="small"
                            startIcon={Bold}
                            aria-label="Bold"
                          />
                          <Button
                            appearance="ghost"
                            size="small"
                            startIcon={Italic}
                            aria-label="Italic"
                          />
                          <Button
                            appearance="ghost"
                            size="small"
                            startIcon={Paperclip}
                            aria-label="Attach a file"
                          />
                        </InputGroup.Addon>
                      </InputGroup>
                    </Field>
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            InputGroup draws the same box at the same three sizes as Input, with things attached.
            Its props, and its parts’:
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'Props']}
            first={180}
            rows={[
              [
                'InputGroup',
                <>
                  <Code>size</Code>, <Code>appearance</Code> and <Code>invalid</Code>, as on Input,
                  set once for every part inside. <Code>ring</Code> is <Code>'within'</Code> by
                  default; pass <Code>'input'</Code> as soon as an addon holds something focusable,
                  so only one ring shows at a time.
                </>,
              ],
              [
                'InputGroup.Input',
                <>
                  The <Code>{'<input>'}</Code>. Takes every native attribute, as Input does, but no{' '}
                  <Code>size</Code>: it reads the group’s.
                </>,
              ],
              [
                'InputGroup.Addon',
                <>
                  <Code>align</Code>: <Code>'inline-start'</Code> (the default),{' '}
                  <Code>'inline-end'</Code>, <Code>'block-start'</Code> or <Code>'block-end'</Code>.{' '}
                  <Code>icon</Code> takes a Lucide icon and sizes it to the field; anything else
                  goes in as children.
                </>,
              ],
              [
                'InputGroup.Text',
                <>
                  Text in an addon, such as <Code>https://</Code> or <Code>USD</Code>, in Content
                  Subtle.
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
              [
                'Box',
                'The bordered fill. It carries the focus ring, the invalid border and the disabled fade, read off the input inside.',
              ],
              [
                'Input',
                'The native input. Its padding fills the box, so a click anywhere in the field places the caret.',
              ],
              ['Placeholder', 'An example of the answer, in italic Content Subtle.'],
              [
                'Addon',
                'InputGroup only. Beside the text (inline) or on a line of its own above or below it (block).',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Input/CLAUDE.md and the Figma Docs pages
        // (`↪ Input` and `↪ Input Group`).
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for free text with nothing to pick from: a name, an email, a URL.',
            },
            {
              kind: 'do',
              text: 'Give it a name. A Field around it, or an aria-label for the toolbar search shape.',
            },
            {
              kind: 'do',
              text: 'Keep Ghost for a search entry that has something beside it doing the identifying, like a magnifier or a label.',
            },
            {
              kind: 'do',
              text: 'Use it when something has to travel with the field: a leading icon, a unit, a button that acts on what was typed.',
            },
            {
              kind: 'do',
              text: 'Put a single glyph inline and a row of actions on its own line. The two are separate decisions per addon, not one switch.',
            },
            {
              kind: 'do',
              text: 'Disable a button inside an addon yourself. The group’s fade stops pointers on the box but does not reach arbitrary children.',
            },
            {
              kind: 'dont',
              text: 'Do not use an input where the value has to come from a known set. Select, Combobox and Radio all exist for that.',
            },
            {
              kind: 'dont',
              text: 'Do not explain the field in the placeholder. It disappears exactly when somebody needs to check what was asked.',
            },
            {
              kind: 'dont',
              text: 'Do not disable a field to make it read-only. A disabled field drops out of reach and reads at 40% opacity.',
            },
            {
              kind: 'dont',
              text: 'Do not fill both ends with controls. A field with something attached at every edge stops reading as a field.',
            },
            {
              kind: 'dont',
              text: 'Do not put the label in an addon. Field owns the label, and these two are the control and nothing else.',
            },
            {
              kind: 'dont',
              text: 'Do not let an icon be the only thing naming the field. An icon is an affordance, not an accessible name.',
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
            It is a native <Code>{'<input>'}</Code>, so the browser handles every key. Nothing here
            is custom.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves focus into the field, then to the next control. In an InputGroup, a Button in an addon is its own stop. A disabled field is skipped.',
              ],
              ['Typing', 'Enters text at the caret. The usual editing keys work as in any field.'],
              ['Enter', 'Submits the form the field is in, as a native input does.'],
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
                  The native input’s own: a text box for text and email, a search box for{' '}
                  <Code>type="search"</Code>. No ARIA role is added.
                </>,
              ],
              [
                'Name',
                <>
                  The Field’s label, through its <Code>htmlFor</Code>, or <Code>aria-label</Code>{' '}
                  when it stands alone. A placeholder or an addon icon is not a name: icons in an
                  addon are hidden from assistive technology.
                </>,
              ],
              [
                'Description',
                <>
                  A Field’s sub-label and validation message, both read through{' '}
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
                'Disabled',
                'The native disabled attribute. Announced as unavailable and skipped by Tab.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens the field paints with, in both themes, at this page’s
            neutral ramp. Text needs 4.5:1; the border, an addon icon and the focus ring need 3:1
            (WCAG 2.2 AA, 1.4.3 and 1.4.11). Disabled fields are exempt. A ghost field has no border
            at rest, so it leans on an icon or a label beside it to be found.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Input and InputGroup, one page, in the template of Button's three frames. */
export function InputPage() {
  return (
    <ComponentPage
      title="Input"
      source="src/components/Input"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <InputPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
