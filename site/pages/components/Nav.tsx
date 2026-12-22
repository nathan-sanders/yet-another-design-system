import { useState, type ReactNode } from 'react'
import { Bell, CircleHelp, House, Inbox, Search, Settings } from 'lucide-react'

import { Avatar } from '../../../src/components/Avatar'
import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import { MobileNav, NavItem, ResponsiveNav, SideNav, TopNav } from '../../../src/components/Nav'
import { Logo } from '../../../src/components/Nav/story-logo'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { NavDemo, NavPlayground, Rail, RailSections, RailUtilities } from './NavPlayground'
import { NAV_DEFAULTS, SECTIONS_CODE, UTILITIES_CODE, navCode } from './navCode'

const heroCode = navCode(NAV_DEFAULTS)

const indent = (code: string, by: string) => code.replace(/\n/g, `\n${by}`)

const rowsCode = `<NavItem href="/" startIcon={House} selected>Home</NavItem>
<NavItem href="/inbox" startIcon={Inbox} end={<Badge>3</Badge>}>Inbox</NavItem>
<NavItem href="/notifications" startIcon={Bell} newIndicator>Notifications</NavItem>
<NavItem href="/account" start={<Avatar name="Alex Kim" size="x-small" surface="nav" />}>
  Alex Kim
</NavItem>
<NavItem href="/settings" startIcon={Settings} disabled>Settings</NavItem>
<NavItem startIcon={CircleHelp} aria-label="Help" />`

const collapsedCode = `<SideNav
  aria-label="Main"
  logo={<Logo />}
  utilities={${indent(UTILITIES_CODE, '  ')}}
  defaultCollapsed
>
  ${indent(SECTIONS_CODE, '  ')}
</SideNav>`

const topNavCode = `<TopNav
  aria-label="Main"
  logo={<Logo />}
  utilities={<>
    <NavItem startIcon={Search} aria-label="Search" />
    <NavItem startIcon={Bell} aria-label="Notifications" newIndicator />
  </>}
>
  <NavItem href="/" selected>Home</NavItem>
  <NavItem href="/inbox">Inbox</NavItem>
  <NavItem href="/calendar">Calendar</NavItem>
  <NavItem href="/analytics">Analytics</NavItem>
</TopNav>`

const mobileNavCode = `{/* The pill reads "Home" and its icon from the selected row. */}
<MobileNav
  aria-label="Main"
  logo={<Logo />}
  utilities={<NavItem startIcon={Bell} aria-label="Notifications" newIndicator />}
>
  ${indent(SECTIONS_CODE, '  ')}
</MobileNav>`

const responsiveCode = `<ResponsiveNav
  aria-label="Main"
  logo={<Logo />}
  utilities={<NavItem startIcon={Bell} aria-label="Notifications" newIndicator />}
  pages={<>
    <NavItem href="/" selected>Home</NavItem>
    <NavItem href="/inbox">Inbox</NavItem>
    <NavItem href="/reports">Reports</NavItem>
  </>}
  sections={<>
    ${indent(SECTIONS_CODE, '    ')}
  </>}
/>`

/** The nav surface a lone row needs: its colors are the navigation theme's. */
function NavSurface({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-56 flex-col rounded-container-outer bg-nav-background p-2">
      {children}
    </div>
  )
}

/**
 * A phone-sized box that a `fixed` bar stays inside. `transform-gpu` is what
 * does it: a `fixed` element resolves against the nearest transformed
 * ancestor. The sheet is portalled here too, so it opens inside the box.
 */
function Phone({ children }: { children: (frame: HTMLElement | null) => ReactNode }) {
  const [frame, setFrame] = useState<HTMLElement | null>(null)
  return (
    <div
      ref={setFrame}
      className="relative h-120 w-90 max-w-full transform-gpu overflow-hidden rounded-container-outer border border-surface-border bg-surface-canvas"
    >
      {children(frame)}
    </div>
  )
}

