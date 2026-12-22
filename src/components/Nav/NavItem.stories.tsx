import type { ComponentPropsWithRef } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Bell, ChartColumn, CircleHelp, House, Inbox, Settings } from 'lucide-react'

import { Avatar } from '../Avatar'
import { Badge } from '../Badge'
import { NavItem } from './NavItem'
import { SideNav } from './SideNav'
import { Text } from '../Text'

const sizes = ['default', 'small'] as const

/*
 * One row of a navigation bar. Every part of `SideNav` and `TopNav` is built
 * out of this: the pages, the collapse toggle, the utilities.
 *
 * Its colors come from the navigation theme tier, so it only looks right on a
 * nav surface — which is what the wrapper in these stories is. Use the **Nav**
 * toolbar to move it through the thirty-seven themes; all but `canvas` do not follow the
 * light/dark switch, on purpose.
 */
/**
 * **NavItem**: one row of a navigation bar.
 *
 * Import it as the examples below do, `import { NavItem } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Nav`) instead, because the index imports every component. In
 * another project, install it with `npx shadcn@latest add @yads/nav` and import it from
 * `@/components/Nav`.
 *
 * **Do**
 *
 * - Name every bar. A nav is a landmark, an app with a rail usually has a second one in its header,
 *   and two unnamed landmarks of the same role cannot be told apart in a screen reader's list.
 * - Reach for Responsive Nav when the layout has to work on a phone. It swaps Top Navigation for
 *   Mobile Navigation at 768px in CSS, so nobody writes a breakpoint of their own. In an App Shell
 *   with a Side Navigation, give the shell a Mobile Navigation instead and it does the same swap.
 * - Keep a label on every item, collapsed or not. A 40px square with its text hidden has no
 *   accessible name at all; collapsed, the label becomes the tooltip so it is there for everybody.
 * - Group pages into sections with headers. Collapsed, a header becomes the rule that keeps the
 *   groups apart once their names are gone.
 * - Mark the page somebody is on as selected. That is what aria-current is for, and a rail without
 *   it makes you work out where you are from the content.
 * - Let the rail be resized from its seam when the app has room to give (`resizable`). The handle
 *   is the shell's gap, the range is 192 to 400, and a collapsed rail opens on the first pull
 *   rather than pretending 56 can be resized.
 *
 * **Don't**
 *
 * - Do not stack a Top Bar under a Top Navigation. Both are full-width strips, and the pair buys a
 *   second row of chrome and no information. A Top Bar belongs beside a Side Navigation.
 * - Do not build navigation out of Tabs or a Menu. A set of links is a nav of anchors with a
 *   different accessibility contract: no tablist, no roving focus, and aria-current rather than
 *   aria-selected.
 * - Do not narrow a Top Navigation to fit a phone. It keeps one shape on purpose — a responsive app
 *   swaps the component for Mobile Navigation rather than collapsing this one.
 * - Do not put an action in a nav item. A row goes somewhere; something that acts on the page is a
 *   Button, and something that opens or folds is a disclosure.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Nav/CLAUDE.md`.
 *
 * @summary one row of a navigation bar
 */
const meta = {
  title: 'Components/NavItem',
  component: NavItem,
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    selected: { control: 'boolean' },
    newIndicator: { control: 'boolean' },
    disabled: { control: 'boolean' },
    indent: { control: 'boolean' },
    expandable: { control: 'boolean' },
  },
  args: {
    children: 'Inbox',
    startIcon: Inbox,
    size: 'default',
    selected: false,
  },
  decorators: [
    (Story) => (
      <div className="w-56 rounded-lg bg-nav-background p-2 shadow-low">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NavItem>

export default meta

/*
  `StoryObj<typeof NavItem>` rather than `StoryObj<typeof meta>`, which is what
  every other story file uses. NavItem's props are a union — an item with no
  children must carry an `aria-label` — and inferring story args from the meta
  makes TypeScript demand that each story pick an arm, so a story that only
  overrides `render` fails to compile. Taking the args from the component
  instead keeps the union's guarantee at the call sites, where it does the work.
*/
type Story = StoryObj<typeof NavItem>

export const Playground: Story = {}

/**
 * Figma's six variants: `Type` × `State`, here as `size` × the states the
 * browser owns. Hover is not a prop — it is `:hover`, so point at a row to see
 * it. Selected is, because it says which page you are on rather than what the
 * pointer is doing.
 */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col">
          <Text render={<span />} size="sm" color="inherit" className="px-3 py-1 text-nav-content-subtle">
            {size === 'default' ? 'Default — Figma Primary' : 'Small — Figma Secondary'}
          </Text>
          <NavItem size={size} startIcon={House}>
            Default
          </NavItem>
          <NavItem size={size} startIcon={Inbox} selected>
            Selected
          </NavItem>
          <NavItem size={size} startIcon={Settings} disabled>
            Disabled
          </NavItem>
        </div>
      ))}
    </div>
  ),
}

