import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { AtSign, Bold, Copy, Italic, Link as LinkIcon, Paperclip, Search } from 'lucide-react'

import { Button } from '../Button'
import { Field } from '../Field'
import { InputGroup } from './InputGroup'
import { Heading, Text } from '../Text'

const sizes = ['small', 'default', 'large'] as const

/**
 * **InputGroup**: a line of free text with attachments.
 *
 * Import it as the examples below do, `import { InputGroup } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Input`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/input` and import it from
 * `@/components/Input`.
 *
 * **Do**
 *
 * - Use it when something has to travel with the field: a leading icon, a unit, a button that acts
 *   on what was typed.
 * - Put a single glyph inline and a row of actions on its own line. The two are separate decisions
 *   per addon, not one switch.
 * - Disable a button inside an addon yourself. The group's fade stops pointers on the box but does
 *   not reach arbitrary children.
 *
 * **Don't**
 *
 * - Do not fill both ends with controls. A field with something attached at every edge stops
 *   reading as a field.
 * - Do not put the label in an addon. Field owns the label, and these two are the control and
 *   nothing else.
 * - Do not let an icon be the only thing naming the field. An icon is an affordance, not an
 *   accessible name.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Input/CLAUDE.md`.
 *
 * @summary a line of free text with attachments
 */
const meta = {
  title: 'Components/InputGroup',
  component: InputGroup,
  argTypes: {
    size: { control: 'select', options: sizes },
    invalid: { control: 'boolean' },
    ring: { control: 'select', options: ['within', 'input'] },
    children: { control: false },
  },
  args: {
    size: 'default',
    invalid: false,
    ring: 'within',
    children: (
      <>
        <InputGroup.Addon align="inline-start" icon={Search} />
        <InputGroup.Input placeholder="Placeholder..." />
        <InputGroup.Addon align="inline-end" icon={AtSign} />
      </>
    ),
  },
} satisfies Meta<typeof InputGroup>

export default meta
type Story = StoryObj<typeof meta>

/**
 * One group with controls — use the Theme switch in the toolbar for dark mode.
 * The label comes from the `Field` around it, as it does for `Input`.
 */
export const Playground: Story = {
  render: (args) => (
    <Field label="Label" description="Sub label" className="w-80">
      <InputGroup {...args} />
    </Field>
  ),
}

/**
 * Addons on the same line as the text, which is Figma's `Display=Inline`.
 *
 * Pass a single glyph as `icon` rather than as children: the addon renders it
 * through `<Icon>` at the group's own size, so it lands at Figma's 14px in a
 * small field and 16px above it without the call site having to know that.
 * Anything that is not one icon — a Button, a chip, a Select — goes in as
 * children instead.
 */
export const InlineAddons: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-6">
      {sizes.map((size) => (
        <Field key={size} label={size} description="Leading and trailing">
          <InputGroup {...args} size={size}>
            <InputGroup.Addon align="inline-start" icon={Search} />
            <InputGroup.Input placeholder="Search..." />
            <InputGroup.Addon align="inline-end" icon={AtSign} />
          </InputGroup>
        </Field>
      ))}

      <Field label="With a button" description="Ghost, so it sits inside the border">
        <InputGroup {...args} ring="input">
          <InputGroup.Addon align="inline-start" icon={LinkIcon} />
          <InputGroup.Input defaultValue="https://yads.example.com/invite/8bRBn0" readOnly />
          <InputGroup.Addon align="inline-end">
            <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy link" />
          </InputGroup.Addon>
        </InputGroup>
      </Field>
    </div>
  ),
}

/**
 * Addons on rows of their own, which is Figma's `Display=Block`. The box grows
 * rather than being switched to a column: a block addon is `w-full`, so it takes
 * a line to itself and pushes everything else onto the next one.
 *
 * The stacked heights are exactly three inline ones — 72 / 96 / 120 against
 * 24 / 32 / 40 — and that falls out of the parts rather than being set.
 */
export const BlockAddons: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-96 flex-col gap-6">
      {sizes.map((size) => (
        <Field key={size} label={size} description="Above and below">
          <InputGroup {...args} size={size}>
            <InputGroup.Addon align="block-start" icon={Search} />
            <InputGroup.Input placeholder="Placeholder..." />
            <InputGroup.Addon align="block-end" icon={AtSign} />
          </InputGroup>
        </Field>
      ))}
    </div>
  ),
}

/**
 * The case per-addon `align` exists for, and the one thing here Figma cannot
 * express: its `Display` property switches both slots together, so an icon
 * beside the text *and* a row of actions underneath is not a variant it can
 * draw.
 *
 * Note that `align` is authoritative, not DOM order — each placement carries its
 * own `order`, so the addons could be written in any sequence and still land
 * where they say they do.
 */
