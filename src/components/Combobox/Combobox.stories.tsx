import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Globe, Lock, Users } from 'lucide-react'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { Combobox, type ComboboxItemData } from './Combobox'
import { countries } from './story-countries'
import { Field } from '../Field'
import { Text } from '../Text'

const sizes = ['small', 'default', 'large'] as const

/**
 * The three states that are not browser states. Hover and focus are real CSS,
 * so they belong to the mouse and the Tab key rather than to a column here.
 */
const states = [
  { name: 'Default', props: {} },
  { name: 'Invalid', props: { invalid: true } },
  { name: 'Disabled', props: { disabled: true } },
] as const

/** The default value in `Open`. It has to be the object in `items` itself: Base UI compares a selection by reference. */
const japan = countries.find((c) => c.value === 'jp')!

const people = [
  { value: 'ada', label: 'Ada Lovelace' },
  { value: 'alan', label: 'Alan Turing' },
  { value: 'grace', label: 'Grace Hopper' },
  { value: 'katherine', label: 'Katherine Johnson' },
  { value: 'radia', label: 'Radia Perlman' },
]

const visibility = [
  { value: 'only-me', label: 'Only me', description: 'Nobody else can open it' },
  { value: 'team', label: 'My team', description: 'Everyone in the workspace' },
  { value: 'anyone', label: 'Anyone with the link', description: 'Anyone who has the address' },
]

/**
 * **Combobox**: a long list, filtered by typing.
 *
 * Import it as the examples below do, `import { Combobox } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Combobox`) instead, because the index imports every
 * component. In another project, install it with `npx shadcn@latest add @yads/combobox` and import
 * it from `@/components/Combobox`.
 *
 * **Do**
 *
 * - Reach for it when the value must come from a list too long to scroll, and typing is how you
 *   find it.
 * - Pass the options as items. Rows written as children are never filtered, so the search would
 *   silently match nothing.
 * - Give every row an icon or none. The trigger shows the chosen row's icon, and a list where only
 *   some rows have one reads as misaligned.
 * - Use the multi-select shape when several values are chosen: the field becomes the input, and the
 *   chosen values sit in front of the caret as Tokens.
 *
 * **Don't**
 *
 * - Do not use it when an answer off the list is still allowed. That is Autocomplete, and it is the
 *   only difference between them.
 * - Do not leave the empty state out. A filter that empties the list without saying so looks
 *   broken.
 * - Do not color the tokens in the field. A token is a value somebody chose, in the card color;
 *   something colored that you read is a Badge.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/Combobox/CLAUDE.md`.
 *
 * @summary a long list, filtered by typing
 */
const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  argTypes: {
    placeholder: { control: 'text' },
    searchPlaceholder: { control: 'text' },
    size: { control: 'select', options: sizes },
    indicator: { control: 'inline-radio', options: ['check', 'radio'] },
    multiple: { control: 'boolean' },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    items: { control: false },
    children: { control: false },
  },
  args: {
    items: countries,
    placeholder: 'Select country',
    searchPlaceholder: 'e.g. Japan',
    size: 'default',
    indicator: 'check',
    multiple: false,
    invalid: false,
    disabled: false,
  },
  decorators: [
    // A combobox needs room below it: the popup hangs under the field rather
    // than over it, and Base UI flips it above when there is no space — which
    // would hide the arrangement these stories exist to show.
    (Story) => (
      <div className="flex min-h-120 flex-col items-center p-16">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

/**
 * One combobox with controls — use the Theme switch in the toolbar for dark
 * mode, and the `multiple` control to swap between the two shapes.
 *
 * Single select is a **trigger with the search inside the popup**: click it, and
 * the field you type in is the one in the panel's header. Turn `multiple` on and
 * the anatomy changes completely — the chevron goes, the panel loses its search
 * row, and the field itself becomes the input with the chosen values sitting in
 * front of the caret as Tokens.
 *
 * **`nativeLabel={false}` is only right for the single-select shape**, whose
 * control is a `<button>`. The tokenizer's control is a real `<input>`, so its
 * Field keeps the default and clicking the label lands the caret.
 */
export const Playground: Story = {
  render: (args) => (
    <Field
      label="Country"
      description="Only where we ship"
      nativeLabel={args.multiple !== true}
      className="w-80"
    >
      <Combobox {...args} />
    </Field>
  ),
}

/**
 * Every size against every state that is not a browser state, in both shapes.
 *
 * The field is **24 / 32 / 40** tall in either one — Button's scale, Input's and
 * Select's. The tokenizer holds that height with a token in it, which is the
 * whole reason Token has a 20px size: measured, the token is 20 / 24 / 24 inside
 * an inner box of 22 / 30 / 38. It may only grow when the tokens wrap, which is
 * `MultiSelectWrapping`.
 */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid w-fit grid-cols-[auto_repeat(3,16rem)] items-start gap-x-6 gap-y-4">
      <span aria-hidden />
      {states.map((state) => (
        <Text key={state.name} render={<span />} size="sm" color="subtle">
          {state.name}
        </Text>
      ))}

      {sizes.map((size) => (
        <div key={`single-${size}`} className="contents">
          <Text render={<span />} size="sm" color="subtle" className="pt-9 capitalize">{size}</Text>
          {states.map((state) => (
            <Field key={state.name} label="Single select" nativeLabel={false}>
              <Combobox {...args} size={size} {...state.props} />
            </Field>
          ))}
        </div>
      ))}

      {sizes.map((size) => (
        <div key={`multi-${size}`} className="contents">
          <Text render={<span />} size="sm" color="subtle" className="pt-9 capitalize">{size}</Text>
          {states.map((state) => (
            <Field key={state.name} label="Multi select">
              <Combobox
                {...args}
                multiple
                items={people}
                placeholder="Add people…"
                defaultValue={[people[0]]}
                size={size}
                {...state.props}
              />
            </Field>
          ))}
        </div>
      ))}
    </div>
  ),
}

