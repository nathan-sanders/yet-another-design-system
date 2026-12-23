import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'

import { Field } from '../Field'
import { OTPInput } from './OTPInput'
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

/**
 * **OTPInput**: a code somebody was just sent.
 *
 * Import it as the examples below do, `import { OTPInput } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../OTPInput`) instead, because the index imports every
 * component. In another project, install it with `npx shadcn@latest add @yads/otp-input` and import
 * it from `@/components/OTPInput`.
 *
 * **Do**
 *
 * - Use it for a short code that arrived out of band: two-factor sign-in, email verification, a
 *   device pairing code.
 * - Let people paste. A pasted code fills every box at once, which is how most codes actually get
 *   entered.
 * - Draw as many boxes as the code you send has characters. The length is what tells the field the
 *   code is complete.
 *
 * **Don't**
 *
 * - Do not use it for anything typed from memory. A password or an account number belongs in an
 *   Input, where it can be corrected as one string.
 * - Do not let the boxes be the only thing naming the field. The label names it, and it reaches the
 *   first box only.
 * - Do not stretch it past a code somebody can hold in their head. Past eight boxes the row stops
 *   reading as one value.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/OTPInput/CLAUDE.md`.
 *
 * @summary a code somebody was just sent
 */
const meta = {
  title: 'Components/OTPInput',
  component: OTPInput,
  argTypes: {
    length: { control: { type: 'number', min: 2, max: 10 } },
    size: { control: 'select', options: sizes },
    mask: { control: 'boolean' },
    validationType: {
      control: 'select',
      options: ['numeric', 'alpha', 'alphanumeric', 'none'],
    },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
  },
  args: {
    length: 6,
    size: 'default',
    mask: false,
    invalid: false,
    disabled: false,
    readOnly: false,
  },
} satisfies Meta<typeof OTPInput>

export default meta
type Story = StoryObj<typeof meta>

/**
 * One code field with controls — use the Theme switch in the toolbar for dark
 * mode.
 *
 * Paste a whole code into any slot and it fills the row; type and the caret
 * walks forward on its own. `validationType` decides what a slot will accept,
 * and it is `numeric` by default, so letters are rejected rather than shown.
 *
 * The label comes from the `Field`, and lands on the **first** slot: Base UI
 * derives every other slot's id from the Root's, so `htmlFor` has exactly one
 * place to point and clicking the label puts the caret in slot one.
 */
export const Playground: Story = {
  render: (args) => (
    <Field label="Verification code" description="We sent it to your email">
      <OTPInput {...args} />
    </Field>
  ),
}

/**
 * Every size against every state that is not a browser state.
 *
 * The slot is **square at the field's own height** — 24 / 32 / 40, the same
 * scale as Input, Select and Button — so a row of them lines up with any other
 * control beside it. Most systems draw an OTP slot wider than it is tall; that
 * would put a fourth width in a library that has three.
 */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid w-fit grid-cols-[auto_repeat(3,auto)] items-start gap-x-6 gap-y-4">
      <span aria-hidden />
      {states.map((state) => (
        <Text key={state.name} render={<span />} size="sm" color="subtle">
          {state.name}
        </Text>
      ))}

      {sizes.map((size) => (
        <div key={size} className="contents">
          <Text render={<span />} size="sm" color="subtle" className="pt-13 capitalize">
            {size}
          </Text>
          {states.map((state) => (
            <Field key={state.name} label="Label" description="Sub label">
              <OTPInput {...args} size={size} defaultValue="417" {...state.props} />
            </Field>
          ))}
        </div>
      ))}
    </div>
  ),
}

/**
 * Hover and focus come from the browser. Tab into the row and the ring lands on
 * the slot you are in, never on the row around it — six focusable inputs share
 * one component, so a container ring would say nothing about where you are.
 *
 * A **filled** slot takes the hover border rather than the resting one, which is
 * the only per-slot styling here. It rides `data-filled`, which Base UI scopes to
 * each box rather than to the whole value, so nothing has to be passed down.
 */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Field label="Hover or focus me" description="Both come from the browser">
        <OTPInput {...args} />
      </Field>
      <Field label="Partly filled" description="Filled slots take a stronger border">
        <OTPInput {...args} defaultValue="417" />
      </Field>
      <Field label="Invalid" description="Sub label" error="That code has expired">
        <OTPInput {...args} defaultValue="417293" />
      </Field>
      <Field label="Disabled" description="Sub label" disabled>
        <OTPInput {...args} defaultValue="417293" />
      </Field>
    </div>
  ),
}

