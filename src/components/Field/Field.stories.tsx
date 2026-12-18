import type { Meta, StoryObj } from '@storybook/react-vite'
import { AtSign, Search } from 'lucide-react'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { Checkbox } from '../Checkbox'
import { Input, InputGroup } from '../Input'
import { Radio } from '../Radio'
import { Switch } from '../Switch'
import { Field } from './Field'
import { Heading, Text } from '../Text'

/**
 * **Field**: label, sub-label, validation.
 *
 * Import it as the examples below do, `import { Field } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Field`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/field` and import it from
 * `@/components/Field`.
 *
 * **Do**
 *
 * - Wrap every form control in a Field, so the label, the sub-label and the message are wired to it
 *   without anybody writing an id.
 * - Let the Field carry validity. Marking it invalid reaches the control inside and colors its own
 *   border.
 * - Use the sub-label for what somebody needs before they answer, not for what they get told
 *   afterwards.
 * - Put `name` on the Field when it is inside a Form. Every control reads it from there, and a
 *   Checkbox Group is only reachable that way.
 *
 * **Don't**
 *
 * - Do not use the placeholder as the label. It goes the moment somebody types, and it is italic
 *   because it is not something they entered.
 * - Do not add a second label to a Checkbox, Radio or Switch. Their own label is what makes the
 *   text clickable; the Field names the set above them.
 * - Do not show a red message beside a neutral border. A message implies the field is invalid, and
 *   it should be marked as such.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Field/CLAUDE.md`.
 *
 * @summary label, sub-label, validation
 */
const meta = {
  title: 'Components/Field',
  component: Field,
  argTypes: {
    label: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    children: { control: false },
  },
  args: {
    label: 'Label',
    description: 'Sub label',
    invalid: false,
    disabled: false,
    children: <Input placeholder="Placeholder..." />,
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

/** One field with controls — use the Theme switch in the toolbar for dark mode. */
export const Playground: Story = {
  render: (args) => (
    <div className="w-80">
      <Field {...args} />
    </div>
  ),
}

/**
 * The label and its sub-label are one 44px block — 24px of label then 20px of
 * sub-label, hard against each other — sitting 8px above the control.
 *
 * **The sub-label is off unless you give it one**, as it is in Figma: the label
 * is the requirement and this is the extra. Both are real: Base UI points the
 * label's `htmlFor` at the control and folds the sub-label into its
 * `aria-describedby`, so a screen reader reads one as the name and the other as
 * detail.
 */
export const WithDescription: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-6">
      <Field {...args} label="Display name" description="Shown next to your comments" />
      <Field {...args} label="Display name" description={undefined} />
    </div>
  ),
}

/**
 * Figma's `Validation Message` — Content/Danger at text-sm, and italic, which is
 * this system's mark for text that is not something the person entered. The
 * placeholder inside the field is italic for the same reason.
 *
 * **Passing `error` is enough.** It puts the field in the invalid state on its
 * own, so `invalid` is only needed for the rarer case of coloring the control
 * without saying anything. Like the sub-label, the message lands in
 * `aria-describedby`, so it is read out rather than just seen.
 */
export const WithError: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-6">
      <Field
        {...args}
        label="Email"
        description="We'll only use it to sign you in"
        error="Email must include an @"
      >
        <Input defaultValue="nathan.example.com" />
      </Field>
      <Field {...args} label="Border only" description="`invalid` with no message" invalid />
    </div>
  ),
}

/**
 * **No `error` prop, and still a message.** The Field always renders Base UI's
 * `Field.Error`, which stays empty until something reports a fault — here the
 * browser's own `required` check, asked for on blur with `validationMode`. The
 * words are Chromium's; the italic danger recipe is ours. Inside a `Form` this
 * is what submitting does to every required field at once.
 *
 * Base UI holds a pristine field's "value missing" back until it has been
 * typed in, so the play types one character and deletes it before tabbing
 * away — a person who never touched the field is not told off for it.
 */
