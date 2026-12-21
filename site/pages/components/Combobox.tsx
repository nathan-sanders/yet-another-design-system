import { useState } from 'react'
import { Globe, Lock, Users } from 'lucide-react'

import { Code } from '../../../src/components/Code'
import { Combobox, type ComboboxItemData } from '../../../src/components/Combobox'
import { Field } from '../../../src/components/Field'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ComboboxPlayground } from './ComboboxPlayground'
import { DESTINATIONS, PEOPLE, countries } from './comboboxCode'

const heroCode = `const countries = [
  { value: "af", label: "Afghanistan" },
  { value: "ax", label: "Åland Islands" },
  // … every country in ISO 3166-1, 249 in all
]

<Field label="Country" description="Only where we ship" nativeLabel={false}>
  <Combobox items={countries} placeholder="Select country" searchPlaceholder="e.g. Japan" />
</Field>`

const multipleCode = `<Field label="Reviewers" description="At least two, please">
  <Combobox
    multiple
    items={people}
    defaultValue={[people[0], people[2]]}
    placeholder="Add reviewers…"
  />
</Field>`

const groupsCode = `<Field label="Destination" nativeLabel={false}>
  <Combobox
    placeholder="Select destination"
    items={[
      { value: "Europe", items: europe },
      { value: "Americas", items: americas },
      { value: "Rest of world", items: restOfWorld },
    ]}
  />
</Field>`

const rowsCode = `const visibility = [
  { value: "only-me", label: "Only me", description: "Nobody else can open it" },
  { value: "team", label: "My team", description: "Everyone in the workspace" },
  { value: "anyone", label: "Anyone with the link", description: "Anyone who has the address" },
]

<Field label="Visibility" nativeLabel={false}>
  <Combobox items={visibility} defaultValue={visibility[1]} placeholder="Choose visibility">
    {(item) => (
      <Combobox.Item
        key={item.value}
        value={item}
        description={item.description}
        startIcon={item.value === "only-me" ? Lock : item.value === "team" ? Users : Globe}
      >
        {item.label}
      </Combobox.Item>
    )}
  </Combobox>
</Field>`

const createCode = `const [tags, setTags] = useState(TAGS)
const [chosen, setChosen] = useState([TAGS[0]])

<Field label="Tags">
  <Combobox
    multiple
    items={tags}
    value={chosen}
    onValueChange={setChosen}
    onCreate={(label) => {
      const tag = { value: label.toLowerCase().replace(/\\s+/g, "-"), label }
      setTags((current) => [...current, tag])
      return tag
    }}
    placeholder="Add tags…"
  />
</Field>`

const VISIBILITY: ComboboxItemData[] = [
  { value: 'only-me', label: 'Only me', description: 'Nobody else can open it' },
  { value: 'team', label: 'My team', description: 'Everyone in the workspace' },
  { value: 'anyone', label: 'Anyone with the link', description: 'Anyone who has the address' },
]

const TAGS: ComboboxItemData[] = [
  { value: 'summer-menu', label: 'Summer Menu' },
  { value: 'smoothies', label: 'Smoothies' },
  { value: 'local-farms', label: 'Local farms' },
]

