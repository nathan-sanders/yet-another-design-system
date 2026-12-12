import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { Field } from '../Field'
import { Radio } from './Radio'
import { Heading } from '../Text'

/**
 * **Radio**: exactly one of a visible list.
 *
 * Import it as the examples below do, `import { Radio } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Radio`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/radio` and import it from
 * `@/components/Radio`.
 *
 * **Do**
 *
 * - Use it when exactly one answer is allowed and the options need room to be explained.
 * - Keep it to between two and seven options.
 * - Put the question, the description and the message on a Field above the group. Each option keeps
 *   its own label.
 * - Use Radio Cards when each option is something to look at, like a chart type or a report
 *   template. Keep sentences in a radio list.
 * - Give every card a short title. It is what a screen reader announces as the option; the rest of
 *   the card describes it.
 *
 * **Don't**
 *
 * - Do not run more than four options horizontally. They wrap awkwardly past that.
 * - Do not use a radio list where the options are short and sit beside a button. That is a
 *   Segmented Control.
 * - Do not offer a radio group somebody may want to answer with nothing. A radio cannot be unpicked
 *   once it is picked.
 * - Do not mix card sizes in one group. Keep the grid even, one card size per row.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Radio/CLAUDE.md`.
 *
 * @summary exactly one of a visible list
 */
const meta = {
  title: 'Components/Radio',
  component: Radio,
  argTypes: {
    label: { control: 'text' },
    description: { control: 'text' },
    inContainer: { control: 'boolean' },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    // `value` is required on a Radio — it is what the group selects by — so it
    // has to be here for the stories to typecheck. Every story overrides it.
    value: 'date',
    label: 'Label',
    inContainer: false,
    invalid: false,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="max-w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Radio>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Uncontrolled, with controls — use the Theme switch in the toolbar for dark
 * mode. Click a label as well as a dial: each row is a real `<label>`, so the
 * text is part of the hit target.
 *
 * Tab in and then use the arrow keys. **Selection follows focus** — arrowing
 * onto an option selects it, which is what a radiogroup is supposed to do, and
 * the deliberate opposite of Tabs. The whole group is one tab stop.
 */
export const Playground: Story = {
  render: (args) => (
    <Radio.Group aria-label="Sort by" defaultValue="date">
      <Radio {...args} value="date" label="Date" />
      <Radio {...args} value="name" label="Name" />
      <Radio {...args} value="type" label="Type" />
    </Radio.Group>
  ),
}

/**
 * Figma's `Selected State`. The selected dial is a solid disc — Figma fills the
 * background and the stroke with Input/Selected — carrying an 8px glyph in
 * Input/Selected Foreground. Those numbers came off the exported SVG, because
 * Figma draws this state as a flattened vector with no variables bound to it.
 */
export const SelectedStates: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Radio.Group aria-label="Selected states" defaultValue="selected">
      <Radio {...args} value="default" label="Default" />
      <Radio {...args} value="selected" label="Selected" />
    </Radio.Group>
  ),
}

/**
 * Figma's `State` axis, minus the two the browser owns. Hover the rows and tab
 * through them for those.
 *
 * A disabled option keeps its place in the group but cannot be selected.
 * `invalid` swaps the dial's border for Feedback/Danger/Highlight and sets
 * `aria-invalid`; it stays a prop rather than a CSS state until the library has
 * a Field component for Base UI to publish validity through.
 */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Radio.Group aria-label="Default states" defaultValue="a">
        <Radio {...args} value="a" label="Default, selected" />
        <Radio {...args} value="b" label="Default" />
      </Radio.Group>
      <Radio.Group aria-label="Invalid states">
        <Radio {...args} value="a" label="Invalid" invalid />
      </Radio.Group>
      <Radio.Group aria-label="Disabled states" defaultValue="b">
        <Radio {...args} value="a" label="Disabled" disabled />
        <Radio {...args} value="b" label="Disabled and selected" disabled />
      </Radio.Group>
    </div>
  ),
}

/**
 * The Figma `Sub Label` slot — the reason to reach for a radio list rather than
 * a SegmentedControl. Both are one-of-many built on the same Base UI primitive;
 * this is the one with room to explain the options.
 */
export const WithDescription: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Radio.Group aria-label="Plan" defaultValue="team">
      <Radio
        {...args}
        value="solo"
        label="Solo"
        description="One editor. Everything else included."
      />
      <Radio
        {...args}
        value="team"
        label="Team"
        description="Up to ten editors, shared libraries, and roles."
      />
      <Radio
        {...args}
        value="org"
        label="Organization"
        description="Unlimited editors, SSO, and an audit log."
      />
    </Radio.Group>
  ),
}

/**
 * A long description in a narrow column. The label column keeps its natural
 * width while it fits, so a short label still hugs as Figma draws it, and
 * shrinks only when it would not, so the sentence wraps instead of running
 * past the column.
 */