/**
 * Held open, with a value already chosen.
 *
 * **This story exists for the accessibility suite.** A closed combobox renders
 * no popup at all — measured before the first open and again after closing, no
 * `dialog`, no `listbox`, no rows — so a run against the default state passes
 * by having nothing to check. It is the same trap as Select's by a different
 * route: Select keeps its popup after the first open, inside a `hidden`
 * subtree axe walks straight past, while this one unmounts it.
 *
 * It is also the only place the search field is visible: Figma draws it as the
 * Combobox Menu's 48px header, an Input Group with a magnifier in its start slot
 * and **no box of its own** — the header's variables bind no border and no fill.
 *
 * The list is every country in ISO 3166-1, so this is also where the scrollbar
 * shows, and where the list opens scrolled to the chosen row, centered.
 */
export const Open: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Country" nativeLabel={false} className="w-80">
      <Combobox open items={countries} defaultValue={japan} placeholder="Select country" />
    </Field>
  ),  // Japan is about 110 rows down, so the list has to open scrolled to it, with
  // the row centered. Base UI alone left it at the top, because a combobox open
  // from its first render never runs the open transition. The popup is
  // portalled, so query the document, not the canvas.
  play: async () => {
    await waitFor(() => {
      const list = document.querySelector<HTMLElement>('[role="listbox"]')!
      const row = list.querySelector<HTMLElement>('[aria-selected="true"]')!
      const above = row.offsetTop - list.scrollTop
      const below = list.clientHeight - above - row.offsetHeight
      expect(row).toHaveTextContent('Japan')
      expect(Math.abs(above - below)).toBeLessThanOrEqual(1)
    })
  },
}

/**
 * Typing narrows the list — the thing that makes this a Combobox rather than a
 * Select.
 *
 * The filter is Base UI's, and it reads each item's `label`. It only ever sees
 * what was passed as `items`: rows written as JSX children are invisible to it,
 * which is why this component takes an array where `Select` takes children.
 *
 * Against the full country list "an" still leaves about eighty rows, so the
 * narrowed list scrolls too.
 */
export const Filtering: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Country" description="Type “an” to narrow it" nativeLabel={false} className="w-80">
      <Combobox open items={countries} defaultInputValue="an" placeholder="Select country" />
    </Field>
  ),
}

/**
 * When the filter matches nothing.
 *
 * **Figma draws no empty state**, and one is not optional: a list that silently
 * empties itself looks broken. Built from the same tokens as the rows and
 * recorded as a gap in the file, the way Select's scroll arrows and Divider's
 * `emphasis` were. Base UI puts it in a polite live region, so it is announced
 * as well as drawn.
 */
export const NoResults: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Country" nativeLabel={false} className="w-80">
      <Combobox
        open
        items={countries}
        defaultInputValue="Sealand"
        placeholder="Select country"
        emptyMessage="No countries match that."
      />
    </Field>
  ),
}

/**
 * Sections, with the rule between them.
 *
 * The divider is a sibling of the group rather than a child, so `first:hidden`
 * keeps it from doubling up with the line under the search field. Astryx's
 * guidance is to reach for sections once a list passes about eight options —
 * which for a combobox is also about where filtering starts earning its keep.
 */
