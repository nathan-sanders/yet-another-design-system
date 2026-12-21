import { useState, type ReactNode } from 'react'
import {
  Bell,
  ChartNoAxesColumn,
  CircleHelp,
  Folder,
  House,
  Inbox,
  Search,
  Sparkles,
  Users,
} from 'lucide-react'

import { AppShellContext } from '../../../src/components/AppShell/context'
import { Avatar } from '../../../src/components/Avatar'
import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import { Kbd } from '../../../src/components/Kbd'
import { NavItem, SideNav } from '../../../src/components/Nav'
import { Logo } from '../../../src/components/Nav/story-logo'
import { cn } from '../../../src/lib/cn'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  type PropRow,
} from '../../docs/Playground'
import {
  BOTTOM,
  CHILDREN,
  LOGO,
  NAV_DEFAULTS,
  NONE,
  TOP,
  UTILITIES,
  navCode,
  type NavValues,
} from './navCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * A nav preview on a docs page. Two things the site would otherwise leak into
 * it: the site's own `AppShell`, whose context every bar reads for its
 * `floating` and `docked` defaults (and which turns a `MobileNav` into a
 * `md:hidden` flex child), and real navigation, since the sample rows are
 * links to pages this site does not have. A click on a link is stopped in the
 * capture phase, so the bars' own handlers (a flyout or sheet closing as you
 * pick a row) still run.
 */
export function NavDemo({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <AppShellContext.Provider value={null}>
      <div
        // Caps the demo at the preview's width, so a child's max-w-full has
        // something to resolve against on a phone.
        className={cn('max-w-full', className)}
        onClickCapture={(event) => {
          if (event.target instanceof Element && event.target.closest('a[href]')) {
            event.preventDefault()
          }
        }}
      >
        {children}
      </div>
    </AppShellContext.Provider>
  )
}

/** `SECTIONS_CODE`, drawn. */
export function RailSections() {
  return (
    <>
      <SideNav.Section header="Workspace">
        <NavItem href="/" startIcon={House} selected>
          Home
        </NavItem>
        <NavItem href="/inbox" startIcon={Inbox} end={<Badge>3</Badge>}>
          Inbox
        </NavItem>
        <NavItem href="/reports" startIcon={ChartNoAxesColumn}>
          Reports
        </NavItem>
      </SideNav.Section>
      <SideNav.Section header="Projects">
        <SideNav.Group label="Atlas" startIcon={Folder} defaultOpen>
          <NavItem href="/atlas">Overview</NavItem>
          <NavItem href="/atlas/tasks">Tasks</NavItem>
        </SideNav.Group>
        <NavItem href="/team" startIcon={Users}>
          Team
        </NavItem>
      </SideNav.Section>
    </>
  )
}

/** `FLAT_CODE`, drawn. */
function RailFlat() {
  return (
    <>
      <NavItem href="/" startIcon={House} selected>
        Home
      </NavItem>
      <NavItem href="/inbox" startIcon={Inbox}>
        Inbox
      </NavItem>
    </>
  )
}

/** `UTILITIES_CODE`, drawn. */
export function RailUtilities() {
  return (
    <>
      <NavItem href="/help" startIcon={CircleHelp}>
        Help
      </NavItem>
      <NavItem href="/notifications" startIcon={Bell} newIndicator>
        Notifications
      </NavItem>
      <NavItem href="/account" start={<Avatar name="Alex Kim" size="x-small" surface="nav" />}>
        Alex Kim
      </NavItem>
    </>
  )
}

/**
 * The rail the playground's values describe, in a box with a height for its
 * `h-full` to fill. `key` remounts it when a `default…` prop changes, since an
 * uncontrolled rail reads those once.
 */
export function Rail({ values, className }: { values: NavValues; className?: string }) {
  const defaultWidth = typedNumber(values.defaultWidth)
  const minWidth = typedNumber(values.minWidth)
  const maxWidth = typedNumber(values.maxWidth)
  return (
    <NavDemo className={cn('h-120', className)}>
      <SideNav
        key={`${values.defaultCollapsed}-${defaultWidth}`}
        aria-label={values.ariaLabel}
        logo={values.logo !== NONE ? <Logo /> : undefined}
        top={
          values.top !== NONE ? (
            <NavItem startIcon={Search} end={<Kbd keys="mod+k" />}>
              Search
            </NavItem>
          ) : undefined
        }
        bottom={
          values.bottom !== NONE ? (
            <NavItem href="/whats-new" startIcon={Sparkles}>
              What’s new
            </NavItem>
          ) : undefined
        }
        utilities={values.utilities !== NONE ? <RailUtilities /> : undefined}
        defaultCollapsed={values.defaultCollapsed}
        floating={values.floating}
        resizable={values.resizable}
        defaultWidth={defaultWidth}
        minWidth={minWidth}
        maxWidth={maxWidth}
      >
        {values.children === 'sections' ? <RailSections /> : <RailFlat />}
      </SideNav>
    </NavDemo>
  )
}

