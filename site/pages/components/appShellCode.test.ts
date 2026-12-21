import { describe, expect, it } from 'vitest'

import { APP_SHELL_DEFAULTS, appShellCode } from './appShellCode'

describe('appShellCode', () => {
  it('leaves every default out, and puts a TopBar in a side shell', () => {
    const code = appShellCode(APP_SHELL_DEFAULTS)
    expect(code.split('\n')[0]).toBe('<AppShell>')
    expect(code).toContain('  <SideNav aria-label="Main">')
    expect(code).toContain('    <TopBar')
    expect(code.endsWith('  </AppShell.Page>\n</AppShell>')).toBe(true)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    const code = appShellCode({ page: 'floating', navigation: 'top', frame: false })
    expect(code.split('\n')[0]).toBe('<AppShell page="floating" navigation="top" frame={false}>')
  })

  it('draws a TopNav and no TopBar in a top shell', () => {
    const code = appShellCode({ ...APP_SHELL_DEFAULTS, navigation: 'top' })
    expect(code).toContain('  <TopNav aria-label="Main">')
    expect(code).not.toContain('TopBar')
    expect(code).not.toContain('SideNav')
  })

  it('writes the whole composition, indented', () => {
    expect(appShellCode({ ...APP_SHELL_DEFAULTS, frame: false })).toBe(`<AppShell frame={false}>
  <SideNav aria-label="Main">
    <NavItem href="/" startIcon={House} selected>
      Dashboard
    </NavItem>
    <NavItem href="/inbox" startIcon={Inbox}>
      Inbox
    </NavItem>
  </SideNav>
  <AppShell.Page>
    <TopBar
      end={<Button appearance="ghost" startIcon={Bell} aria-label="Notifications" />}
    />
    <AppShell.Content>
      <Heading level={1} size="xl">
        Dashboard
      </Heading>
      <Card>
        <Text>Revenue</Text>
      </Card>
    </AppShell.Content>
  </AppShell.Page>
</AppShell>`)
  })
})
