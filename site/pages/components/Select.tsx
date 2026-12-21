import { Globe, Lock, Users } from 'lucide-react'

import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Select } from '../../../src/components/Select'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { SelectPlayground } from './SelectPlayground'
import { APPLES, PLAYGROUND_START, selectCode } from './selectCode'

const heroCode = selectCode(PLAYGROUND_START)

const groupsCode = `<Field label="Visibility" nativeLabel={false}>
  <Select defaultValue="team" placeholder="Choose visibility…">
    <Select.Group label="Private">
      <Select.Item value="only-me" startIcon={Lock}>
        Only me
      </Select.Item>
      <Select.Item value="team" startIcon={Users}>
        My team
      </Select.Item>
    </Select.Group>
    <Select.Group label="Public">
      <Select.Item value="anyone" startIcon={Globe}>
        Anyone with the link
      </Select.Item>
      <Select.Item value="indexed" startIcon={Globe} disabled>
        Listed publicly
      </Select.Item>
    </Select.Group>
  </Select>
</Field>`

const descriptionsCode = `<Field label="Visibility" nativeLabel={false}>
  <Select defaultValue="team" placeholder="Choose visibility…">
    <Select.Item value="only-me" startIcon={Lock} description="Nobody else can open it">
      Only me
    </Select.Item>
    <Select.Item value="team" startIcon={Users} description="Everyone in the workspace">
      My team
    </Select.Item>
    <Select.Item value="anyone" startIcon={Globe} description="Anyone who has the address">
      Anyone with the link
    </Select.Item>
  </Select>
</Field>`

const multipleCode = `<Field label="Apples" description="Pick as many as you like" nativeLabel={false}>
  <Select
    multiple
    defaultValue={["gala", "fuji", "pink-lady"]}
    placeholder="Select apples…"
  >
    <Select.Item value="gala">Gala</Select.Item>
    <Select.Item value="fuji">Fuji</Select.Item>
    <Select.Item value="honeycrisp">Honeycrisp</Select.Item>
    <Select.Item value="granny-smith">Granny Smith</Select.Item>
    <Select.Item value="pink-lady">Pink Lady</Select.Item>
  </Select>
</Field>`

const standaloneCode = `<Select hug aria-label="Sort by" defaultValue="newest">
  <Select.Item value="newest">Newest first</Select.Item>
  <Select.Item value="oldest">Oldest first</Select.Item>
  <Select.Item value="name">Name</Select.Item>
</Select>`

/**
 * The rows as an array, not a component of their own: Select finds its rows'
 * labels by walking its children for `Select.Item`. A wrapper's rows register
 * their labels only once the list has opened, and the hero starts with a value
 * selected, so a wrapper would show the raw value until then.
 */
