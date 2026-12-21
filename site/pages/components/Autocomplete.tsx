import { Clock } from 'lucide-react'

import { Autocomplete, type AutocompleteItemData } from '../../../src/components/Autocomplete'
import samplePhoto from '../../../src/components/Avatar/sample-photo.png'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { AutocompletePlayground } from './AutocompletePlayground'
import { GROUPED, PEOPLE, RECENT } from './autocompleteCode'

const heroCode = `const recent = [
  { value: "annual report", label: "annual report" },
  { value: "brand guidelines", label: "brand guidelines" },
  { value: "design tokens", label: "design tokens" },
  { value: "onboarding checklist", label: "onboarding checklist" },
  { value: "quarterly roadmap", label: "quarterly roadmap" },
]

<Field label="Search" description="Suggestions from your recent searches">
  <Autocomplete items={recent} placeholder="Search anything…" />
</Field>`

const offListCode = `<Field label="Search" description="Nothing on the list matches, and the value stands anyway">
  <Autocomplete items={recent} defaultValue="sourdough starter" />
</Field>`

const avatarsCode = `const people = [
  {
    value: "Ada Lovelace",
    label: "Ada Lovelace",
    description: "Analytical Engine",
    avatar: { src: photo, name: "Ada Lovelace", status: "online" },
  },
  {
    value: "Alan Turing",
    label: "Alan Turing",
    description: "Computing Machinery",
    avatar: { name: "Alan Turing" },
  },
  // …
]

<Field label="Assignee">
  <Autocomplete items={people} placeholder="Search people…" />
</Field>`

const iconsCode = `<Field label="Jump to">
  <Autocomplete items={recent} placeholder="Search anything…">
    {(entry) => (
      <Autocomplete.Item key={entry.value} value={entry} startIcon={Clock}>
        {entry.label}
      </Autocomplete.Item>
    )}
  </Autocomplete>
</Field>`

const groupsCode = `<Field label="Search">
  <Autocomplete
    items={[
      { value: "Recent", items: recent.slice(0, 3) },
      {
        value: "Saved searches",
        items: [
          { value: "is:open assignee:me", label: "is:open assignee:me" },
          { value: "label:blocked", label: "label:blocked" },
        ],
      },
    ]}
  />
</Field>`

