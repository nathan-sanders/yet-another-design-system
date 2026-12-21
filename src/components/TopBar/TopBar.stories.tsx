import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, ChartNoAxesColumn, CircleHelp, Folder, House, Inbox, Share, Users } from 'lucide-react'

import { Autocomplete } from '../Autocomplete'
import { Avatar } from '../Avatar'
import { Badge } from '../Badge'
import { Breadcrumbs } from '../Breadcrumbs'
import { Button } from '../Button'
import { NavItem, SideNav } from '../Nav'
import { Logo } from '../Nav/story-logo'
import { ThemeControl, type Theme } from '../ThemeControl'
import { TopBar } from './TopBar'
import { Heading, Text } from '../Text'

const recent = [
  { value: 'annual report', label: 'annual report' },
  { value: 'brand guidelines', label: 'brand guidelines' },
  { value: 'design tokens', label: 'design tokens' },
]

/*
  `appearance="ghost"`, which is what Figma's Top Bar instantiates:
  `Input Group / Appearance=Ghost`. It draws no border until you focus it, so
  the bar reads as a magnifier and a placeholder rather than a boxed field —
  the default appearance puts a second rectangle under the one the bar already
  has. The 16rem stays: the hit area is the full width either way.
*/
const search = (
  <Autocomplete items={recent} placeholder="Search…" appearance="ghost" aria-label="Search" />
)

const actions = (
  <>
    <Button appearance="ghost" startIcon={Share} aria-label="Share" />
    <ThemeControl />
  </>
)

const trail = (
  <Breadcrumbs>
    <Breadcrumbs.Item href="#home">Home</Breadcrumbs.Item>
    <Breadcrumbs.Item href="#projects">Projects</Breadcrumbs.Item>
    <Breadcrumbs.Item>Atlas</Breadcrumbs.Item>
  </Breadcrumbs>
)

/** Two trails on one page need two names, or they are one landmark twice over. */
const trailNamed = (label: string) => (
  <Breadcrumbs aria-label={label}>
    <Breadcrumbs.Item href="#home">Home</Breadcrumbs.Item>
    <Breadcrumbs.Item href="#projects">Projects</Breadcrumbs.Item>
    <Breadcrumbs.Item>Atlas</Breadcrumbs.Item>
  </Breadcrumbs>
)

/*
 * The page header that sits above the content, beside a `SideNav`.
 *
 * Unlike `SideNav` and `TopNav` this draws from the ordinary semantic tokens,
 * not the navigation theme — it is part of the page rather than part of the
 * navigation surface, so it follows light and dark like everything else and the
 * **Nav** toolbar does nothing to it.
 */
/**
 * **TopBar**: the page header beside a SideNav.
 *
 * Import it as the examples below do, `import { TopBar } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../TopBar`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/top-bar` and import it from
 * `@/components/TopBar`.
 *
 * **Do**
 *
 * - Pair it with a Side Navigation. It is the page header that sits above the content, beside the
 *   rail rather than under another bar.
 * - Pass breadcrumbs when the page sits somewhere in a hierarchy. The trail is also what gives the
 *   search a center to sit in, so the arrangement follows from passing it.
 * - Keep it to one per page. It is the page's banner, and a page that genuinely needs a second
 *   wants each one inside its own labeled section.
 *
 * **Don't**
 *
 * - Do not put it under a Top Navigation. Top Navigation already has a utilities slot for the
 *   things that would otherwise come here.
 * - Do not treat it as the navigation. It is a header — the links in it are page chrome, and the
 *   rail beside it is what a screen reader should find as the nav.
 * - Do not put a bordered field in the search slot. Ghost is what the file draws: the default
 *   appearance puts a second rectangle inside the one the bar already has.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/TopBar/CLAUDE.md`.
 *
 * @summary the page header beside a SideNav
 */
const meta = {
  title: 'Components/TopBar',
  component: TopBar,
  args: {
    start: search,
    end: actions,
  },
} satisfies Meta<typeof TopBar>

export default meta
type Story = StoryObj<typeof meta>

/**
 * No trail, so the search takes the start slot and there is no middle — what
 * the file draws on every bar without breadcrumbs. The field goes in bare:
 * without a center to sit in, a wash would just be a box around it.
 */
export const Playground: Story = {}