const appleItems = APPLES.map(({ value, label }) => (
  <Select.Item key={value} value={value}>
    {label}
  </Select.Item>
))

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-select--playground"
          code={heroCode}
          description="A Field labels it, and the trigger shows the value or an italic placeholder. Open it with the mouse and the list lands over the trigger, the chosen row on the trigger’s text."
          preview={
            <Field label="Apple" nativeLabel={false} className="w-80">
              <Select placeholder="Select apple…">{appleItems}</Select>
            </Field>
          }
        />,
        <ComponentUsage key="usage" name="Select" registry="select">
          Select picks one value, or several, from a list too long to show at once and short enough
          to scroll. For two or three options, use Radio or SegmentedControl, which show them all.
          For a list you would have to search, use Combobox. When a value off the list is allowed,
          use Autocomplete.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-groups"
              title="Select — Groups"
              subtitle="Sections with a heading and a rule between them"
            >
              <ExampleCard
                storybook="components-select--groups"
                code={groupsCode}
                description="Select.Group gives a run of rows a heading. Each row has an icon, and the chosen row’s icon follows it into the trigger. A disabled row can be seen but not chosen."
                preview={
                  <Field label="Visibility" nativeLabel={false} className="w-80">
                    <Select defaultValue="team" placeholder="Choose visibility…">
                      <Select.Group label="Private">
                        <Select.Item value="only-me" startIcon={Lock}>
                          Only me
                        </Select.Item>
                        <Select.Item value="team" startIcon={Users}>
                          My team
                        </Select.Item>
                      </Select.Group>
                      <Select.Group label="Public">
                        <Select.Item value="anyone" startIcon={Globe}>
                          Anyone with the link
                        </Select.Item>
                        <Select.Item value="indexed" startIcon={Globe} disabled>
                          Listed publicly
                        </Select.Item>
                      </Select.Group>
                    </Select>
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-descriptions"
              title="Select — Descriptions"
              subtitle="A second line under each row"
            >
              <ExampleCard
                storybook="components-select--with-descriptions"
                code={descriptionsCode}
                description="A row with a description grows from 32px to 52px. The trigger shows the label alone."
                preview={
                  <Field label="Visibility" nativeLabel={false} className="w-80">
                    <Select defaultValue="team" placeholder="Choose visibility…">
                      <Select.Item
                        value="only-me"
                        startIcon={Lock}
                        description="Nobody else can open it"
                      >
                        Only me
                      </Select.Item>
                      <Select.Item
                        value="team"
                        startIcon={Users}
                        description="Everyone in the workspace"
                      >
                        My team
                      </Select.Item>
                      <Select.Item
                        value="anyone"
                        startIcon={Globe}
                        description="Anyone who has the address"
                      >
                        Anyone with the link
                      </Select.Item>
                    </Select>
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-multiple"
              title="Select — Multiple"
              subtitle="Several values, a checkbox on each row"
            >
              <ExampleCard
                storybook="components-select--multi-select"
                code={multipleCode}
                description="The trigger reads Gala +2 more rather than a run of labels. With no single row to line up, the list opens below the trigger."
                preview={
                  <Field
                    label="Apples"
                    description="Pick as many as you like"
                    nativeLabel={false}
                    className="w-80"
                  >
                    <Select
                      multiple
                      defaultValue={['gala', 'fuji', 'pink-lady']}
                      placeholder="Select apples…"
                    >
                      {appleItems}
                    </Select>
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-standalone"
              title="Select — Standalone"
              subtitle="A filter that hugs its value, named by aria-label"
            >
              <ExampleCard
                storybook="components-select--standalone"
                code={standaloneCode}
                description="Without a Field, the select still needs a name, so it takes an aria-label. hug shrinks the trigger to its value, for a toolbar."
                preview={
                  <Select hug aria-label="Sort by" defaultValue="newest">
                    <Select.Item value="newest">Newest first</Select.Item>
                    <Select.Item value="oldest">Oldest first</Select.Item>
                    <Select.Item value="name">Name</Select.Item>
                  </Select>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            first={140}
            rows={[
              [
                'Trigger',
                'The 24, 32 or 40px box that shows the value and opens the list. Select draws it; you never compose it.',
              ],
              [
                'Value',
                'The chosen row’s label, with its icon when the rows have them. Italic placeholder until something is chosen.',
              ],
              ['Chevron', 'The icon at the trigger’s end.'],
              [
                'Popup',
                'The list, on Background Primary with a medium shadow. It opens over the trigger for a single select and below it for a multiple one.',
              ],
              [
                'Group',
                'Select.Group: an optional heading over a run of rows, with a rule above it.',
              ],
              [
                'Item',
                'Select.Item: one row, 32px tall, 52px with a description. A trailing check marks the chosen row; a multiple select leads each row with a checkbox.',
              ],
              [
                'Scroll arrows',
                'Shown at the top and bottom when the list is longer than its room.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            Select draws the trigger and the popup, and its children are the rows. These are the
            props the rows take.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'Props']}
            first={140}
            rows={[
              [
                'Select.Item',
                <>
                  <Code>value</Code> (required), the label as <Code>children</Code>,{' '}
                  <Code>startIcon</Code> (a Lucide icon, or an element such as a color swatch),{' '}
                  <Code>description</Code> for a second line, and <Code>disabled</Code>.
                </>,
              ],
              [
                'Select.Group',
                <>
                  <Code>label</Code>, the heading over its rows, and the rows as{' '}
                  <Code>children</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Select/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it when the value must come from a list too long to show at once and short enough to scroll.',
            },
            {
              kind: 'do',
              text: 'Order the options the way somebody would look for them, not the way the data arrives.',
            },
            {
              kind: 'do',
              text: 'Let a Field label it. The trigger draws the value, never the label.',
            },
            {
              kind: 'do',
              text: 'Give every row an icon or none. The trigger shows the chosen row’s icon, and a list where only some rows have one reads as misaligned.',
            },
            {
              kind: 'dont',
              text: 'Do not use a Select for a list you would have to search. Past scrolling, it is a Combobox.',
            },
            {
              kind: 'dont',
              text: 'Do not use one for two or three options. Radio or a Segmented Control shows them all at once.',
            },
            {
              kind: 'dont',
              text: 'Do not put the label or a real option in the placeholder. It is italic because it is not a value anybody chose.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/**
 * The tokens Select paints with (`Select.tsx`), each pair as it sits: the
 * trigger on the page, the rows on the popup.
 */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Value',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'Content/Primary on the trigger’s Input/Background. The chevron is the same color.',
  },
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'Content/Subtle, in italic, on Input/Background.',
  },
  {
    part: 'Trigger border',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'Input/Border, the trigger’s outline, on the canvas.',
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
    part: 'Row',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'Content/Primary on the popup’s Background Primary. The check is the same color.',
  },
  {
    part: 'Highlighted row',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'Content/Primary on Background Subtle, the row under the pointer or the arrows.',
  },
  {
    part: 'Description',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'Content/Subtle on the popup. Group headings use the same pair.',
  },
  {
    part: 'Checkbox, off',
    foreground: 'input-border',
    background: 'surface-background-primary',
    against: 'A multiple select’s empty box, Input/Border, on the popup.',
    minimum: 3,
  },
  {
    part: 'Checkbox, on',
    foreground: 'input-selected',
    background: 'surface-background-primary',
    against: 'The filled box, Input/Selected, on the popup.',
    minimum: 3,
  },
  {
    part: 'Checkbox check',
    foreground: 'input-selected-foreground',
    background: 'input-selected',
    against: 'Input/Selected Foreground on the filled box.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring around the trigger, on the canvas.',
    minimum: 3,
  },
  {
    part: 'Row focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-background-primary',
    against: 'The outer ring around a row, on the popup.',
    minimum: 3,
  },
]

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            Base UI’s Select handles every key. The trigger is a native button; the rows take real
            focus as you move through them. Opened from the keyboard, the list drops below the
            trigger instead of covering it.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Moves focus to the trigger. A disabled select is skipped.'],
              [
                'Enter, Space, Down or Up arrow',
                'On the trigger, opens the list on the chosen row.',
              ],
              [
                'Down and Up arrows',
                'In the list, move from row to row. They stop at the ends rather than wrap.',
              ],
              ['Home and End', 'Move to the first and the last row.'],
              [
                'Enter or Space',
                'Chooses the row. A single select closes and returns focus to the trigger; a multiple one toggles the row and stays open.',
              ],
              ['Escape', 'Closes the list without changing the value.'],
              [
                'Typing',
                'Moves to the row whose label starts with what you typed. On a closed single select, it changes the value directly.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            first={140}
            rows={[
              [
                'Trigger',
                <>
                  <Code>role="combobox"</Code> with <Code>aria-expanded</Code> and{' '}
                  <Code>aria-haspopup="listbox"</Code>, from Base UI. It reads its value.
                </>,
              ],
              [
                'Name',
                <>
                  A surrounding Field’s label, through <Code>aria-labelledby</Code>. Without one,
                  pass <Code>aria-label</Code>. Field needs <Code>nativeLabel={'{false}'}</Code>{' '}
                  here, so a click on the label doesn’t open the list.
                </>,
              ],
              [
                'List',
                <>
                  <Code>role="listbox"</Code>, with <Code>aria-multiselectable</Code> when{' '}
                  <Code>multiple</Code> is on.
                </>,
              ],
              [
                'Rows',
                <>
                  <Code>role="option"</Code> with <Code>aria-selected</Code>. A disabled row carries{' '}
                  <Code>aria-disabled</Code>: the arrows still reach it, but it can’t be chosen.
                </>,
              ],
              [
                'Groups',
                <>
                  <Code>role="group"</Code>, named by its heading through{' '}
                  <Code>aria-labelledby</Code>.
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
                'Form value',
                <>
                  A hidden input submits the value when the select has a <Code>name</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1, and borders, the checkbox and the focus ring 3:1 (WCAG 2.2
            AA, 1.4.3 and 1.4.11). A disabled select or row is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Select`, built from the Button template: Overview, Properties, Accessibility. */
export function SelectPage() {
  return (
    <ComponentPage
      title="Select"
      source="src/components/Select"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <SelectPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
