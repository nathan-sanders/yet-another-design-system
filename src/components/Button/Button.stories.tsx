import type { ComponentPropsWithRef } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, Download, Plus } from 'lucide-react'
import { expect, within } from 'storybook/test'

import { Button } from './Button'

const appearances = ['primary', 'secondary', 'destructive', 'ghost', 'overlay'] as const
const sizes = ['small', 'default', 'large'] as const

/**
 * **Button**: the action control.
 *
 * Import it as the examples below do, `import { Button } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Button`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/button` and import it from
 * `@/components/Button`.
 *
 * **Do**
 *
 * - Say what the button does. A verb and its object beats OK, Submit or Continue.
 * - Keep one primary button per view, and let everything beside it be secondary or ghost.
 * - Give an icon-only button an aria-label. The props are a union, so one without a label will not
 *   compile.
 *
 * **Don't**
 *
 * - Do not navigate from onClick. Pass href, or render a router link, so the button is an anchor
 *   people can open in a new tab.
 * - Do not lean on destructive alone to signal danger. The label itself has to say what will
 *   happen.
 * - Do not reach past the default size. Small is for fitting inside something, large is for a
 *   page's main action.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/Button/CLAUDE.md`.
 *
 * @summary the action control
 */
const meta = {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    appearance: { control: 'select', options: appearances },
    size: { control: 'select', options: sizes },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: 'Button',
    appearance: 'primary',
    size: 'default',
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Single button with controls — use the Theme switch in the toolbar for dark mode. */
export const Playground: Story = {}

/** Every appearance at every size — the full Figma variant grid. */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-3">
      <thead>
        <tr>
          <th><span className="sr-only">Appearance</span></th>
          {sizes.map((size) => (
            <th key={size} className="text-left text-sm font-normal text-content-subtle capitalize">
              {size}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {appearances.map((appearance) => (
          <tr key={appearance}>
            <td className="text-sm text-content-subtle capitalize">{appearance}</td>
            {sizes.map((size) => (
              <td key={size}>
                <Button {...args} appearance={appearance} size={size} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/**
 * Default and disabled side by side. Hover and focus are real browser states —
 * hover with the mouse, and press Tab to see the two-ring focus treatment.
 */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-3">
      <thead>
        <tr>
          <th><span className="sr-only">Appearance</span></th>
          <th className="text-left text-sm font-normal text-content-subtle">Default</th>
          <th className="text-left text-sm font-normal text-content-subtle">Disabled</th>
        </tr>
      </thead>
      <tbody>
        {appearances.map((appearance) => (
          <tr key={appearance}>
            <td className="text-sm text-content-subtle capitalize">{appearance}</td>
            <td>
              <Button {...args} appearance={appearance} />
            </td>
            <td>
              <Button {...args} appearance={appearance} disabled />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/**
 * The Start Icon / End Icon slots from the Figma component. Pass a Lucide icon
 * component — the Button renders it through <Icon>, so the glyph size and
 * stroke weight come from the design system rather than the call site.
 */
export const WithIcons: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      {sizes.map((size) => (
        <Button key={`start-${size}`} {...args} size={size} startIcon={Plus}>
          Create
        </Button>
      ))}
      {sizes.map((size) => (
        <Button key={`end-${size}`} {...args} size={size} appearance="secondary" endIcon={ArrowRight}>
          Continue
        </Button>
      ))}
    </div>
  ),
}

/**
 * Icon-only: a start icon and no label. It keeps the same height *and the same
 * left/right padding* as the labeled version, so the width simply follows the
 * icon — 42x32 at default size, matching Figma. It is not squared off.
 *
 * There is no visible text, so `aria-label` is what names the button for screen
 * readers — it is required by the types, and a missing one will not compile.
 */
export const IconOnly: Story = {
  parameters: { controls: { disable: true } },
  render: ({ children: _label, ...args }) => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-3">
      <thead>
        <tr>
          <th><span className="sr-only">Appearance</span></th>
          {sizes.map((size) => (
            <th key={size} className="text-left text-sm font-normal text-content-subtle capitalize">
              {size}
            </th>
          ))}
          <th className="text-left text-sm font-normal text-content-subtle">Disabled</th>
          <th className="text-left text-sm font-normal text-content-subtle">With label</th>
        </tr>
      </thead>
      <tbody>
        {appearances.map((appearance) => (
          <tr key={appearance}>
            <td className="text-sm text-content-subtle capitalize">{appearance}</td>
            {sizes.map((size) => (
              <td key={size}>
                <Button {...args} appearance={appearance} size={size} startIcon={Plus} aria-label="Create" />
              </td>
            ))}
            <td>
              <Button {...args} appearance={appearance} startIcon={Plus} aria-label="Create" disabled />
            </td>
            <td>
              <Button {...args} appearance={appearance} startIcon={Plus}>
                Create
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/**
 * A button that goes somewhere is an `<a>`. Pass `href`, and it can be
 * middle-clicked, opened in a new tab, and announced as a link, while looking
 * exactly like the button beside it. `render` takes a router's own link;
 * `RouterLink` below stands in for one.
 *
 * Disabled, it becomes a `<span>` with no `href`, since an anchor has no
 * `disabled` attribute.
 */
export const AsLink: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // An anchor with no href has no link role, so finding these by role is
    // also the check that each one kept its href.
    const link = canvas.getByRole('link', { name: 'Get started' })
    await expect(link.tagName).toBe('A')
    await expect(link).toHaveAttribute('href', '#start')
    await expect(link).not.toHaveAttribute('type')
    await expect(canvas.getByRole('link', { name: 'Read the docs' })).toHaveAttribute(
      'href',
      '#docs',
    )
    await expect(canvas.getByRole('link', { name: 'Download the report' })).toHaveAttribute(
      'download',
      'report.csv',
    )

    // Same recipe, same box: a link is the size of the button it stands beside.
    const button = canvas.getByRole('button', { name: 'Get started' })
    await expect(button).toHaveAttribute('type', 'button')
    await expect(link.getBoundingClientRect().width).toBe(button.getBoundingClientRect().width)
    await expect(link.getBoundingClientRect().height).toBe(button.getBoundingClientRect().height)

    // Neither disabled form can be followed or tabbed to, the router one included.
    for (const name of ['Not open yet', 'Next page']) {
      const disabled = canvas.getByRole('link', { name })
      await expect(disabled.tagName).toBe('SPAN')
      await expect(disabled).not.toHaveAttribute('href')
      await expect(disabled).toHaveAttribute('aria-disabled', 'true')
      await expect(disabled.tabIndex).toBe(-1)
      await expect(getComputedStyle(disabled).opacity).toBe('0.4')
    }
  },
  render: () => {
    function RouterLink({ to, ...props }: { to: string } & ComponentPropsWithRef<'a'>) {
      return <a href={to} {...props} />
    }

    return (
      <div className="flex flex-wrap items-center gap-4">
        <Button>Get started</Button>
        <Button href="#start">Get started</Button>
        <Button appearance="secondary" endIcon={ArrowRight} render={<RouterLink to="#docs" />}>
          Read the docs
        </Button>
        <Button
          appearance="ghost"
          startIcon={Download}
          aria-label="Download the report"
          href="data:text/csv,Region%2CReach"
          download="report.csv"
        />
        <Button href="#soon" disabled>
          Not open yet
        </Button>
        <Button
          appearance="secondary"
          startIcon={ArrowRight}
          aria-label="Next page"
          render={<RouterLink to="#next" />}
          disabled
        />
      </div>
    )
  },
}
