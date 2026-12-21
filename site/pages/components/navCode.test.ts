import { describe, expect, it } from 'vitest'

import { NAV_DEFAULTS, NONE, navCode } from './navCode'

describe('navCode', () => {
  it('writes the label, the default slots and the sections, and nothing else', () => {
    const code = navCode(NAV_DEFAULTS)
    expect(
      code.startsWith('<SideNav\n  aria-label="Main"\n  logo={<Logo />}\n  utilities={<>'),
    ).toBe(true)
    expect(code).toContain('\n>\n  <SideNav.Section header="Workspace">\n')
    expect(code).toContain('\n    <NavItem href="/" startIcon={House} selected>Home</NavItem>\n')
    expect(code.endsWith('  </SideNav.Section>\n</SideNav>')).toBe(true)
    expect(code).not.toMatch(/defaultCollapsed|floating|resizable|Width/)
  })

  it('keeps a multi-line slot indented under its attribute', () => {
    expect(navCode(NAV_DEFAULTS)).toContain(`  utilities={<>
    <NavItem href="/help" startIcon={CircleHelp}>Help</NavItem>`)
  })

  it('writes a flat rail with no slots', () => {
    expect(navCode({ ...NAV_DEFAULTS, children: 'flat', logo: NONE, utilities: NONE })).toBe(
      `<SideNav
  aria-label="Main"
>
  <NavItem href="/" startIcon={House} selected>Home</NavItem>
  <NavItem href="/inbox" startIcon={Inbox}>Inbox</NavItem>
</SideNav>`,
    )
  })

  it('writes the booleans and the widths that differ, in table order', () => {
    const code = navCode({
      ...NAV_DEFAULTS,
      logo: NONE,
      utilities: NONE,
      defaultCollapsed: true,
      floating: true,
      resizable: true,
      defaultWidth: '260',
      minWidth: '192',
      maxWidth: '',
    })
    expect(code.split('\n>')[0]).toBe(`<SideNav
  aria-label="Main"
  defaultCollapsed
  floating
  resizable
  defaultWidth={260}`)
  })

  it('braces an awkward label', () => {
    expect(navCode({ ...NAV_DEFAULTS, ariaLabel: 'The "main" rail' })).toContain(
      'aria-label={"The \\"main\\" rail"}',
    )
  })
})
