import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Bell, CircleHelp, Search, ShoppingCart } from 'lucide-react'

import { Avatar } from '../Avatar'
import { Badge } from '../Badge'
import { Logo } from './story-logo'
import { NavItem } from './NavItem'
import { TopNav } from './TopNav'
import { Heading, Text } from '../Text'

/*
 * The horizontal navigation bar — of an application, or of a marketing or
 * commerce site, which is the case that has no side rail at all.
 *
 * Same navigation theme tier as `SideNav`, so the **Nav** toolbar moves it
 * through all thirty-seven modes and only `canvas` follows light/dark.
 */
/**
 * **TopNav**: the horizontal bar.
 *
 * Import it as the examples below do, `import { TopNav } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Nav`) instead, because the index imports every component. In
 * another project, install it with `npx shadcn@latest add @yads/nav` and import it from
 * `@/components/Nav`.
 *
 * `Logo` in the examples is a placeholder from the story file, not part of the library; pass your
 * own.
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
 * @summary the horizontal bar
 */
const meta = {
  title: 'Components/TopNav',
  component: TopNav,
  argTypes: {
    'aria-label': { control: 'text' },
  },
  args: {
    'aria-label': 'Main',
    logo: <Logo />,
    children: (
      <>
        <NavItem href="#home" selected>
          Home
        </NavItem>
        <NavItem href="#inbox">Inbox</NavItem>
        <NavItem href="#calendar">Calendar</NavItem>
        <NavItem href="#analytics">Analytics</NavItem>
      </>
    ),
    utilities: (
      <>
        <NavItem startIcon={Search} aria-label="Search" />
        <NavItem startIcon={Bell} aria-label="Notifications" newIndicator />
        <NavItem
          href="#account"
          start={
            <Avatar
              name="Nathan Sanders"
              size="x-small"
              status="online"
              // See the SideNav story: the ring has to name what is behind it.
              surface="nav"
            />
          }
          aria-label="Hi, Nathan!"
        />
      </>
    ),
  },
} satisfies Meta<typeof TopNav>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', { name: 'Main' })
    await expect(getComputedStyle(nav).boxShadow).toBe('none')
  },
}

/**
 * A marketing site: a wordmark, a few pages, and one call to action. No
 * utilities, so the list sits centered between the logo and empty space —
 * which is what Figma's FILL / HUG / FILL layout does.
 */
export const Marketing: Story = {
  parameters: { controls: { disable: true } },
  args: {
    children: (
      <>
        <NavItem href="#product" selected>
          Product
        </NavItem>
        <NavItem href="#pricing">Pricing</NavItem>
        <NavItem href="#docs">Docs</NavItem>
      </>
    ),
    utilities: <NavItem href="#signin">Sign in</NavItem>,
  },
}

/**
 * Icon-only utilities, which is Figma's composition. An item with no children
 * has no accessible name, so the type requires an `aria-label` — it will not
 * compile without one.
 */
export const IconUtilities: Story = {
  parameters: { controls: { disable: true } },
  args: {
    utilities: (
      <>
        <NavItem startIcon={CircleHelp} aria-label="Help" />
        <NavItem startIcon={Bell} aria-label="Notifications" />
      </>
    ),
  },
}

/**
 * `floating` — Figma's `Floating=True`, which adds the drop shadow and changes
 * nothing else. Every other story here is the default: on the `canvas` nav theme
 * the bar takes the page's own background color with no shadow under it, so it
 * sits flush with the page and only the selected pill says where you are.
 */
export const Floating: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', { name: 'Main' })
    await expect(getComputedStyle(nav).boxShadow).not.toBe('none')
  },
  args: {
    floating: true,
    children: (
      <>
        <NavItem href="#home" selected>
          Home
        </NavItem>
        <NavItem href="#products">Products</NavItem>
        <NavItem href="#about">About</NavItem>
        <NavItem href="#resources">Resources</NavItem>
      </>
    ),
    utilities: (
      <>
        <NavItem href="#signin">Sign in</NavItem>
        <NavItem href="#cart" startIcon={ShoppingCart} end={<Badge>3</Badge>} aria-label="Cart" />
      </>
    ),
  },
}

/**
 * Over the page it navigates. On `canvas` — the **Nav** toolbar's first mode —
 * the bar paints the page's own background and follows light and dark like
 * everything else, which is the mode a marketing site usually wants.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <TopNav {...args} />
      <main className="rounded-lg border border-surface-border bg-surface-background-primary p-6">
        <Heading level={1} size="lg">Home</Heading>
        <Text color="subtle" className="mt-2">
          The page keeps its own semantic tokens. Only the bar is drawn from the navigation
          theme.
        </Text>
      </main>
    </div>
  ),
}