/**
 * The Properties tab: a live SideNav, the code for it, and a table of every
 * prop a reader sets with a control that sets it. SideNav is the family's
 * main bar; the note says where the other parts' props are.
 */
export function NavPlayground() {
  const [values, setValues] = useState(NAV_DEFAULTS)
  const set =
    <K extends keyof NavValues>(key: K) =>
    (value: NavValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const slot = (key: 'logo' | 'top' | 'bottom' | 'utilities', choice: string) => (
    <ChoiceControl label={key} value={values[key]} options={[NONE, choice]} onChange={set(key)} />
  )

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: (
        <>
          The pages: <Code>SideNav.Section</Code>s and <Code>SideNav.Group</Code>s, or bare{' '}
          <Code>NavItem</Code>s.
        </>
      ),
      control: (
        <ChoiceControl
          label="children"
          value={values.children}
          options={CHILDREN}
          onChange={set('children')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Names the landmark. Required: a page with a rail almost always has a second nav in its header.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'logo',
      type: 'ReactNode',
      description: 'The brand mark, in the 40px square at the top of the rail.',
      control: slot('logo', LOGO),
    },
    {
      name: 'top',
      type: 'ReactNode',
      description: 'Rows directly under the header. Several rows stack with no gap between them.',
      control: slot('top', TOP),
    },
    {
      name: 'bottom',
      type: 'ReactNode',
      description: 'Rows directly above the utilities, stacked like top.',
      control: slot('bottom', BOTTOM),
    },
    {
      name: 'utilities',
      type: 'ReactNode',
      description: (
        <>
          The rows pinned to the bottom: help, notifications, the account. They default to{' '}
          <Code>size="small"</Code>.
        </>
      ),
      control: slot('utilities', UTILITIES),
    },
    {
      name: 'defaultCollapsed',
      type: 'boolean',
      description:
        'Starts as the 56px icon rail, where every label becomes a tooltip. The toggle in the header switches it.',
      control: (
        <ToggleControl
          label="defaultCollapsed"
          checked={values.defaultCollapsed}
          onChange={set('defaultCollapsed')}
        />
      ),
    },
    {
      name: 'floating',
      type: 'boolean',
      description:
        'Adds the drop shadow, and nothing else. Defaults to false; inside an AppShell the shell decides.',
      control: (
        <ToggleControl label="floating" checked={values.floating} onChange={set('floating')} />
      ),
    },
    {
      name: 'resizable',
      type: 'boolean',
      description: 'Draws a ResizeHandle on the right edge. Resizing a collapsed rail expands it.',
      control: (
        <ToggleControl label="resizable" checked={values.resizable} onChange={set('resizable')} />
      ),
    },
    {
      name: 'defaultWidth',
      type: 'number',
      description: (
        <>
          The starting expanded width, when <Code>width</Code> is not controlled. Defaults to 224.
        </>
      ),
      control: (
        <TextControl
          label="defaultWidth"
          value={values.defaultWidth}
          onChange={set('defaultWidth')}
          numeric
        />
      ),
    },
    {
      name: 'minWidth',
      type: 'number',
      description: 'The narrowest the expanded rail can be made. Defaults to 192.',
      control: (
        <TextControl label="minWidth" value={values.minWidth} onChange={set('minWidth')} numeric />
      ),
    },
    {
      name: 'maxWidth',
      type: 'number',
      description: 'The widest. Defaults to 400.',
      control: (
        <TextControl label="maxWidth" value={values.maxWidth} onChange={set('maxWidth')} numeric />
      ),
    },
  ]

  return (
    <Playground
      preview={<Rail values={values} />}
      code={navCode(values)}
      rows={rows}
      nameWidth={160}
      typeWidth={120}
      note={
        <>
          Hold the state yourself with <Code>collapsed</Code> and <Code>onCollapsedChange</Code>,
          and <Code>width</Code> and <Code>onWidthChange</Code>. Every other <Code>{'<nav>'}</Code>{' '}
          attribute passes through, including <Code>className</Code> and <Code>ref</Code>. The rows,
          sections and groups, and the other three bars, take props of their own: they are listed
          under Parts on the Overview.
        </>
      }
    />
  )
}