export const Groups: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Destination" nativeLabel={false} className="w-80">
      <Combobox
        open
        placeholder="Select destination"
        items={[
          { value: 'Europe', items: countries.filter((c) => ['de', 'pt', 'se'].includes(c.value)) },
          { value: 'Americas', items: countries.filter((c) => ['ar', 'br', 'ca', 'mx'].includes(c.value)) },
          { value: 'Rest of world', items: countries.filter((c) => ['au', 'jp', 'ke', 'nz', 'za'].includes(c.value)) },
        ]}
      />
    </Field>
  ),
}

/**
 * Figma's third Combobox Menu Item `Type`. A single select, with a radio in
 * front of every row instead of a check behind the chosen one.
 *
 * It is a prop rather than a derivation because nothing in the values says which
 * one you want — unlike the multi-select square, which follows from `multiple`
 * and could not sensibly be argued with.
 */
export const RadioRows: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Visibility" nativeLabel={false} className="w-80">
      <Combobox
        open
        indicator="radio"
        items={visibility}
        defaultValue={visibility[1]}
        placeholder="Choose visibility"
      />
    </Field>
  ),
}

/**
 * Figma's `Sub Label` on the item. A row with a description grows from 32px to
 * 52px, as it does in Select and Menu.
 */
export const WithDescriptions: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Visibility" nativeLabel={false} className="w-96">
      <Combobox open items={visibility} defaultValue={visibility[1]} placeholder="Choose visibility">
        {(item) => (
          <Combobox.Item
            key={item.value}
            value={item}
            description={item.description}
            startIcon={item.value === 'only-me' ? Lock : item.value === 'team' ? Users : Globe}
          >
            {item.label}
          </Combobox.Item>
        )}
      </Combobox>
    </Field>
  ),
}

/**
 * The tokenizer — Figma's `Select Type=Multi Select`, and what Astryx calls a
 * Tokenizer.
 *
 * There is no trigger and no chevron here: the field **is** the input, and the
 * chosen values sit in front of the caret as `Token`s, each with the remove
 * button `Token` was built to hand over to Base UI. Type to filter, Enter to
 * add, Backspace on an empty caret to take the last one back, and the arrow keys
 * to walk the tokens themselves.
 *
 * The field does not get taller when you add one. That is what Token's 20 / 24
 * scale buys, measured against a field's inner 22 / 30 / 38.
 */
export const MultiSelect: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Reviewers" description="At least two, please" className="w-96">
      <Combobox
        multiple
        open
        items={people}
        defaultValue={[people[0], people[2]]}
        placeholder="Add reviewers…"
      />
    </Field>
  ),
}

/**
 * Enough tokens to wrap.
 *
 * This is the one case where the field is allowed to grow — Input's box is
 * `flex-wrap` with a `min-h`, so a second line of tokens makes it taller and a
 * single line never does.
 */
export const MultiSelectWrapping: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Reviewers" className="w-80">
      <Combobox multiple items={people} defaultValue={people} placeholder="Add reviewers…" />
    </Field>
  ),
}

/**
 * Without a Field around it. A control still needs a name, so it takes an
 * `aria-label` — the toolbar-filter shape, and the same rule Input and Select
 * follow. The name lands on the trigger, or on the caret when `multiple`.
 */
export const Standalone: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="w-64">
      <Combobox
        aria-label="Filter by country"
        items={countries}
        placeholder="All countries"
        searchPlaceholder="Find a country…"
      />
    </div>
  ),
}

/**
 * Both shapes in one form, at the default size — the ordinary case rather than a
 * styled one.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-96 flex-col gap-6 rounded-lg border border-surface-border bg-surface-background-primary p-6">
      <Field label="Country" description="Where the invoice is sent" nativeLabel={false}>
        <Combobox items={countries} placeholder="Select country" searchPlaceholder="e.g. Japan" />
      </Field>
      <Field label="Reviewers" error="At least one reviewer is required">
        <Combobox multiple items={people} placeholder="Add reviewers…" />
      </Field>
    </div>
  ),
}

const visibilityWithIcons = [
  { value: 'only-me', label: 'Only me', startIcon: Lock },
  { value: 'team', label: 'My team', startIcon: Users },
  { value: 'anyone', label: 'Anyone with the link', startIcon: Globe },
]

/**
 * `startIcon` in the data. Rows built from `items` draw it without a function
 * child, and in the single-select shape the chosen row's icon follows it into
 * the trigger — 16px, then the label 8px after, Figma's `_Select Value`.
 *
 * It also takes an element, for a swatch or a flag; Select's `Swatches` story
 * shows that form. The tokenizer is unchanged: its chips are `Token`s.
 */
