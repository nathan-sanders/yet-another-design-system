import { describe, expect, it } from 'vitest'

import { DETAILS_BODY_CODE, PANEL_DEFAULTS, pageCode, panelCode } from './panelCode'

const indent = (code: string, by: string) => code.replace(/\n/g, `\n${by}`)

describe('panelCode', () => {
  it('writes the shell, the page and the panel, and leaves every default out', () => {
    expect(panelCode(PANEL_DEFAULTS)).toBe(`const [open, setOpen] = useState(false)

<AppShell>
  ${indent(pageCode('Details'), '  ')}
  <Panel aria-label="Details" open={open} onOpenChange={setOpen}>
    <Panel.Header icon={Info}>Details</Panel.Header>
    ${indent(DETAILS_BODY_CODE, '    ')}
  </Panel>
</AppShell>`)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    const code = panelCode({
      ...PANEL_DEFAULTS,
      open: true,
      resizable: true,
      floating: true,
      headingLevel: '3',
      closeButton: false,
    })
    expect(code.split('\n')[0]).toBe('const [open, setOpen] = useState(true)')
    expect(code).toContain(`  <Panel
    aria-label="Details"
    open={open}
    onOpenChange={setOpen}
    resizable
    floating
    headingLevel={3}
  >`)
    expect(code).toContain('<Panel.Header icon={Info} closeButton={false}>Details</Panel.Header>')
  })

  it('puts a left panel before the page, where it lands', () => {
    const code = panelCode({ ...PANEL_DEFAULTS, side: 'left' })
    expect(code.indexOf('<Panel ')).toBeLessThan(code.indexOf('<AppShell.Page>'))
    expect(code).toContain('side="left"')
  })

  it('names the toggle after the panel', () => {
    expect(panelCode({ ...PANEL_DEFAULTS, ariaLabel: 'Chat' })).toContain('aria-label="Chat"\n')
  })
})
