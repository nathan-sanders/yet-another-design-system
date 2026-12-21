import { jsxElement } from '../../docs/jsxCode'

/**
 * The AppShell playground's state and the code it writes, as plain data so
 * `appShellCode.test.ts` can check it without a browser.
 */
export const PAGES = ['contained', 'floating'] as const
export const NAVIGATIONS = ['side', 'top'] as const

export interface AppShellValues {
  page: (typeof PAGES)[number]
  navigation: (typeof NAVIGATIONS)[number]
  frame: boolean
}

export const APP_SHELL_DEFAULTS: AppShellValues = {
  page: 'contained',
  navigation: 'side',
  frame: true,
}

/** The rail every side-navigation example draws: two rows, the first selected. */
const SIDE_NAV = `<SideNav aria-label="Main">
  <NavItem href="/" startIcon={House} selected>
    Dashboard
  </NavItem>
  <NavItem href="/inbox" startIcon={Inbox}>
    Inbox
  </NavItem>
</SideNav>`

/** The bar a top-navigation shell draws instead: the pages, and no TopBar under it. */
const TOP_NAV = `<TopNav aria-label="Main">
  <NavItem href="/" selected>
    Dashboard
  </NavItem>
  <NavItem href="/inbox">Inbox</NavItem>
</TopNav>`

/** The page itself: one `<h1>`, then the blocks. */
const CONTENT = `<AppShell.Content>
  <Heading level={1} size="xl">
    Dashboard
  </Heading>
  <Card>
    <Text>Revenue</Text>
  </Card>
</AppShell.Content>`

const TOP_BAR = `<TopBar
  end={<Button appearance="ghost" startIcon={Bell} aria-label="Notifications" />}
/>`

const indent = (code: string, by = 2) =>
  code
    .split('\n')
    .map((line) => ' '.repeat(by) + line)
    .join('\n')

/**
 * The whole composition for what the preview shows, with the shell's
 * defaults left out. A side shell is a rail, then a Page holding a TopBar and
 * the Content; a top shell is a TopNav, then a Page holding the Content alone,
 * since two full-width bars don't stack.
 */
export function appShellCode(values: AppShellValues) {
  const open = jsxElement('AppShell', [
    values.page !== APP_SHELL_DEFAULTS.page && `page="${values.page}"`,
    values.navigation !== APP_SHELL_DEFAULTS.navigation && `navigation="${values.navigation}"`,
    !values.frame && 'frame={false}',
  ]).replace(/\s*\/>$/, '>')

  const side = values.navigation === 'side'
  const page = ['<AppShell.Page>', ...(side ? [indent(TOP_BAR)] : []), indent(CONTENT)].join('\n')

  return [
    open,
    indent(side ? SIDE_NAV : TOP_NAV),
    indent(page),
    indent('</AppShell.Page>'),
    '</AppShell>',
  ].join('\n')
}
