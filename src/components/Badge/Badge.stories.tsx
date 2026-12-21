import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Check, Circle, X } from 'lucide-react'

import { Badge } from './Badge'
import { Text } from '../Text'

const colors = [
  'neutral',
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
] as const

/**
 * **Badge**: a status label.
 *
 * Import it as the examples below do, `import { Badge } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Badge`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/badge` and import it from
 * `@/components/Badge`.
 *
 * **Do**
 *
 * - Use it to label a status somebody reads: a state, a category, a stage.
 * - Keep the label to a word or two. It is one 20px line and it does not wrap gracefully.
 * - Use the same hue for the same meaning everywhere, and let the word carry the meaning too.
 *
 * **Don't**
 *
 * - Do not make a badge a hit target. It has no hover, focus or disabled state and renders as a
 *   span; a value somebody chose and can take back is a Token.
 * - Do not lean on the color alone. Somebody who cannot see it still has to know what the badge
 *   says.
 * - Do not line several colored badges up as a filter row. Past two or three they stop reading as
 *   status.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Badge/CLAUDE.md`.
 *
 * @summary a status label
 */
const meta = {
  title: 'Components/Badge',
  component: Badge,
  argTypes: {
    color: { control: 'select', options: colors },
    children: { control: 'text' },
  },
  args: {
    children: 'Badge',
    color: 'neutral',
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Single badge with controls — use the Theme switch in the toolbar for dark mode. */
export const Playground: Story = {}

/** All 18 Decorative hues — the neutral first, then the spectrum in ramp order. */
export const AllColors: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-3">
      <thead>
        <tr>
          <th>
            <span className="sr-only">Color</span>
          </th>
          <th className="text-left text-sm font-normal text-content-subtle">Label</th>
          <th className="text-left text-sm font-normal text-content-subtle">Start icon</th>
          <th className="text-left text-sm font-normal text-content-subtle">End icon</th>
          <th className="text-left text-sm font-normal text-content-subtle">Icon only</th>
        </tr>
      </thead>
      <tbody>
        {colors.map((color) => (
          <tr key={color}>
            <td className="text-sm text-content-subtle capitalize">{color}</td>
            <td>
              <Badge {...args} color={color} />
            </td>
            <td>
              <Badge {...args} color={color} startIcon={Check} />
            </td>
            <td>
              <Badge {...args} color={color} endIcon={X} />
            </td>
            <td>
              <Badge color={color} startIcon={Circle} aria-label="Scheduled" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/**
 * The Start Icon / End Icon slots from the Figma component. Pass a Lucide icon
 * component — Badge renders it through <Icon> at 14px, so glyph size and stroke
 * weight come from the design system rather than the call site.
 */
export const WithIcons: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      <Badge {...args} color="green" startIcon={Check}>
        Approved
      </Badge>
      <Badge {...args} color="red" startIcon={X}>
        Rejected
      </Badge>
      <Badge {...args} color="amber" endIcon={Circle}>
        Pending
      </Badge>
      <Badge color="blue" startIcon={Circle} aria-label="Scheduled" />
    </div>
  ),
}

/**
 * Badge is static — no hover, focus or disabled state. It sits inline with text
 * and inside other surfaces, so this shows it on the canvas and on a card.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-md flex-col gap-4">
      <Text >
        A badge sits inline with body copy <Badge color="green">Live</Badge> without disturbing the
        line height, because its height is exactly the small line-height.
      </Text>
      <div className="flex flex-col gap-3 rounded-lg border border-surface-border bg-surface-background-primary p-4">
        <div className="flex items-center gap-2">
          <Text render={<span />}>Deploy pipeline</Text>
          <Badge color="green" startIcon={Check}>
            Passing
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Text render={<span />}>Nightly build</Text>
          <Badge color="red" startIcon={X}>
            Failing
          </Badge>
        </div>
      </div>
    </div>
  ),
}

/**
 * An icon-only badge has no text to read, so its `aria-label` is its name, and
 * Badge gives it `role="img"` to carry one: an `aria-label` on a role-less
 * `<span>` is not reliably read. Without a label, axe fails the story, which
 * is the point.
 */
export const IconOnly: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Badge color="blue" startIcon={Circle} aria-label="Scheduled" />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('img', { name: 'Scheduled' })).toBeTruthy()
  },
}
