import { describe, expect, it } from 'vitest'

import { MENU_DEFAULTS, menuCode } from './menuCode'

const ROWS = `    <Menu.Group>
      <Menu.Item startIcon={Pencil}>Rename</Menu.Item>
      <Menu.Item startIcon={Copy}>Duplicate</Menu.Item>
      <Menu.Item startIcon={FolderInput} disabled>Move to folder</Menu.Item>
    </Menu.Group>
    <Menu.Group>
      <Menu.Item startIcon={Archive}>Archive</Menu.Item>
      <Menu.Item startIcon={Trash} destructive>Delete</Menu.Item>
    </Menu.Group>`

const TRIGGER = `  <Menu.Trigger
    render={<Button appearance="secondary" endIcon={ChevronDown}>Actions</Button>}
  />`

describe('menuCode', () => {
  it('writes the whole composition and leaves every default out', () => {
    expect(menuCode(MENU_DEFAULTS)).toBe(`<Menu>
${TRIGGER}
  <Menu.Popup>
${ROWS}
  </Menu.Popup>
</Menu>`)
  })

  it('puts the root’s props on Menu and the positioning on Menu.Popup', () => {
    expect(menuCode({ ...MENU_DEFAULTS, modal: false, side: 'top', align: 'end', sideOffset: '8' }))
      .toBe(`<Menu modal={false}>
${TRIGGER}
  <Menu.Popup side="top" align="end" sideOffset={8}>
${ROWS}
  </Menu.Popup>
</Menu>`)
  })

  it('leaves out a number that is empty, not a number, or the default', () => {
    expect(menuCode({ ...MENU_DEFAULTS, sideOffset: '', alignOffset: 'x' })).toBe(
      menuCode(MENU_DEFAULTS),
    )
  })

  it('opens every popup with a Menu.Group', () => {
    expect(menuCode(MENU_DEFAULTS)).toMatch(/<Menu\.Popup>\n\s*<Menu\.Group>/)
  })
})