/**
 * `mask` hides the characters as they are typed, for a code being entered on a
 * shared or projected screen. The slot still says it is filled.
 */
export const Masked: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Field label="Recovery code" description="Hidden while you type">
      <OTPInput {...args} mask defaultValue="4172" />
    </Field>
  ),
}

/**
 * Without a Field, the row still needs a name. There is no single element to put
 * one on — every slot is its own input — so the name goes on the first slot,
 * which is the one that has focus when somebody arrives, and the rest keep the
 * positional labels they always have.
 */
export const Standalone: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col items-start gap-6">
      {sizes.map((size) => (
        <OTPInput key={size} {...args} size={size} aria-label="Verification code" />
      ))}
    </div>
  ),
}

/**
 * The behavior, pinned: typing walks the caret forward, Backspace walks it back,
 * and a pasted code fills the whole row and reports itself complete.
 *
 * The paste is the case worth having a test for. It is the way most people
 * actually enter one of these — straight out of a text message — and it is
 * handled entirely inside the primitive, so nothing in this file would notice if
 * it stopped working.
 */
export const Behavior: Story = {
  parameters: { controls: { disable: true } },
  args: { onValueComplete: fn() },
  render: (args) => (
    <Field label="Verification code" description="Six digits">
      <OTPInput {...args} />
    </Field>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const slots = canvas.getAllByRole('textbox')
    await expect(slots).toHaveLength(6)

    // The first slot's name comes from the Field; the rest name their position,
    // or a screen reader reads six identical boxes.
    await expect(slots[0]).toHaveAccessibleName('Verification code')
    await expect(slots[1]).toHaveAccessibleName('Character 2 of 6')

    await userEvent.click(slots[0])
    await userEvent.keyboard('41')
    await expect(slots[0]).toHaveValue('4')
    await expect(slots[1]).toHaveValue('1')
    await expect(slots[2]).toHaveFocus()

    await userEvent.keyboard('{Backspace}{Backspace}')
    await expect(slots[1]).toHaveValue('')

    await userEvent.click(slots[0])
    await userEvent.paste('417293')
    await expect(slots[5]).toHaveValue('3')
    await expect(args.onValueComplete).toHaveBeenCalledWith('417293', expect.anything())
  },
}

/**
 * Invalid reaches every slot two ways, and both are pinned here. Standing
 * alone, `invalid` has to turn the borders red as well as set `aria-invalid`.
 * Inside a Field, Base UI sets `aria-invalid` on each slot itself, and the
 * component must not write the key over it with `undefined`, or the boxes look
 * red but a screen reader never hears that the code is wrong.
 *
 * Each way is drawn empty and filled, because a wrong code is nearly always a
 * whole one, and a filled box has a border of its own that must not win.
 */
export const InvalidState: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col items-start gap-6">
      <OTPInput {...args} invalid aria-label="Standalone code" />
      <OTPInput {...args} invalid defaultValue="417293" aria-label="Filled standalone code" />
      <Field label="Code in a field" error="That code has expired">
        <OTPInput {...args} />
      </Field>
      <Field label="Filled code in a field" error="That code has expired">
        <OTPInput {...args} defaultValue="417293" />
      </Field>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slots = canvas.getAllByRole('textbox')
    await expect(slots).toHaveLength(24)

    // Read the danger color off the token, not off a slot, so the check can't
    // pass by comparing one gray border with another.
    const probe = document.createElement('span')
    probe.style.color = 'var(--feedback-danger-highlight)'
    canvasElement.append(probe)
    const danger = getComputedStyle(probe).color
    probe.remove()

    for (const slot of slots) {
      await expect(slot).toHaveAttribute('aria-invalid', 'true')
      await expect(getComputedStyle(slot).borderTopColor).toBe(danger)
    }

    // Rows two and four are the filled ones.
    for (const slot of [...slots.slice(6, 12), ...slots.slice(18)]) {
      await expect(slot).toHaveAttribute('data-filled')
    }
  },
}
