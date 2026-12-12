import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Bell, ChartNoAxesColumn, CircleHelp, Folder, House, Inbox, Users } from 'lucide-react'

import { Avatar } from '../Avatar'
import { Badge } from '../Badge'
import { NavItem } from './NavItem'
import { ResponsiveNav } from './ResponsiveNav'
import { SideNav } from './SideNav'
import { Logo } from './story-logo'
import { Heading, Text } from '../Text'

const utilities = (
  <>
    <NavItem startIcon={CircleHelp} aria-label="Help" />
    <NavItem startIcon={Bell} aria-label="Notifications" newIndicator />
    <NavItem
      href="#account"
      aria-label="Hi, Nathan!"
      start={<Avatar name="Nathan Sanders" size="x-small" status="online" surface="nav" />}
    />
  </>
)

/*
 * `TopNav` above 768px, `MobileNav` below it.
 *
 * The breakpoint is `md:` and the component owns it — the same 768px
 * `BentoGrid` collapses at, and for the reason its record gives: the caller
 * should not have to write a breakpoint of their own. There is no prop to move
 * it, because two components disagreeing about where a phone stops is worse
 * than not being able to move the line.
 *
 * **Drag the Storybook canvas narrower than 768px** and the bars swap. It is a
 * CSS swap rather than a `matchMedia` hook, so it works on a server, through
 * hydration and on the first paint — no flash of the wrong bar.
 */
/**
 * **ResponsiveNav**: TopNav above 768, MobileNav below.
 *
 * Import it as the examples below do, `import { ResponsiveNav } from 'yet-another-design-system'`.
 * In this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`.
 * Inside `src/`, import from the folder (`../Nav`) instead, because the index imports every
 * component. In another project, install it with `npx shadcn@latest add @yads/nav` and import it
 * from `@/components/Nav`.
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
 * @summary TopNav above 768, MobileNav below
 */
const meta = {
  title: 'Components/ResponsiveNav',
  component: ResponsiveNav,
  parameters: { layout: 'fullscreen' },
  args: {
    'aria-label': 'Main',
    logo: <Logo />,
    utilities,
  },
} satisfies Meta<typeof ResponsiveNav>

export default meta

/*
  `StoryObj<typeof ResponsiveNav>` rather than `StoryObj<typeof meta>`, the same
  decoupling `NavItem.stories.tsx` makes and for a related reason: `pages` and
  `sections` are required, and inferring story args from the meta makes
  TypeScript demand them there even when the story builds them in `render` —
  which it must, because they depend on state.
*/
type Story = StoryObj<typeof ResponsiveNav>

/**
 * Resize the canvas across 768px. Above it you get the wide bar's centered page
 * list; below it, the pill and the sheet behind it.
 *
 * Note the two trees. `pages` is the handful that fits a top bar; `sections` is
 * the whole navigation, headers and groups included. They are separate because
 * flattening one into the other would have to throw the structure away.
 */
export const Playground: Story = {
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [current, setCurrent] = useState('Home')
    const page = (label: string, icon?: typeof House) => (
      <NavItem
        key={label}
        startIcon={icon}
        selected={current === label}
        onClick={() => setCurrent(label)}
      >
        {label}
      </NavItem>
    )
    return (
      <div className="min-h-dvh">
        <ResponsiveNav
          {...args}
          pages={
            <>
              {page('Home')}
              {page('Inbox')}
              {page('Analytics')}
            </>
          }
          sections={
            <>
              <SideNav.Section header="Workspace">
                {page('Home', House)}
                <NavItem
                  startIcon={Inbox}
                  end={<Badge>3</Badge>}
                  selected={current === 'Inbox'}
                  onClick={() => setCurrent('Inbox')}
                >
                  Inbox
                </NavItem>
                {page('Analytics', ChartNoAxesColumn)}
              </SideNav.Section>
              <SideNav.Section header="Projects">
                <SideNav.Group label="Atlas" startIcon={Folder} defaultOpen>
                  {page('Overview')}
                  {page('Tasks')}
                </SideNav.Group>
                {page('Team', Users)}
              </SideNav.Section>
            </>
          }
        />
        <main className="p-6 pt-20">
          <Heading level={1} size="lg">{current}</Heading>
          <Text color="subtle" className="mt-2">
            Narrow the canvas past 768px and the bar swaps. Both render; the one that does not
            apply is <code>display: none</code>, so only one is ever in the accessibility tree.
          </Text>
        </main>
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    // The canvas in this runner is wider than 768, so the top bar is the live
    // one and the phone bar is display:none — which is what keeps a single
    // `aria-label` legal across both. A hidden element is out of the
    // accessibility tree entirely, so there is no duplicate landmark to
    // disambiguate, and axe agrees on every run of this story.
    const navs = canvasElement.querySelectorAll('nav[aria-label="Main"]')
    await expect(navs).toHaveLength(2)
    const visible = [...navs].filter((n) => n.checkVisibility())
    await expect(visible).toHaveLength(1)
    // …and it is the wide one, which is the bar in normal flow.
    await expect(visible[0]).not.toHaveClass(/md:hidden/)
    await expect(within(canvasElement).getByRole('link', { name: 'Hi, Nathan!' })).toBeVisible()
  },
}