export const WithIcons: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Field label="Visibility" nativeLabel={false} className="w-80">
      <Combobox items={visibilityWithIcons} defaultValue={visibilityWithIcons[1]} placeholder="Choose visibility" />
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('combobox')
    expect(trigger).toHaveTextContent('My team')
    expect(trigger.querySelector('svg')!.classList.toString()).toContain('lucide-users')

    await userEvent.click(trigger)
    const option = await waitFor(() => within(document.body).getByRole('option', { name: 'Anyone with the link' }))
    expect(option.querySelector('svg')!.classList.toString()).toContain('lucide-globe')
    await userEvent.click(option)

    await waitFor(() => expect(trigger).toHaveTextContent('Anyone with the link'))
    // Let the popup finish closing before the story's axe run: mid-exit, its
    // focus guards are still in the page, and a loaded CI runner caught it there.
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull())
    const icon = trigger.querySelector('svg')!
    expect(icon.classList.toString()).toContain('lucide-globe')
    expect(icon.getBoundingClientRect().width).toBe(16)
    expect(icon.nextElementSibling!.getBoundingClientRect().left - icon.getBoundingClientRect().right).toBe(8)
  },
}

const TAGS: ComboboxItemData[] = [
  { value: 'summer-menu', label: 'Summer Menu' },
  { value: 'smoothies', label: 'Smoothies' },
  { value: 'local-farms', label: 'Local farms' },
]

const renderCreate: Story['render'] = function CreateStory() {
  // The list is the caller's, and it grows: `onCreate` makes the item and puts
  // the same object in `items`, which is what shows it as chosen next time.
  const [tags, setTags] = useState(TAGS)
  const [chosen, setChosen] = useState<ComboboxItemData[]>([TAGS[0]!])
  return (
    <Field label="Tags" className="w-96">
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

/**
 * **`onCreate`: a list that grows.** Type a tag that is not there and a
 * "Create “…”" row sits at the end of the list; pick it and the tag is made,
 * chosen, and in the list from then on. The value still comes from the list —
 * the list just got longer — which is what keeps this a Combobox rather than
 * an Autocomplete. Figma: Combobox Menu Item `Type=Create`.
 */
export const Create: Story = {
  parameters: { controls: { disable: true } },
  render: renderCreate,
}

/**
 * The same field, driven: a new tag by pointer, another by keyboard, and no
 * create row for text that already names a tag, in any case.
 */
export const CreateKeyboard: Story = {
  parameters: { controls: { disable: true } },
  render: renderCreate,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const page = within(document.body)
    const caret = canvas.getByRole('combobox', { name: 'Tags' })
    const chips = () => canvas.getAllByRole('button', { name: /^Remove / }).map((b) => b.getAttribute('aria-label'))

    await step('text no tag has offers a create row, and nothing else', async () => {
      await userEvent.click(caret)
      await userEvent.type(caret, 'Patio')
      const row = await waitFor(() => page.getByRole('option', { name: 'Create “Patio”' }))
      await expect(row.querySelector('svg.lucide-plus')).not.toBeNull()
      await expect(page.getAllByRole('option')).toHaveLength(1)
      await expect(page.queryByText('No results found.')).toBeNull()
    })

    await step('picking it makes the tag, chooses it, and grows the list', async () => {
      await userEvent.click(page.getByRole('option', { name: 'Create “Patio”' }))
      await waitFor(() => expect(chips()).toEqual(['Remove Summer Menu', 'Remove Patio']))
      await userEvent.click(caret)
      const patio = await waitFor(() => page.getByRole('option', { name: 'Patio' }))
      await expect(patio).toHaveAttribute('aria-selected', 'true')
      await userEvent.keyboard('{Escape}')
    })

    await step('text that names a tag, in any case, offers no create row', async () => {
      await userEvent.type(caret, 'smoothies')
      await waitFor(() => expect(page.getByRole('option', { name: 'Smoothies' })).toBeInTheDocument())
      await expect(page.queryByRole('option', { name: /^Create/ })).toBeNull()
      await userEvent.clear(caret)
    })

    await step('the keyboard creates too', async () => {
      await userEvent.type(caret, 'Grill')
      await waitFor(() => page.getByRole('option', { name: 'Create “Grill”' }))
      await userEvent.keyboard('{ArrowDown}{Enter}')
      await waitFor(() => expect(chips()).toEqual(['Remove Summer Menu', 'Remove Patio', 'Remove Grill']))
    })

    await step('the open list carries the field’s name', async () => {
      // Whether the list is still open after Enter is a race, so open it. The
      // tokenizer's popup is `presentation`, so the listbox names itself.
      await userEvent.click(caret)
      await waitFor(() => expect(page.getByRole('listbox')).toHaveAccessibleName('Tags'))
      // Closed, and done closing, before the story's axe run.
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(page.queryByRole('listbox')).toBeNull())
    })
  },
}