/**
 * The slots. A start slot takes an icon or an `Avatar`; the end slot takes
 * whatever the row needs to say, a `Badge` in Figma's composition. The status
 * dot draws its ring in the nav background, so it stays a cut-out on every one
 * of the thirty-seven themes.
 */
export const Slots: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col">
      <NavItem startIcon={Inbox} end={<Badge>3</Badge>}>
        With a badge
      </NavItem>
      <NavItem startIcon={Bell} newIndicator>
        With a newIndicator dot
      </NavItem>
      <NavItem start={<Avatar name="Nathan Sanders" size="x-small" />}>Hi, Nathan!</NavItem>
      <NavItem startIcon={CircleHelp} aria-label="Help" />
      <NavItem startIcon={House}>Parent</NavItem>
      <NavItem indent>Indented child</NavItem>
    </div>
  ),
}

/**
 * As a link, as a button, and as neither. `href` or `render` makes it a link,
 * anything else is a `<button>`; a disabled link becomes a `<span>`, because an
 * `<a>` has no disabled attribute and would otherwise stay in the tab order.
 */
export const Elements: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col">
      <NavItem href="#inbox" startIcon={Inbox}>
        An anchor
      </NavItem>
      <NavItem startIcon={Settings} onClick={() => {}}>
        A button
      </NavItem>
      <NavItem href="#gone" startIcon={CircleHelp} disabled>
        A disabled link
      </NavItem>
    </div>
  ),
}

/**
 * Router integration. `render` hands the row to a router's own link, so it is
 * an anchor and never carries a button's `type`. `RouterLink` below stands in
 * for one: it takes its own `to` prop and renders the anchor.
 *
 * Disabled, `render` is dropped and the row is a `<span role="link">`, as it is
 * with `href`: a router link would still follow its own `to`. The role is what
 * lets an icon-only or collapsed row keep its `aria-label`, which a bare span
 * may not carry. A disabled button keeps its element, at the same 40%.
 */
export const WithRender: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // An anchor with no href has no link role, so finding these by role is
    // also the check that each one kept the href its router link worked out.
    for (const [name, href] of [
      ['Inbox', '/inbox'],
      ['Home', '/home'],
    ]) {
      const link = canvas.getByRole('link', { name })
      await expect(link.tagName).toBe('A')
      await expect(link).toHaveAttribute('href', href)
      await expect(link).not.toHaveAttribute('type')
    }

    // A labeled row, an icon-only one, and one on the collapsed rail, whose
    // label has become its aria-label.
    for (const name of ['Reports', 'Help', 'Alerts']) {
      const disabled = canvas.getByRole('link', { name })
      await expect(disabled.tagName).toBe('SPAN')
      for (const attribute of ['href', 'type', 'disabled']) {
        await expect(disabled).not.toHaveAttribute(attribute)
      }
      await expect(disabled).toHaveAttribute('aria-disabled', 'true')
      await expect(disabled.tabIndex).toBe(-1)
      await expect(getComputedStyle(disabled).opacity).toBe('0.4')
    }

    const button = canvas.getByRole('button', { name: 'Settings' })
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('type', 'button')
    await expect(getComputedStyle(button).opacity).toBe('0.4')
  },
  render: () => {
    function RouterLink({ to, ...props }: { to: string } & ComponentPropsWithRef<'a'>) {
      return <a href={to} {...props} />
    }

    return (
      <div className="flex flex-col gap-2">
        <NavItem startIcon={Inbox} render={<RouterLink to="/inbox" />}>
          Inbox
        </NavItem>
        <NavItem startIcon={ChartColumn} disabled render={<RouterLink to="/reports" />}>
          Reports
        </NavItem>
        <NavItem
          startIcon={CircleHelp}
          aria-label="Help"
          disabled
          render={<RouterLink to="/help" />}
        />
        <NavItem startIcon={Settings} disabled>
          Settings
        </NavItem>
        <SideNav aria-label="Collapsed" collapsed>
          <NavItem startIcon={House} render={<RouterLink to="/home" />}>
            Home
          </NavItem>
          <NavItem startIcon={Bell} disabled render={<RouterLink to="/alerts" />}>
            Alerts
          </NavItem>
        </SideNav>
      </div>
    )
  },
}

/**
 * The new-indicator dot is drawn, so the item also says "new" in its name:
 * "Inbox, new", expanded or collapsed. Collapsed, the label is the item's
 * `aria-label` and the tooltip, and only the name gains the word.
 */
export const NewIndicatorName: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-56 flex-col gap-2">
      <NavItem startIcon={Inbox} newIndicator>
        Inbox
      </NavItem>
      <SideNav aria-label="Collapsed" collapsed>
        <NavItem startIcon={Bell} newIndicator>
          Notifications
        </NavItem>
      </SideNav>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // Expanded, the word is visually hidden text after the label, and name
    // computation may put a space before its comma ("Inbox , new").
    await expect(canvas.getByRole('button', { name: /^Inbox\s?, new$/ })).toBeTruthy()
    await expect(canvas.getByRole('button', { name: 'Notifications, new' })).toBeTruthy()
  },
}
