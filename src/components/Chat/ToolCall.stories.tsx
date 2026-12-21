import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import { Card } from '../Card'
import { ToolCall } from './ToolCall'

const statuses = ['pending', 'running', 'done', 'error'] as const

/**
 * **ToolCall**: one thing an assistant did on the way.
 *
 * Import it as the examples below do, `import { ToolCall } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Chat`) instead, because the index imports every component. In
 * another project, install it with `npx shadcn@latest add @yads/chat` and import it from
 * `@/components/Chat`.
 *
 * **Do**
 *
 * - Put a chat log on `surface-background-primary`. The default bubble is the canvas color and
 *   disappears anywhere else.
 * - Set `direction` on the message and let the bubbles and the row follow. One place decides which
 *   side a turn is on.
 * - Stack a sender's consecutive bubbles in one message, with one metadata row under the last of
 *   them.
 * - Wrap the messages in `role="log"` with a name, and give each message a `sender`. That is what a
 *   screen reader hears arrive.
 * - Reach for a ghost bubble for a long assistant reply, and let the message fill the column.
 *   Together they read as page text.
 * - Give the composer an `aria-label`. There is no Field here to name it, and a placeholder is not
 *   a name.
 * - Let `streaming` swap the send button for stop. There is no `type` to set, and Enter is held
 *   back for you.
 *
 * **Don't**
 *
 * - Do not put both a delivery status and an actions row under one message. A sent message reports;
 *   a received one offers.
 * - Do not natively `disable` a button in the composer that is only waiting for input. Use
 *   `aria-disabled` as the send button does, so it stays in the tab order.
 * - Do not build a reaction picker on the pills. They report what was said back; picking is a
 *   different component.
 * - Do not ship the Yet mark from a component. It comes in through `avatar` and `icon` slots
 *   because it is the application's.
 * - Do not make a tool call collapsible with a prop. Give it a `detail` and it opens; without one
 *   there is nothing to open.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Chat/CLAUDE.md`.
 *
 * @summary one thing an assistant did on the way
 */
const meta = {
  title: 'Components/ToolCall',
  component: ToolCall,
  argTypes: {
    status: { control: 'inline-radio', options: statuses },
  },
  args: {
    status: 'pending',
    children: 'Toolcall label',
  },
  decorators: [
    (Story) => (
      <div className="w-100">
        <Card>
          <Story />
        </Card>
      </div>
    ),
  ],
} satisfies Meta<typeof ToolCall>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Figma's `Type=Default`: a glyph and a label, nothing to open. The glyph
 * carries the status for a screen reader, so the label does not have to.
 *
 * Measured: the row is Figma's 24px, and there is no button in it.
 */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument()
    const row = canvas.getByText('Toolcall label').parentElement!
    await expect(row.getBoundingClientRect().height).toBe(24)
  },
}

/**
 * The four statuses. Figma draws one — the hollow circle, `pending` — and the
 * other three go past the file: a spinner while it runs, a check when it is
 * done, a cross in the danger color when it failed. The spinner rests under
 * `prefers-reduced-motion`.
 */
export const Statuses: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <ToolCall status="pending">Drafting a reply</ToolCall>
      <ToolCall status="running">Checking the token layer</ToolCall>
      <ToolCall status="done">Read the design system</ToolCall>
      <ToolCall status="error">Fetch the changelog</ToolCall>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const name of ['Pending', 'Running', 'Done', 'Failed']) {
      await expect(canvas.getByRole('img', { name })).toBeInTheDocument()
    }
    const spinner = canvas.getByRole('img', { name: 'Running' })
    await expect(spinner.getAnimations()).toHaveLength(1)
  },
}

/**
 * Figma's `Type=Collapsable`, which is derived: give a row a `detail` and it
 * becomes a disclosure with a chevron, opening onto the detail indented past
 * the glyph. There is no boolean to set.
 *
 * Measured: the row is a button with `aria-expanded`; the panel's content
 * starts 24px in.
 */
export const WithDetail: Story = {
  args: {
    status: 'done',
    children: 'Read Button.tsx',
    detail: 'src/components/Button/Button.tsx — 214 lines, 1 export.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { expanded: false })
    await expect(trigger.getBoundingClientRect().height).toBe(24)

    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    const detail = canvas.getByText(/214 lines/)
    await waitFor(() => expect(detail).toBeVisible())
    await expect(getComputedStyle(detail).paddingLeft).toBe('24px')
  },
}

/** Open from the start — Figma's `Type=Collapsable, Open=True`. */
export const Open: Story = {
  args: {
    status: 'done',
    children: 'Read Button.tsx',
    detail: 'src/components/Button/Button.tsx — 214 lines, 1 export.',
    defaultOpen: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { expanded: true })).toBeInTheDocument()
  },
}