/**
 * All three slots, as the Figma component draws them. Passing `start` is what
 * centres the middle, because the start and the end are equal `flex-1` ends;
 * the search wears `TopBar.Search`, the file's `Search` frame, to show it.
 */
export const WithBreadcrumbs: Story = {
  args: { start: trail, middle: <TopBar.Search>{search}</TopBar.Search> },
}

/**
 * Each slot is optional, and the bar keeps its 56px whatever is in it.
 *
 * **Every example is wrapped in a `<section>`, and that is not decoration.** A
 * `<header>` at the top level of a document is the *banner* landmark and a page
 * gets exactly one; four of them is an axe failure, which is how this story
 * first ran. Nesting each one inside a labelled `<section>` takes the banner
 * role away and leaves an ordinary header — which is also the escape hatch for a
 * real page that genuinely needs two of these.
 *
 * The trails carry distinct names for the same reason: two `<nav>`s both called
 * "Breadcrumb" are indistinguishable in a screen reader's landmark list.
 */
export const Slots: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const examples = [
      { label: 'start (search) + end', node: <TopBar start={search} end={actions} /> },
      {
        label: 'start (trail) + end',
        node: <TopBar start={trailNamed('Projects trail')} end={actions} />,
      },
      { label: 'start (trail) only', node: <TopBar start={trailNamed('Archive trail')} /> },
      { label: 'end only', node: <TopBar end={actions} /> },
    ]
    return (
      <div className="flex flex-col gap-6">
        {examples.map((e) => (
          <section key={e.label} aria-label={e.label} className="flex flex-col gap-1">
            <code className="text-sm text-content-subtle">{e.label}</code>
            {e.node}
          </section>
        ))}
      </div>
    )
  },
}

/**
 * What it is for: docked beside a `SideNav`, in the 8px app frame both Figma
 * examples draw. The rail is the navigation theme, pinned here to
 * `neutral-inverse`, and does not follow the page's light/dark; the bar and the
 * content do.
 *
 * The `ThemeControl` here is wired to the document, so pressing it moves the
 * page around the rail — which is the clearest way to see that the two tiers
 * are independent by design.
 */
export const WithSideNav: Story = {
  globals: { navTheme: 'neutral-inverse' },
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [theme, setTheme] = useState<Theme>('light')
    return (
      <div className="flex h-[calc(100dvh-3rem)] gap-2 p-2">
        <SideNav aria-label="Main" logo={<Logo />} utilities={<UtilityRows />}>
          <SideNav.Section header="Workspace">
            <NavItem href="#home" startIcon={House} selected>
              Home
            </NavItem>
            <NavItem href="#inbox" startIcon={Inbox} end={<Badge>3</Badge>}>
              Inbox
            </NavItem>
            <NavItem href="#reports" startIcon={ChartNoAxesColumn}>
              Reports
            </NavItem>
          </SideNav.Section>
          <SideNav.Section header="Projects">
            <SideNav.Group label="Atlas" startIcon={Folder} defaultOpen>
              <NavItem href="#overview">Overview</NavItem>
              <NavItem href="#tasks">Tasks</NavItem>
            </SideNav.Group>
            <NavItem href="#team" startIcon={Users}>
              Team
            </NavItem>
          </SideNav.Section>
        </SideNav>

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-surface-border bg-surface-background-primary">
          <TopBar
            start={trail}
            middle={<TopBar.Search>{search}</TopBar.Search>}
            end={
              <>
                <Button appearance="ghost" startIcon={Share} aria-label="Share" />
                <ThemeControl
                  theme={theme}
                  onThemeChange={(next) => {
                    setTheme(next)
                    document.documentElement.classList.toggle('dark', next === 'dark')
                  }}
                />
              </>
            }
          />
          <main className="flex-1 p-6">
            <Heading level={1} size="lg">Atlas</Heading>
            <Text color="subtle" className="mt-2">
              The rail keeps its navigation theme through the switch. The bar and this page follow
              it.
            </Text>
          </main>
        </div>
      </div>
    )
  },
}

function UtilityRows() {
  return (
    <>
      <NavItem href="#help" startIcon={CircleHelp}>
        Help
      </NavItem>
      <NavItem href="#alerts" startIcon={Bell} newIndicator>
        Notifications
      </NavItem>
      <NavItem
        href="#account"
        start={<Avatar name="Nathan Sanders" size="x-small" status="online" surface="nav" />}
      >
        Hi, Nathan!
      </NavItem>
    </>
  )
}
