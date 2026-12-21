import { useState } from 'react'
import { Bell, House, Inbox } from 'lucide-react'

import { AppShell } from '../../../src/components/AppShell'
import { Button } from '../../../src/components/Button'
import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { NavItem, SideNav, TopNav } from '../../../src/components/Nav'
import { Heading, Text } from '../../../src/components/Text'
import { TopBar } from '../../../src/components/TopBar'
import {
  ChoiceControl,
  Playground,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  APP_SHELL_DEFAULTS,
  NAVIGATIONS,
  PAGES,
  appShellCode,
  type AppShellValues,
} from './appShellCode'

/**
 * A small shell, as `appShellCode` writes it: the real AppShell, held to 320
 * tall rather than the viewport.
 *
 * It is drawn `inert`, a picture of the layout rather than a working one.
 * `AppShell.Content` is a `<main>` and the rail a `<nav>` named Main, and this
 * page already has both: a live copy would put a second main landmark inside
 * the site's own. Inert takes it out of the tab order and the accessibility
 * tree, and the layout is what the preview is for.
 */
export function MiniShell({ page, navigation, frame }: AppShellValues) {
  const side = navigation === 'side'
  return (
    <div inert className="w-full">
      <AppShell page={page} navigation={navigation} frame={frame} className="h-80">
        {side ? (
          <SideNav aria-label="Main">
            <NavItem href="/" startIcon={House} selected>
              Dashboard
            </NavItem>
            <NavItem href="/inbox" startIcon={Inbox}>
              Inbox
            </NavItem>
          </SideNav>
        ) : (
          <TopNav aria-label="Main">
            <NavItem href="/" selected>
              Dashboard
            </NavItem>
            <NavItem href="/inbox">Inbox</NavItem>
          </TopNav>
        )}
        <AppShell.Page>
          {side && (
            <TopBar
              end={<Button appearance="ghost" startIcon={Bell} aria-label="Notifications" />}
            />
          )}
          <AppShell.Content>
            <Heading level={1} size="xl">
              Dashboard
            </Heading>
            <Card>
              <Text>Revenue</Text>
            </Card>
          </AppShell.Content>
        </AppShell.Page>
      </AppShell>
    </div>
  )
}

/**
 * The Properties tab: a small live shell, the code for it, and a table of
 * every prop with a control that sets it.
 */
export function AppShellPlayground() {
  const [values, setValues] = useState(APP_SHELL_DEFAULTS)
  const set =
    <K extends keyof AppShellValues>(key: K) =>
    (value: AppShellValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: (
        <>
          The nav and the page: a <Code>SideNav</Code> or <Code>TopNav</Code>, then an{' '}
          <Code>AppShell.Page</Code>. A <Code>MobileNav</Code> after the page takes over below 768,
          and a <Code>Panel</Code> after it sits beside the page.
        </>
      ),
      control: <Text color="subtle">Set by navigation</Text>,
    },
    {
      name: 'page',
      type: union(PAGES),
      description:
        'How AppShell.Page is drawn. Defaults to contained: the blocks sit in a bordered panel and the nav is flush. Floating puts them on the canvas and lifts the nav on its shadow.',
      control: (
        <ChoiceControl
          label="page"
          value={values.page}
          options={PAGES}
          onChange={set('page')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'navigation',
      type: union(NAVIGATIONS),
      description:
        'Where the nav is. Defaults to side, a rail beside the page; top lays the frame out as a column with the bar above it.',
      control: (
        <ChoiceControl
          label="navigation"
          value={values.navigation}
          options={NAVIGATIONS}
          onChange={set('navigation')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'frame',
      type: 'boolean',
      description:
        'The 8px of padding around everything and gap between the nav and the page. Defaults to true. Off, the nav is docked to the window edge with square corners and no shadow.',
      control: <ToggleControl label="frame" checked={values.frame} onChange={set('frame')} />,
    },
  ]

  return (
    <Playground
      preview={<MiniShell {...values} />}
      code={appShellCode(values)}
      rows={rows}
      nameWidth={124}
      note={
        <>
          Every other <Code>{'<div>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>. <Code>AppShell.Page</Code> and{' '}
          <Code>AppShell.Content</Code> take only <Code>children</Code>, <Code>className</Code> and
          their element’s attributes; they read <Code>page</Code> and <Code>frame</Code> from the
          shell. The nav’s own props are on the Nav page, the bar’s on TopBar’s.
        </>
      }
    />
  )
}