export const MixedAlignment: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Field label="Add a comment" description="Markdown is supported" className="w-96">
      <InputGroup {...args} ring="input">
        <InputGroup.Addon align="inline-start" icon={AtSign} />
        <InputGroup.Input placeholder="Write something..." />
        <InputGroup.Addon align="block-end">
          <Button appearance="ghost" size="small" startIcon={Bold} aria-label="Bold" />
          <Button appearance="ghost" size="small" startIcon={Italic} aria-label="Italic" />
          <Button appearance="ghost" size="small" startIcon={Paperclip} aria-label="Attach a file" />
        </InputGroup.Addon>
      </InputGroup>
    </Field>
  ),
}

/**
 * Text addons — a protocol, a currency, a handle prefix. `InputGroup.Text` is
 * Content/Subtle rather than Content/Primary, so it reads as part of the field's
 * chrome and not as something the person typed.
 */
export const TextAddons: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-6">
      <Field label="Website" description="Include the protocol">
        <InputGroup {...args}>
          <InputGroup.Addon align="inline-start">
            <InputGroup.Text>https://</InputGroup.Text>
          </InputGroup.Addon>
          <InputGroup.Input placeholder="example.com" />
        </InputGroup>
      </Field>

      <Field label="Budget" description="Per month">
        <InputGroup {...args}>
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
  ),
}

/**
 * Invalid, disabled and a message all come from the `Field` around the group,
 * which is where they come from for a plain `Input` too. Hover and focus are
 * still the browser's: focus the text and the ring goes round the whole group,
 * addons included, because that is the thing you are typing into.
 *
 * **A Button in an addon is not disabled by the Field.** Nothing reaches into
 * arbitrary children, so the box fades and stops taking pointers but the button
 * keeps its place in the tab order unless you disable it too — as the last one
 * here does.
 */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-6">
      <Field label="Invalid" description="Sub label" invalid>
        <InputGroup {...args}>
          <InputGroup.Addon align="inline-start" icon={Search} />
          <InputGroup.Input placeholder="Placeholder..." />
        </InputGroup>
      </Field>

      <Field
        label="With a message"
        description="Sub label"
        error="That handle is already taken"
      >
        <InputGroup {...args}>
          <InputGroup.Addon align="inline-start">
            <InputGroup.Text>@</InputGroup.Text>
          </InputGroup.Addon>
          <InputGroup.Input defaultValue="nathan" />
        </InputGroup>
      </Field>

      <Field label="Disabled" description="Sub label" disabled>
        <InputGroup {...args} ring="input">
          <InputGroup.Addon align="inline-start" icon={Search} />
          <InputGroup.Input placeholder="Placeholder..." />
          <InputGroup.Addon align="inline-end">
            <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy" disabled />
          </InputGroup.Addon>
        </InputGroup>
      </Field>
    </div>
  ),
  // The Field.Root path: Base UI disables the <input> it wraps, so the box's
  // `has-[input:disabled]` still matches and the fade is a clean 0.4.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const field = canvas.getByRole('textbox', { name: 'Disabled' })
    await expect(field).toBeDisabled()
    const groupBox = field.parentElement!
    await expect(getComputedStyle(groupBox).opacity).toBe('0.4')
    await expect(getComputedStyle(groupBox).pointerEvents).toBe('none')
  },
}

/**
 * **A disabled button in an addon leaves the box alone.** A reply box's Send
 * waits for text, as Figma draws it, so it is disabled while the field is
 * empty — and the field around it has to stay live, or nobody could type the
 * text that enables it. The fade keys off the group's own `<input>`, never off
 * any `:disabled` descendant.
 */
export const DisabledButtonInAddon: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [text, setText] = useState('')
    return (
      <Field label="Reply" className="w-96">
        <InputGroup {...args} ring="input">
          <InputGroup.Input
            placeholder="Write a reply..."
            value={text}
            onChange={(event) => setText(event.currentTarget.value)}
          />
          <InputGroup.Addon align="inline-end">
            <Button appearance="primary" size="small" disabled={!text.trim()}>
              Send
            </Button>
          </InputGroup.Addon>
        </InputGroup>
      </Field>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const field = canvas.getByRole('textbox', { name: 'Reply' })
    const send = canvas.getByRole('button', { name: 'Send' })
    const groupBox = field.parentElement!

    await expect(send).toBeDisabled()
    await expect(getComputedStyle(groupBox).opacity).toBe('1')
    await expect(getComputedStyle(groupBox).pointerEvents).toBe('auto')

    await userEvent.type(field, 'Thanks!')
    await expect(send).toBeEnabled()
  },
}

/**
 * **A group full of buttons draws one ring.** `ring="input"` scopes the box's
 * ring to the caret, so tabbing on to a button moves the ring with focus rather
 * than lighting the box and the button together. The default, `within`, is
 * right only while the `<input>` is the one thing inside that takes focus.
 *
 * Real keyboard input, because `element.focus()` never matches
 * `:focus-visible` and would report the ring missing when it is fine.
 */