export const NarrowContainer: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Radio.Group data-testid="column" aria-label="Plan" defaultValue="short" className="w-60">
      <Radio {...args} value="short" label="Short" />
      <Radio
        {...args}
        value="team"
        label="Team"
        description="Up to ten editors, shared libraries, roles and an audit log."
      />
    </Radio.Group>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const column = canvas.getByTestId('column').getBoundingClientRect()

    const short = canvas.getByText('Short').parentElement!.getBoundingClientRect()
    await expect(short.right).toBeLessThan(column.right - 1)

    const long = canvas.getByText('Team').parentElement!.getBoundingClientRect()
    await expect(long.right).toBeLessThanOrEqual(column.right + 0.5)

    const description = canvas.getByText(/^Up to ten editors/)
    const lineHeight = parseFloat(getComputedStyle(description).lineHeight)
    await expect(description.getBoundingClientRect().height).toBeGreaterThanOrEqual(lineHeight * 2)
  },
}

/**
 * Figma's `In Container` — the card form, for when the choice is the page rather
 * than one field on it. The label goes semibold and Content/Emphasized, and the
 * whole card highlights on hover.
 *
 * **The card's line is an `inset-ring`, not a border**, for the reason
 * Checkbox's is: Figma draws the container 40px tall — 24 of line-height plus 8
 * above and below — and a border would add its 2px on top. **40 is the number
 * to check** when this changes.
 */
export const InContainer: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Radio.Group aria-label="Delivery" defaultValue="express">
      <Radio {...args} inContainer value="standard" label="Standard" />
      <Radio {...args} inContainer value="express" label="Express" />
      <Radio {...args} inContainer value="invalid" label="Invalid" invalid />
      <Radio {...args} inContainer value="disabled" label="Disabled" disabled />
    </Radio.Group>
  ),
}

/**
 * Container plus sub-labels, which is the shape most "pick a plan" screens want:
 * a stack of cards, each explaining itself, one of them selected.
 */
export const ContainerWithDescription: Story = {
  parameters: { controls: { disable: true } },
  render: function ContainerWithDescriptionStory(args) {
    const [plan, setPlan] = useState('team')

    return (
      <Radio.Group aria-label="Plan" value={plan} onValueChange={setPlan}>
        <Radio
          {...args}
          inContainer
          value="solo"
          label="Solo"
          description="One editor. Everything else included."
        />
        <Radio
          {...args}
          inContainer
          value="team"
          label="Team"
          description="Up to ten editors, shared libraries, and roles."
        />
        <Radio
          {...args}
          inContainer
          value="org"
          label="Organization"
          description="Unlimited editors, SSO, and an audit log."
        />
      </Radio.Group>
    )
  },
}

/**
 * `Radio.Group`'s two layouts — Figma's Radio Group set, whose only property is
 * `Layout`. Horizontal divides the width evenly between the options rather than
 * hugging their labels.
 *
 * **`orientation` changes nothing about the keyboard.** Base UI's composite
 * defaults to `orientation: 'both'`, so all four arrow keys move between options
 * whichever way the row runs — try Left/Right *and* Up/Down on the horizontal
 * one. Constraining it to a single axis would take away working keys for no
 * gain, so the prop is presentation only and is deliberately not passed down.
 */
export const GroupLayout: Story = {
  parameters: { controls: { disable: true } },
  render: function GroupLayoutStory() {
    const [vertical, setVertical] = useState('email')
    const [horizontal, setHorizontal] = useState('m')

    return (
      <div className="flex w-[400px] flex-col gap-8">
        <Radio.Group aria-label="Notify me by" value={vertical} onValueChange={setVertical}>
          <Radio value="email" label="Email" />
          <Radio value="sms" label="SMS" />
          <Radio value="push" label="Push notification" />
        </Radio.Group>

        <Radio.Group
          orientation="horizontal"
          aria-label="Size"
          value={horizontal}
          onValueChange={setHorizontal}
        >
          <Radio value="s" label="Small" />
          <Radio value="m" label="Medium" />
          <Radio value="l" label="Large" />
        </Radio.Group>
      </div>
    )
  },
}

/**
 * A group inside a `Field`, which is what Figma draws as `Type=Radio`. The Field
 * names the set, carries the sub-label and the validation message, and marks
 * every dial invalid — none of which the group does for itself. This is the
 * shape Astryx bakes into its `RadioList`; here it is two components.
 */
export const InField: Story = {
  parameters: { controls: { disable: true } },
  render: function InFieldStory() {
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
  },
}

/**
 * In context — a settings panel. Note that the group needs `aria-label`: Base UI
 * only fills `aria-labelledby` from a surrounding Field or Fieldset, and neither
 * exists yet, so without it the group announces as an unnamed radio group. The
 * visible heading here and the `aria-label` say the same thing on purpose.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-4 rounded-lg border border-surface-border bg-surface-background-primary p-6">
      <Heading level={2} size="lg">
        Who can comment
      </Heading>
      <Radio.Group aria-label="Who can comment" defaultValue="editors">
        <Radio {...args} value="anyone" label="Anyone with the link" />
        <Radio {...args} value="editors" label="Editors only" />
        <Radio
          {...args}
          value="nobody"
          label="No one"
          description="Existing comments stay visible."
        />
      </Radio.Group>
    </div>
  ),
}
