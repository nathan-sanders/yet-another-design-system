import { describe, expect, it } from 'vitest'

import { DRAWER_DEFAULTS, FILTERS_BODY_CODE, drawerCode } from './drawerCode'

/** The body, indented as it sits two levels in. */
const body = FILTERS_BODY_CODE.replace(/\n/g, '\n    ')

describe('drawerCode', () => {
  it('writes the whole composition and leaves every default out', () => {
    expect(drawerCode(DRAWER_DEFAULTS)).toBe(`<Drawer>
  <Drawer.Trigger
    render={<Button appearance="secondary" startIcon={ListFilter}>Filters</Button>}
  />
  <Drawer.Popup>
    <Drawer.Header>Filters</Drawer.Header>
    ${body}
  </Drawer.Popup>
</Drawer>`)
  })

  it('writes the props a caller changed, on the part they belong to', () => {
    const code = drawerCode({
      ...DRAWER_DEFAULTS,
      side: 'left',
      modal: false,
      disablePointerDismissal: true,
      width: '480',
      closeButton: false,
    })
    expect(code.split('\n')[0]).toBe('<Drawer side="left" modal={false} disablePointerDismissal>')
    expect(code).toContain('\n  <Drawer.Popup width={480}>\n')
    expect(code).toContain('\n    <Drawer.Header closeButton={false}>Filters</Drawer.Header>\n')
  })

  it('leaves out a width that is empty, not a number, or the default', () => {
    for (const width of ['', 'wide', '384']) {
      expect(drawerCode({ ...DRAWER_DEFAULTS, width })).toBe(drawerCode(DRAWER_DEFAULTS))
    }
  })
})