export const OneRing: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Field label="Comment" className="w-96">
      <InputGroup {...args} ring="input">
        <InputGroup.Input placeholder="Write something..." />
        <InputGroup.Addon align="block-end">
          <Button appearance="ghost" size="small" startIcon={Bold} aria-label="Bold" />
          <Button appearance="ghost" size="small" startIcon={Italic} aria-label="Italic" />
          <Button appearance="ghost" size="small" startIcon={Paperclip} aria-label="Attach a file" />
        </InputGroup.Addon>
      </InputGroup>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const field = canvas.getByRole('textbox', { name: 'Comment' })
    const bold = canvas.getByRole('button', { name: 'Bold' })
    const groupBox = field.parentElement!

    // The ring is two box-shadows, the outer one spread to 4px (2 of gap, 2 of
    // stroke) — ChatComposer's assertion.
    const ring = '0px 0px 0px 4px'
    await expect(getComputedStyle(groupBox).boxShadow).not.toContain(ring)

    await userEvent.tab()
    await expect(field).toHaveFocus()
    await expect(getComputedStyle(groupBox).boxShadow).toContain(ring)

    await userEvent.tab()
    await expect(bold).toHaveFocus()
    await expect(getComputedStyle(groupBox).boxShadow).not.toContain(ring)
    await expect(getComputedStyle(bold).boxShadow).toContain(ring)
  },
}

/**
 * **The ghost appearance, and the case it exists for.** A global search entry
 * that should sit quieter than a form field: no fill and no stroke at rest, the
 * translucent wash from Button's ghost on hover, and the whole chrome back on
 * focus — so from the moment you are typing it looks like any other field.
 *
 * The magnifier is what makes this safe. A borderless box has no 3:1 boundary
 * identifying it as a control, so the icon and the placeholder carry that job
 * instead; Astryx's rule for hiding a search label is the same one. Reach for
 * `ghost` where there is an icon, a `Field` label or a placeholder doing that
 * work, and not otherwise.
 *
 * Shown on a card so the "no fill" reads honestly — against the story canvas a
 * transparent field and a white one look the same.
 */
export const GhostSearch: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-[32rem] flex-col gap-4 rounded-lg bg-surface-background-primary p-4 inset-ring inset-ring-surface-border">
      <div className="flex items-center gap-3">
        <InputGroup appearance="ghost" className="flex-1">
          <InputGroup.Addon align="inline-start" icon={Search} />
          <InputGroup.Input aria-label="Search" placeholder="Search everything..." />
        </InputGroup>
        <Button appearance="secondary">New</Button>
      </div>

      <Text size="sm" color="subtle">
        Hover the field for the wash, then click into it for the full chrome.
      </Text>
    </div>
  ),
}

/**
 * Ghost against default, at all three sizes, so the difference at rest is
 * visible side by side. The invalid row is the one to look at: a ghost field
 * keeps its red border **at rest**, because validity is the one state that must
 * never be the thing you have to hover to discover.
 */
export const GhostVsDefault: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid w-fit grid-cols-[auto_18rem_18rem] items-center gap-x-6 gap-y-4 rounded-lg bg-surface-background-primary p-6 inset-ring inset-ring-surface-border">
      <span aria-hidden />
      <Text render={<span />} size="sm" color="subtle">Default</Text>
      <Text render={<span />} size="sm" color="subtle">Ghost</Text>

      {sizes.map((size) => (
        <div key={size} className="contents">
          <Text render={<span />} size="sm" color="subtle" className="capitalize">{size}</Text>
          {(['default', 'ghost'] as const).map((appearance) => (
            <InputGroup key={appearance} appearance={appearance} size={size}>
              <InputGroup.Addon align="inline-start" icon={Search} />
              <InputGroup.Input aria-label={`Search ${size} ${appearance}`} placeholder="Search..." />
            </InputGroup>
          ))}
        </div>
      ))}

      <Text render={<span />} size="sm" color="subtle">Invalid</Text>
      {(['default', 'ghost'] as const).map((appearance) => (
        <InputGroup key={appearance} appearance={appearance} invalid>
          <InputGroup.Addon align="inline-start" icon={Search} />
          <InputGroup.Input aria-label={`Invalid ${appearance}`} placeholder="Search..." />
        </InputGroup>
      ))}
    </div>
  ),
}

/**
 * A share panel, where the addons are doing real work rather than decorating —
 * the leading glyph says what the field is for, and the trailing button acts on
 * what you typed.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-[28rem] flex-col gap-5 rounded-lg bg-surface-background-primary p-6 inset-ring inset-ring-surface-border">
      <Heading level={2} size="lg">Share this file</Heading>

      <Field label="Invite by email" description="They'll get a link straight away">
        <InputGroup ring="input">
          <InputGroup.Addon align="inline-start" icon={AtSign} />
          <InputGroup.Input type="email" placeholder="ada@example.com" />
          <InputGroup.Addon align="inline-end">
            <Button appearance="secondary" size="small">
              Invite
            </Button>
          </InputGroup.Addon>
        </InputGroup>
      </Field>

      <Field label="Or copy the link">
        <InputGroup>
          <InputGroup.Addon align="inline-start" icon={LinkIcon} />
          <InputGroup.Input defaultValue="https://yads.example.com/f/8bRBn0" readOnly />
        </InputGroup>
      </Field>
    </div>
  ),
}