/** The `Create` story: the list is the caller's, and it grows. */
function Tags() {
  const [tags, setTags] = useState(TAGS)
  const [chosen, setChosen] = useState<ComboboxItemData[]>([TAGS[0]])
  return (
    <Field label="Tags" className="w-96 max-w-full">
      <Combobox
        multiple
        items={tags}
        value={chosen}
        onValueChange={(next) => setChosen(next as ComboboxItemData[])}
        onCreate={(label) => {
          const tag = { value: label.toLowerCase().replace(/\s+/g, '-'), label }
          setTags((current) => [...current, tag])
          return tag
        }}
        placeholder="Add tags…"
      />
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
          storybook="components-combobox--playground"
          code={heroCode}
          description="A single select over every country. The field is a trigger; the search box opens in the popup, and typing filters the list."
          preview={
            <Field
              label="Country"
              description="Only where we ship"
              nativeLabel={false}
              className="w-80 max-w-full"
            >
              <Combobox
                items={countries}
                placeholder="Select country"
                searchPlaceholder="e.g. Japan"
              />
            </Field>
          }
        />,
        <ComponentUsage key="usage" name="Combobox" registry="combobox">
          Combobox picks a value from a list too long to scroll, by typing to filter it. The value
          has to come from the list. If an answer off the list is still allowed, use Autocomplete:
          the two look the same, and that is the only difference between them. For a list short
          enough to scroll, use Select, and for a few options shown at once, Radio or
          SegmentedControl.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-multiple"
              title="Combobox — Multi select"
              subtitle="Several values, as Tokens in the field"
            >
              <ExampleCard
                storybook="components-combobox--multi-select"
                code={multipleCode}
                description="With multiple, the field is the input and the chosen values sit in front of the caret. Backspace in an empty field removes the last one."
                preview={
                  <Field
                    label="Reviewers"
                    description="At least two, please"
                    className="w-96 max-w-full"
                  >
                    <Combobox
                      multiple
                      items={PEOPLE}
                      defaultValue={[PEOPLE[0], PEOPLE[2]]}
                      placeholder="Add reviewers…"
                    />
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-groups"
              title="Combobox — Groups"
              subtitle="Rows under headings, filtered per group"
            >
              <ExampleCard
                storybook="components-combobox--groups"
                code={groupsCode}
                description="Pass items as { value, items } groups. Each heading is drawn as a Combobox.Group, with a rule between groups."
                preview={
                  <Field label="Destination" nativeLabel={false} className="w-80 max-w-full">
                    <Combobox placeholder="Select destination" items={DESTINATIONS} />
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-rows"
              title="Combobox — Custom rows"
              subtitle="Combobox.Item with an icon and a description"
            >
              <ExampleCard
                storybook="components-combobox--with-descriptions"
                code={rowsCode}
                description="A function child draws each row as a Combobox.Item. Put startIcon in the items instead and the trigger shows the chosen row’s icon too."
                preview={
                  <Field label="Visibility" nativeLabel={false} className="w-96 max-w-full">
                    <Combobox
                      items={VISIBILITY}
                      defaultValue={VISIBILITY[1]}
                      placeholder="Choose visibility"
                    >
                      {(item) => (
                        <Combobox.Item
                          key={item.value}
                          value={item}
                          description={item.description}
                          startIcon={
                            item.value === 'only-me' ? Lock : item.value === 'team' ? Users : Globe
                          }
                        >
                          {item.label}
                        </Combobox.Item>
                      )}
                    </Combobox>
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-create"
              title="Combobox — Create"
              subtitle="A list that grows, like tags"
            >
              <ExampleCard
                storybook="components-combobox--create"
                code={createCode}
                description="Type a tag that isn’t there and a Create row ends the list. onCreate returns the new item, which goes into items too, so the value still comes from the list."
                preview={<Tags />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <Text>
            One component, two shapes. A single select is a trigger with the search in its popup; a
            multi select is a field you type into, with the chosen values as Tokens.
          </Text>
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Trigger',
                'Single select. The field: the chosen value, or the placeholder in italic, and a chevron.',
              ],
              [
                'Tokenizer',
                'Multi select. The field holds a Token per chosen value, then the caret.',
              ],
              ['Popup', 'The panel under the field, as wide as the field.'],
              [
                'Search',
                'Single select. The search box at the top of the popup, with a magnifier.',
              ],
              [
                'List',
                'The rows. It stops at twelve and a half rows and scrolls, with the chosen row centered.',
              ],
              [
                'Item',
                'One row: an optional icon, the label and a description, and the mark on a chosen row.',
              ],
              ['Group', 'A heading over its rows, with a rule above each group but the first.'],
              ['Empty', 'Shown in place of the list when the filter matches nothing.'],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            Most comboboxes need only <Code>items</Code>. The parts are for drawing rows yourself.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'What it is for']}
            first={160}
            rows={[
              [
                'Combobox.Item',
                <>
                  One row, from a function child: <Code>value</Code> (the item itself),{' '}
                  <Code>startIcon</Code>, <Code>description</Code> and <Code>disabled</Code>. Its
                  mark comes from the Combobox it sits in, not from a prop.
                </>,
              ],
              [
                'Combobox.Group',
                <>
                  A heading over its rows: <Code>label</Code> and <Code>items</Code>. Drawn for you
                  when <Code>items</Code> is grouped; write it by hand only for a hand-built list.
                </>,
              ],
              [
                'Combobox.Root and the rest',
                <>
                  Base UI’s own parts (<Code>Trigger</Code>, <Code>Input</Code>, <Code>Chips</Code>,{' '}
                  <Code>List</Code>, <Code>Collection</Code>…), unstyled, for a shape the wrapper
                  can’t express.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Combobox/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Reach for it when the value must come from a list too long to scroll, and typing is how you find it.',
            },
            {
              kind: 'do',
              text: 'Pass the options as items. Rows written as children are never filtered, so the search would silently match nothing.',
            },
            {
              kind: 'do',
              text: 'Give every row an icon or none. The trigger shows the chosen row’s icon, and a list where only some rows have one reads as misaligned.',
            },
            {
              kind: 'do',
              text: 'Use the multi-select shape when several values are chosen: the field becomes the input, and the chosen values sit in front of the caret as Tokens.',
            },
            {
              kind: 'dont',
              text: 'Do not use it when an answer off the list is still allowed. That is Autocomplete, and it is the only difference between them.',
            },
            {
              kind: 'dont',
              text: 'Do not leave the empty state out. A filter that empties the list without saying so looks broken.',
            },
            {
              kind: 'dont',
              text: 'Do not color the tokens in the field. A token is a value somebody chose, in the card color; something colored that you read is a Badge.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/**
 * The tokens Combobox paints with (`Combobox.tsx`, `styles.ts`, and the
 * Token chips), each pair as it sits on the page or in the popup.
 */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Value',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'The chosen value, and the typed text, on Input/Background.',
  },
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'Content/Subtle on Input/Background.',
  },
  {
    part: 'Field border',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'Input/Border, the field’s outline, on the canvas.',
    minimum: 3,
  },
  {
    part: 'Chevron',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'The trigger’s chevron on Input/Background.',
    minimum: 3,
  },
  {
    part: 'Token',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'A chosen value’s label on its Token.',
  },
  {
    part: 'Row',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'A row’s label, and its check, on the popup.',
  },
  {
    part: 'Highlighted row',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'A row’s label on the highlight.',
  },
  {
    part: 'Secondary text',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'A row’s description, a group heading and the empty message, on the popup.',
  },
  {
    part: 'Indicator, off',
    foreground: 'input-border',
    background: 'surface-background-primary',
    against: 'The leading checkbox or radio’s outline on the popup.',
    minimum: 3,
  },
  {
    part: 'Indicator, on',
    foreground: 'input-selected-foreground',
    background: 'input-selected',
    against: 'The tick or dot on Input/Selected.',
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
    against: 'The outer ring on the canvas.',
    minimum: 3,
  },
]

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            Base UI’s Combobox handles every key. Focus stays in the search box or the caret while
            the arrows move a highlight through the list, so you can keep typing.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Moves focus to the field. A disabled combobox is skipped.'],
              [
                'Enter or Space',
                'Single select, on the trigger: opens the list and moves focus to its search box.',
              ],
              ['Down and up arrows', 'Open the list, then move the highlight through the rows.'],
              ['Typing', 'Filters the list. A multi select opens it as you type.'],
              [
                'Enter',
                'In the list: chooses the highlighted row. A single select closes; a multi select adds or removes the row and stays open.',
              ],
              [
                'Escape',
                'Closes the list. A single select returns focus to the trigger. In a multi select with the list already closed, it clears every chosen value.',
              ],
              ['Home and End', 'Move the caret to the start or end of the typed text.'],
              ['Backspace', 'Multi select, in an empty field: removes the last chosen value.'],
              [
                'Left and right arrows',
                'Multi select, from the start of the field: move focus through the Tokens. Backspace or Delete removes the focused one.',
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
                'Role',
                <>
                  <Code>role="combobox"</Code> with <Code>aria-expanded</Code> and{' '}
                  <Code>aria-controls</Code>, on the trigger in a single select and on the caret in
                  a multi select. A single select’s trigger adds <Code>aria-haspopup="dialog"</Code>
                  .
                </>,
              ],
              [
                'Name',
                <>
                  The Field’s label, or <Code>aria-label</Code> when it stands alone. Use{' '}
                  <Code>nativeLabel={'{false}'}</Code> on the Field for a single select, since its
                  trigger is a button; a multi select keeps the default, so clicking the label lands
                  the caret.
                </>,
              ],
              [
                'Popup',
                <>
                  A single select’s popup is a <Code>dialog</Code> named by the placeholder, with
                  its search box named by <Code>searchLabel</Code> (Search). A multi select’s is
                  presentational, with no name.
                </>,
              ],
              [
                'List and rows',
                <>
                  <Code>role="listbox"</Code>, <Code>aria-multiselectable</Code> when{' '}
                  <Code>multiple</Code>; each row an <Code>option</Code> with{' '}
                  <Code>aria-selected</Code>. A group is a <Code>group</Code> named by its heading.
                  The highlight is announced through <Code>aria-activedescendant</Code>, since focus
                  never leaves the input.
                </>,
              ],
              [
                'Tokens',
                <>
                  The chosen values are a <Code>toolbar</Code>, one tab stop between them. Each
                  remove button is named “Remove” and the value’s label.
                </>,
              ],
              [
                'No results',
                'The empty message sits in a polite live region, so it is read out when the filter empties the list.',
              ],
              [
                'Invalid and disabled',
                <>
                  <Code>aria-invalid</Code>, from the <Code>invalid</Code> prop or an invalid Field;
                  a disabled field is the native attribute.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1, and the border, chevron, indicators and focus ring 3:1
            (WCAG 2.2 AA, 1.4.3 and 1.4.11). A disabled combobox is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Combobox`, built from the Button template: Overview, Properties, Accessibility. */
export function ComboboxPage() {
  return (
    <ComponentPage
      title="Combobox"
      source="src/components/Combobox"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ComboboxPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