export const NativeMessage: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="w-80">
      <Field label="Display name" validationMode="onBlur">
        <Input required placeholder="Ada Lovelace" />
      </Field>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Display name' })
    await expect(input).not.toHaveAttribute('aria-invalid')

    await userEvent.click(input)
    await userEvent.keyboard('a{Backspace}')
    await userEvent.tab()

    await waitFor(() => expect(input).toHaveAttribute('aria-invalid', 'true'))
    await expect(input).toHaveAccessibleDescription(/fill out this field/i)
    const message = canvas.getByText(/fill out this field/i)
    await expect(getComputedStyle(message).fontStyle).toBe('italic')

    await userEvent.type(input, 'Ada')
    await userEvent.tab()
    await waitFor(() => expect(input).not.toHaveAttribute('aria-invalid'))
  },
}

/**
 * Disabled fades the whole field at 40%, message included. The `aria-disabled`
 * on the root is doing real work: at that opacity the sub-label measures around
 * 2:1, and axe only exempts disabled text by walking up from it looking for a
 * disabled control or `aria-disabled="true"`. The label gets that exemption free
 * — it is a `<label>` for a disabled input — but the sub-label and the message
 * are not labels, and the story suite would fail on `color-contrast` without it.
 */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-6">
      <Field {...args} label="Default" />
      <Field {...args} label="Invalid" invalid />
      <Field {...args} label="With a message" error="That name is already taken" />
      <Field {...args} label="Disabled" disabled />
      <Field {...args} label="Disabled with a message" error="Still readable at 40%" disabled />
    </div>
  ),
}

/**
 * Figma's `Type` property — Input, Input Group, Autocomplete, Select, Combobox,
 * Checkbox, Checkbox Group, Radio. In code it is **derived rather than declared**:
 * what you pass as children decides it, the way Avatar's content follows from
 * `src` / `name` / `count`. A Field cannot be wrong about what is inside it.
 *
 * The three shown here are the ones that exist so far. Note the last two: their
 * controls carry their own `<label>`, which is what makes their text a hit
 * target, so this label sits **above** them as the name for the set — a legend,
 * not a second name for one box.
 */
export const ControlTypes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-80 flex-col gap-8">
      <Field label="Input" description="A single line of free text">
        <Input placeholder="Placeholder..." />
      </Field>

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
  ),
}

/**
 * **One Field drives the validity of whatever is inside it.** Setting `invalid`
 * — or just passing `error` — puts `data-invalid` on the control through Base
 * UI's `fieldValidityMapping`, and each control's own styling hangs off that.
 * So the red border on a checkbox here is not a prop anyone passed to the
 * checkbox; it is the Field's state reaching it.
 *
 * Each control keeps its own `invalid` prop for standing alone, which is what
 * Figma draws as `State=Invalid`. The two compose — either lights the border —
 * but only the Field can carry the message that says what is wrong, so prefer
 * it whenever there is one.
 *
 * Switch is the odd one out: the code lets a Field drive it, but Figma's Field
 * does not list Switch among the controls it wraps, so that is a composition
 * the code allows rather than one the file asks for.
 */
export const DrivesValidity: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-80 flex-col gap-8">
      <Field label="Email" error="Email must include an @">
        <Input defaultValue="nathan.example.com" />
      </Field>

      <Field label="Terms" error="You'll need to accept these to continue">
        <Checkbox label="I accept the terms of service" />
      </Field>

      <Field label="Plan" error="Pick a plan to continue">
        <Radio.Group aria-label="Plan">
          <Radio value="monthly" label="Monthly" />
          <Radio value="yearly" label="Yearly" />
        </Radio.Group>
      </Field>

      <Field label="Notifications" error="Turn this on to receive your receipts">
        <Switch label="Email me receipts" />
      </Field>
    </div>
  ),
}

/**
 * A sign-up form, so the rhythm of label, sub-label and message is visible with
 * several fields stacked rather than one at a time.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <form
      className="flex w-96 flex-col gap-5 rounded-lg bg-surface-background-primary p-6 inset-ring inset-ring-surface-border"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="flex flex-col gap-1">
        <Heading level={2} size="lg">Create your account</Heading>
        <Text size="sm" color="subtle">Free for 14 days. No card needed.</Text>
      </div>

      <Field label="Full name">
        <Input placeholder="Ada Lovelace" autoComplete="name" />
      </Field>

      <Field label="Email" description="We'll only use it to sign you in">
        <Input type="email" placeholder="ada@example.com" autoComplete="email" />
      </Field>

      <Field label="Password" description="At least 12 characters" error="Password is too short">
        <Input type="password" defaultValue="hunter2" autoComplete="new-password" />
      </Field>
    </form>
  ),
}