/** The stories' people, Ada with the sample photo as `WithAvatars` draws her. */
const PEOPLE_WITH_PHOTO: AutocompleteItemData[] = PEOPLE.map((person, i) =>
  i === 0 ? { ...person, avatar: { ...person.avatar, src: samplePhoto } } : person,
)

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-autocomplete--playground"
          code={heroCode}
          description="A search box that remembers recent searches. Typing filters the suggestions, and anything typed is still an answer."
          preview={
            <Field
              label="Search"
              description="Suggestions from your recent searches"
              className="w-80 max-w-full"
            >
              <Autocomplete items={RECENT} placeholder="Search anything…" />
            </Field>
          }
        />,
        <ComponentUsage key="usage" name="Autocomplete" registry="autocomplete">
          Autocomplete is free text with suggestions that do not constrain it. Use it when what
          somebody types is the answer and the list only saves keystrokes: a search box, a city, a
          tag they may be inventing. If the value has to come from the list, use Combobox: the two
          look the same, and that is the only difference between them. With nothing to suggest, use
          Input.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-off-list"
              title="Autocomplete — Off the list"
              subtitle="A value no suggestion matches"
            >
              <ExampleCard
                storybook="components-autocomplete--off-list"
                code={offListCode}
                description="The value is the typed text. Nothing on the list matches it, and it stands anyway. Picking a suggestion only writes its label into the field."
                preview={
                  <Field
                    label="Search"
                    description="Nothing on the list matches, and the value stands anyway"
                    className="w-80 max-w-full"
                  >
                    <Autocomplete items={RECENT} defaultValue="sourdough starter" />
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-avatars"
              title="Autocomplete — Avatars"
              subtitle="People, with a picture and a second line"
            >
              <ExampleCard
                storybook="components-autocomplete--with-avatars"
                code={avatarsCode}
                description="A row draws a 20px Avatar when its data has one, and a description under the label when it has that."
                preview={
                  <Field label="Assignee" className="w-80 max-w-full">
                    <Autocomplete items={PEOPLE_WITH_PHOTO} placeholder="Search people…" />
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-icons"
              title="Autocomplete — Custom rows"
              subtitle="Autocomplete.Item with an icon"
            >
              <ExampleCard
                storybook="components-autocomplete--with-icons"
                code={iconsCode}
                description="A function child draws each row as an Autocomplete.Item, here with a clock for a recent search."
                preview={
                  <Field label="Jump to" className="w-80 max-w-full">
                    <Autocomplete items={RECENT} placeholder="Search anything…">
                      {(entry) => (
                        <Autocomplete.Item key={entry.value} value={entry} startIcon={Clock}>
                          {entry.label}
                        </Autocomplete.Item>
                      )}
                    </Autocomplete>
                  </Field>
                }
              />
            </Example>
            <Example
              id="example-groups"
              title="Autocomplete — Groups"
              subtitle="Suggestions under headings"
            >
              <ExampleCard
                storybook="components-autocomplete--groups"
                code={groupsCode}
                description="Pass items as { value, items } groups. Each heading is drawn as an Autocomplete.Group, with a rule between groups."
                preview={
                  <Field label="Search" className="w-80 max-w-full">
                    <Autocomplete items={GROUPED} />
                  </Field>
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
              ['Field', 'Input’s box, 24, 32 or 40px tall. No chevron: there is nothing to open.'],
              ['Icon', 'The glyph before the text, a magnifier unless you pass another or null.'],
              ['Input', 'Where the value is typed. The value is this text, not a chosen item.'],
              ['Popup', 'The panel of suggestions under the field, as wide as the field.'],
              ['Item', 'One suggestion: an optional avatar or icon, the label and a description.'],
              [
                'Group',
                'A heading over its suggestions, with a rule above each group but the first.',
              ],
              ['Empty', 'Shown in place of the list when nothing matches.'],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            Most autocompletes need only <Code>items</Code>. The parts are for drawing rows
            yourself.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'What it is for']}
            first={180}
            rows={[
              [
                'Autocomplete.Item',
                <>
                  One suggestion, from a function child: <Code>value</Code> (the item itself),{' '}
                  <Code>startIcon</Code>, <Code>avatar</Code>, <Code>description</Code> and{' '}
                  <Code>disabled</Code>. It has no selected state and no check.
                </>,
              ],
              [
                'Autocomplete.Group',
                <>
                  A heading over its suggestions: <Code>label</Code> and <Code>items</Code>. Drawn
                  for you when <Code>items</Code> is grouped.
                </>,
              ],
              [
                'Autocomplete.Root and the rest',
                <>
                  Base UI’s own parts (<Code>InputGroup</Code>, <Code>Input</Code>,{' '}
                  <Code>List</Code>, <Code>Clear</Code>, <Code>Status</Code>…), unstyled, for a
                  shape the wrapper can’t express.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Autocomplete/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Reach for it when what somebody types is the answer and the suggestions only save keystrokes. A search box, a city, a tag they may be inventing.',
            },
            {
              kind: 'do',
              text: 'Always render the empty state. A filter that empties the list without saying so looks broken, and what they typed is still a good answer.',
            },
            {
              kind: 'do',
              text: 'Give it a name: a Field label, or an aria-label when it stands alone in a toolbar.',
            },
            {
              kind: 'dont',
              text: 'Do not use it when the value has to come from the list. That is Combobox, and it is the only difference between the two.',
            },
            {
              kind: 'dont',
              text: 'Do not auto-highlight the first suggestion. It nudges towards an on-list answer, which is the one thing this control is not for.',
            },
            {
              kind: 'dont',
              text: 'Do not open the menu when somebody clicks an empty field. Suggestions are for working from, not an ambush.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/**
 * The tokens Autocomplete paints with (Input's box from `Input/styles.ts`,
 * the popup and rows from `Combobox/styles.ts`), each pair as it sits.
 */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Value',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'The typed text on Input/Background.',
  },
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'Content/Subtle on Input/Background.',
  },
  {
    part: 'Icon',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'The magnifier on Input/Background.',
    minimum: 3,
  },
  {
    part: 'Field border',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'Input/Border, the field’s outline, on the canvas.',
    minimum: 3,
  },
  {
    part: 'Row',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'A suggestion’s label on the popup.',
  },
  {
    part: 'Highlighted row',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'A suggestion’s label on the highlight.',
  },
  {
    part: 'Secondary text',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'A description, a group heading and the empty message, on the popup.',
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
    against: 'The outer ring, drawn round the field, on the canvas.',
    minimum: 3,
  },
]

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            Base UI’s Autocomplete handles every key. Focus stays in the field while the arrows move
            a highlight through the suggestions, so you can keep typing.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Moves focus to the field. A disabled field is skipped.'],
              ['Typing', 'Opens the suggestions and filters them. Clearing the field closes them.'],
              ['Down and up arrows', 'Open the suggestions, then move the highlight through them.'],
              [
                'Enter',
                'Writes the highlighted suggestion’s label into the field and closes the list. With nothing highlighted, it closes the list and leaves the text as typed, so a form can submit.',
              ],
              ['Escape', 'Closes the list. With the list already closed, it clears the field.'],
              ['Home and End', 'Move the caret to the start or end of the text.'],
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
                  The input is a <Code>combobox</Code> with <Code>aria-expanded</Code>,{' '}
                  <Code>aria-controls</Code> and <Code>aria-autocomplete</Code> (list by default,
                  from <Code>mode</Code>).
                </>,
              ],
              [
                'Name',
                <>
                  The Field’s label, which is a real <Code>{'<label>'}</Code> here: clicking it
                  lands the caret. Standing alone, pass <Code>aria-label</Code>.
                </>,
              ],
              [
                'Suggestions',
                <>
                  <Code>role="listbox"</Code>, each suggestion an <Code>option</Code> with no
                  selected state, since nothing is chosen. A group is a <Code>group</Code> named by
                  its heading. The highlight is announced through <Code>aria-activedescendant</Code>
                  , since focus never leaves the input.
                </>,
              ],
              [
                'Popup',
                'Presentational, with no name of its own. While it is open, the rest of the page is hidden from assistive technology.',
              ],
              [
                'No results',
                'The empty message sits in a polite live region, so it is read out when nothing matches.',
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
            page is in. Text needs 4.5:1, and the border, icon and focus ring 3:1 (WCAG 2.2 AA,
            1.4.3 and 1.4.11). The ghost field has no border until it is focused, so the magnifier
            is what marks it; bare draws no field at all and is only for a line of text in a
            document. A disabled field is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Autocomplete`, built from the Button template: Overview, Properties, Accessibility. */
export function AutocompletePage() {
  return (
    <ComponentPage
      title="Autocomplete"
      source="src/components/Autocomplete"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <AutocompletePlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