const notifications = <NavItem startIcon={Bell} aria-label="Notifications" newIndicator />

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-sidenav--playground"
          code={heroCode}
          description="An application rail: a logo, two sections with a collapsible group, and the utilities pinned to the bottom. The toggle beside the logo collapses it to icons."
          preview={<Rail values={NAV_DEFAULTS} />}
        />,
        <ComponentUsage
          key="usage"
          name="Nav"
          registry="nav"
          imports={['NavItem', 'SideNav']}
          note={
            <>
              Its colors come from the navigation theme, <Code>data-nav-theme</Code> on{' '}
              <Code>{'<html>'}</Code>, rather than the semantic one. Of its 37 modes only{' '}
              <Code>canvas</Code>, the default, follows dark mode.
            </>
          }
        >
          Nav is the family of navigation bars and the row they are built from. SideNav is an
          application’s rail, TopNav a horizontal bar for an app or a site, MobileNav the phone bar
          and the sheet it opens, and ResponsiveNav swaps TopNav for MobileNav at 768px. Every one
          of them is built from NavItem. Use them to move between pages. To switch views inside one
          page, use Tabs; for a page’s header row of breadcrumbs and actions, use TopBar.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Each part of the family, with the code behind it.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-nav-item"
              title="NavItem — Rows"
              subtitle="Slots, the selected page and a disabled row"
            >
              <ExampleCard
                storybook="components-navitem--slots"
                code={rowsCode}
                description={
                  <>
                    A row takes an icon or an Avatar at its start, a Badge at its end, and a dot for
                    something new. <Code>href</Code> makes it a link and leaving it out a button; a
                    row with no label needs an <Code>aria-label</Code>, and won’t compile without
                    one.
                  </>
                }
                preview={
                  <NavDemo>
                    <NavSurface>
                      <NavItem href="/" startIcon={House} selected>
                        Home
                      </NavItem>
                      <NavItem href="/inbox" startIcon={Inbox} end={<Badge>3</Badge>}>
                        Inbox
                      </NavItem>
                      <NavItem href="/notifications" startIcon={Bell} newIndicator>
                        Notifications
                      </NavItem>
                      <NavItem
                        href="/account"
                        start={<Avatar name="Alex Kim" size="x-small" surface="nav" />}
                      >
                        Alex Kim
                      </NavItem>
                      <NavItem href="/settings" startIcon={Settings} disabled>
                        Settings
                      </NavItem>
                      <NavItem startIcon={CircleHelp} aria-label="Help" />
                    </NavSurface>
                  </NavDemo>
                }
              />
            </Example>
            <Example
              id="example-collapsed"
              title="SideNav — Collapsed"
              subtitle="The 56px icon rail"
            >
              <ExampleCard
                storybook="components-sidenav--collapsed"
                code={collapsedCode}
                description="Collapsed, every label becomes the row’s name and a tooltip, section headers become rules, and a group opens sideways as a flyout at the expanded rail’s width."
                preview={
                  <NavDemo className="h-120">
                    <SideNav
                      aria-label="Main, collapsed"
                      logo={<Logo />}
                      utilities={<RailUtilities />}
                      defaultCollapsed
                    >
                      <RailSections />
                    </SideNav>
                  </NavDemo>
                }
              />
            </Example>
            <Example id="example-top-nav" title="TopNav" subtitle="The horizontal bar">
              <ExampleCard
                storybook="components-topnav--playground"
                code={topNavCode}
                description="The pages sit centered between the logo and the utilities. Utilities default to the small size and are icon-only here, so each carries an aria-label."
                preview={
                  <NavDemo className="w-full">
                    <TopNav
                      aria-label="Main, top bar"
                      logo={<Logo />}
                      utilities={
                        <>
                          <NavItem startIcon={Search} aria-label="Search" />
                          {notifications}
                        </>
                      }
                    >
                      <NavItem href="/" selected>
                        Home
                      </NavItem>
                      <NavItem href="/inbox">Inbox</NavItem>
                      <NavItem href="/calendar">Calendar</NavItem>
                      <NavItem href="/analytics">Analytics</NavItem>
                    </TopNav>
                  </NavDemo>
                }
              />
            </Example>
            <Example
              id="example-mobile-nav"
              title="MobileNav"
              subtitle="The phone bar and its sheet"
            >
              <ExampleCard
                storybook="components-mobilenav--playground"
                code={mobileNavCode}
                description="Pinned to the bottom edge, 8px in. The pill names the page you are on and opens the whole navigation in a bottom sheet, the same tree a SideNav takes. Picking a row closes it."
                preview={
                  <NavDemo>
                    <Phone>
                      {(frame) => (
                        <MobileNav
                          aria-label="Main, phone bar"
                          logo={<Logo />}
                          utilities={notifications}
                          container={frame}
                        >
                          <RailSections />
                        </MobileNav>
                      )}
                    </Phone>
                  </NavDemo>
                }
              />
            </Example>
            <Example
              id="example-responsive-nav"
              title="ResponsiveNav"
              subtitle="TopNav above 768px, MobileNav below"
            >
              <ExampleCard
                storybook="components-responsivenav--playground"
                code={responsiveCode}
                description={
                  <>
                    Both bars render and CSS hides one, at the window’s width, so narrow the window
                    to see the swap. <Code>pages</Code> are the few that fit the top bar;{' '}
                    <Code>sections</Code> are the whole navigation for the sheet.
                  </>
                }
                preview={<ResponsivePreview />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            Seven parts, all imported from <Code>@/components/Nav</Code>.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'What it is, and its props']}
            first={160}
            rows={[
              [
                'NavItem',
                <>
                  One row, in any bar. <Code>href</Code>, <Code>selected</Code>,{' '}
                  <Code>startIcon</Code> or <Code>start</Code>, <Code>end</Code>,{' '}
                  <Code>newIndicator</Code>, <Code>disabled</Code>, <Code>size</Code> (inherited
                  from the bar), <Code>render</Code> for a router link, and <Code>indent</Code>,{' '}
                  <Code>expandable</Code> and <Code>holdsSelected</Code>, which a group sets for
                  you.
                </>,
              ],
              [
                'SideNav',
                <>
                  The application rail. Its props are on the Properties tab, plus{' '}
                  <Code>collapsed</Code> / <Code>onCollapsedChange</Code> and <Code>width</Code> /{' '}
                  <Code>onWidthChange</Code> to hold its state.
                </>,
              ],
              [
                'SideNav.Section',
                <>
                  A group of rows under a <Code>header</Code>. Collapsed, the header becomes a rule.
                </>,
              ],
              [
                'SideNav.Group',
                <>
                  A row that folds its children away: <Code>label</Code>, <Code>startIcon</Code>,{' '}
                  <Code>defaultOpen</Code>, <Code>open</Code>, <Code>onOpenChange</Code>. It opens
                  on its own when a row inside it becomes selected.
                </>,
              ],
              [
                'TopNav',
                <>
                  The horizontal bar: <Code>aria-label</Code>, <Code>logo</Code>,{' '}
                  <Code>utilities</Code>, <Code>floating</Code>, and the pages as children.
                </>,
              ],
              [
                'MobileNav',
                <>
                  The phone bar and its sheet. TopNav’s props, plus <Code>placement</Code> (
                  <Code>bottom</Code> or <Code>top</Code>), <Code>section</Code> and{' '}
                  <Code>sectionIcon</Code> to override what the pill reads, <Code>open</Code> /{' '}
                  <Code>defaultOpen</Code> / <Code>onOpenChange</Code> for the sheet, and{' '}
                  <Code>container</Code> for where it is portalled. Floating by default.
                </>,
              ],
              [
                'ResponsiveNav',
                <>
                  Both bars, swapped at 768px. <Code>pages</Code> for the top bar,{' '}
                  <Code>sections</Code> for the sheet, and MobileNav’s <Code>section</Code>,{' '}
                  <Code>sectionIcon</Code>, <Code>placement</Code> and <Code>container</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <Text>The rail, from top to bottom.</Text>
          <TwoColumns
            label="Anatomy of the rail"
            head={['Element', 'Description']}
            first={160}
            rows={[
              ['Logo', 'The brand mark, in a 40px square.'],
              [
                'Collapse toggle',
                'A row with no label, beside the logo. Tooltipped Collapse or Expand in both states.',
              ],
              [
                'Top slot',
                <>
                  Rows under the header, such as search, through <Code>top</Code>.
                </>,
              ],
              [
                'Sections',
                'The one region that scrolls. Each section is a header over its rows, 8px from the next section.',
              ],
              [
                'Bottom slot',
                <>
                  Rows above the utilities, through <Code>bottom</Code>.
                </>,
              ],
              ['Utilities', 'Rows pinned to the bottom, at the small size.'],
              [
                'Resize handle',
                <>
                  On the right edge when <Code>resizable</Code> is on.
                </>,
              ],
            ]}
          />
          <Text>And one row, from start to end.</Text>
          <TwoColumns
            label="Anatomy of a row"
            head={['Element', 'Description']}
            first={160}
            rows={[
              [
                'Indent',
                'A 24px box before a group’s children, so a child’s label lines up with its parent’s.',
              ],
              ['Start slot', 'A 24px box holding a 16px icon or a 20px avatar.'],
              ['New indicator', 'An 8px dot pinned to the start slot’s top-right corner.'],
              ['Label', 'Truncates rather than wraps. Collapsed, it becomes the tooltip.'],
              ['End slot', 'A Badge with a count, most often.'],
              ['Expand chevron', 'On a group’s row only. It turns when the group opens.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Nav/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: "Name every bar. A nav is a landmark, an app with a rail usually has a second one in its header, and two unnamed landmarks of the same role cannot be told apart in a screen reader's list.",
            },
            {
              kind: 'do',
              text: 'Reach for Responsive Nav when the layout has to work on a phone. It swaps Top Navigation for Mobile Navigation at 768px in CSS, so nobody writes a breakpoint of their own. In an App Shell with a Side Navigation, give the shell a Mobile Navigation instead and it does the same swap.',
            },
            {
              kind: 'do',
              text: 'Keep a label on every item, collapsed or not. A 40px square with its text hidden has no accessible name at all; collapsed, the label becomes the tooltip so it is there for everybody.',
            },
            {
              kind: 'do',
              text: 'Group pages into sections with headers. Collapsed, a header becomes the rule that keeps the groups apart once their names are gone.',
            },
            {
              kind: 'do',
              text: 'Mark the page somebody is on as selected. That is what aria-current is for, and a rail without it makes you work out where you are from the content.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Let the rail be resized from its seam when the app has room to give (
                  <Code>resizable</Code>). The handle is the shell's gap, the range is 192 to 400,
                  and a collapsed rail opens on the first pull rather than pretending 56 can be
                  resized.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Do not stack a Top Bar under a Top Navigation. Both are full-width strips, and the pair buys a second row of chrome and no information. A Top Bar belongs beside a Side Navigation.',
            },
            {
              kind: 'dont',
              text: 'Do not build navigation out of Tabs or a Menu. A set of links is a nav of anchors with a different accessibility contract: no tablist, no roving focus, and aria-current rather than aria-selected.',
            },
            {
              kind: 'dont',
              text: 'Do not narrow a Top Navigation to fit a phone. It keeps one shape on purpose — a responsive app swaps the component for Mobile Navigation rather than collapsing this one.',
            },
            {
              kind: 'dont',
              text: 'Do not put an action in a nav item. A row goes somewhere; something that acts on the page is a Button, and something that opens or folds is a disclosure.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/**
 * ResponsiveNav in a box a `fixed` phone bar stays inside: tall enough for
 * the 56px bar and its 8px inset, which is also room for the 56px top bar.
 */
function ResponsivePreview() {
  const [frame, setFrame] = useState<HTMLElement | null>(null)
  return (
    <NavDemo className="w-full">
      <div ref={setFrame} className="relative min-h-18 w-full transform-gpu">
        <ResponsiveNav
          aria-label="Main, responsive"
          logo={<Logo />}
          utilities={notifications}
          container={frame}
          pages={
            <>
              <NavItem href="/" selected>
                Home
              </NavItem>
              <NavItem href="/inbox">Inbox</NavItem>
              <NavItem href="/reports">Reports</NavItem>
            </>
          }
          sections={<RailSections />}
        />
      </div>
    </NavDemo>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            Every row is a real link or button, so Tab reaches each one and the browser handles the
            keys. The disclosures, overlays and the resize handle add the rest.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Moves to the next row. A disabled row is skipped.'],
              [
                'Enter',
                'Follows a link, or presses a button row: the collapse toggle, a group, the phone bar’s pill.',
              ],
              ['Space', 'Presses a button row. A link ignores it, as links do.'],
              [
                'Enter or Space on a group',
                'In an expanded rail, opens or folds the group in place. In a collapsed rail, opens its flyout beside the rail and moves focus into it.',
              ],
              [
                'Escape',
                'Closes a collapsed group’s flyout, or the phone sheet. The sheet hands focus back to its pill.',
              ],
              [
                'Tab in the phone sheet',
                'Stays inside it. The sheet is modal, and the page behind it is inert until it closes.',
              ],
              [
                'Left and right arrows',
                'On the resize handle, narrow or widen the rail by 8px, or 40px with Shift. Right arrow on a collapsed rail opens it at 192px; Left arrow does nothing there.',
              ],
              ['Home and End', 'On the resize handle, set the rail to its narrowest or widest.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Bar',
                <>
                  A <Code>{'<nav>'}</Code> landmark, named by its <Code>aria-label</Code>, which
                  every bar requires. ResponsiveNav gives both bars one name: the hidden one is{' '}
                  <Code>display: none</Code>, so only one landmark is ever exposed.
                </>,
              ],
              [
                'Current page',
                <>
                  <Code>selected</Code> sets <Code>aria-current="page"</Code>. A group hiding the
                  selected row draws the selected look on its own row without claiming the page.
                </>,
              ],
              [
                'Collapsed row',
                <>
                  Its label comes off the row and becomes its <Code>aria-label</Code>, when the
                  label is a string, and a tooltip on hover and focus.
                </>,
              ],
              [
                'Collapse toggle',
                <>
                  A button named Collapse or Expand, with <Code>aria-expanded</Code>.
                </>,
              ],
              [
                'Group',
                <>
                  Expanded, a disclosure button with <Code>aria-expanded</Code>. Collapsed, it opens
                  a dialog named by the group’s <Code>label</Code>.
                </>,
              ],
              [
                'Section header',
                'Plain text, not a heading, so group names stay out of the page outline. Collapsed, the rule that replaces it is hidden.',
              ],
              [
                'New indicator',
                'The dot is hidden from assistive technology, and the item’s name says it instead: “Inbox, new”, expanded or collapsed. The tooltip keeps the bare label.',
              ],
              [
                'Disabled row',
                <>
                  A disabled button takes the native attribute. A disabled link becomes a{' '}
                  <Code>{'<span>'}</Code> with <Code>aria-disabled</Code>, out of the tab order.
                </>,
              ],
              [
                'Phone bar',
                <>
                  The pill is a button with <Code>aria-haspopup="dialog"</Code> and{' '}
                  <Code>aria-expanded</Code>. Its sheet is a modal dialog named by the bar’s{' '}
                  <Code>aria-label</Code>.
                </>,
              ],
              [
                'Resize handle',
                <>
                  A focusable separator named “Resize” and the bar’s label, with its value, minimum
                  and maximum. It reads as “224 pixels”, or “Collapsed”.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live at the default navigation theme, <Code>canvas</Code>, where the nav tokens
            are these semantic ones: Background is <Code>surface-canvas</Code>, the hover fill{' '}
            <Code>surface-overlay-subtle</Code> and the selected fill{' '}
            <Code>surface-background-primary</Code>. Text needs 4.5:1, and the chevron, the dot and
            the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). The other 36 modes are held to the
            same pairs by <Code>nav-contrast.test.ts</Code>. A disabled row is exempt.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Label',
                foreground: 'content-primary',
                background: 'surface-canvas',
                against: 'A row’s label and icon on the bar.',
              },
              {
                part: 'Hovered label',
                foreground: 'content-primary',
                background: 'surface-overlay-subtle',
                against: 'Label on the hover fill, laid over the bar.',
              },
              {
                part: 'Selected label',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'Label on the selected fill. The phone bar’s pill is the same pair.',
              },
              {
                part: 'Section header',
                foreground: 'content-subtle',
                background: 'surface-canvas',
                against: 'Header text on the bar. It is 12px, so it owes 4.5:1.',
              },
              {
                part: 'Expand chevron',
                foreground: 'content-subtle',
                background: 'surface-overlay-subtle',
                against: 'The chevron on a hovered group row, its lowest ground.',
                minimum: 3,
              },
              {
                part: 'New indicator',
                foreground: 'decorative-pink-highlight',
                background: 'surface-canvas',
                against: 'The dot on the bar.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-canvas',
                against: 'Outer ring on the bar.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** The Nav family's page: NavItem, SideNav, TopNav, MobileNav and ResponsiveNav. */
export function NavPage() {
  return (
    <ComponentPage
      title="Nav"
      source="src/components/Nav"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <NavPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
