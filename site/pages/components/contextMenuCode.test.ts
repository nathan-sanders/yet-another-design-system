import { describe, expect, it } from 'vitest'

import { AREA_CLASSES, CONTEXT_MENU_DEFAULTS, contextMenuCode } from './contextMenuCode'

const TRIGGER = `  <ContextMenu.Trigger className="${AREA_CLASSES}">
    Right-click this area
  </ContextMenu.Trigger>`

const ROWS = `    <ContextMenu.Group>
      <ContextMenu.Item startIcon={Scissors}>Cut</ContextMenu.Item>
      <ContextMenu.Item startIcon={Copy}>Copy</ContextMenu.Item>
      <ContextMenu.Item startIcon={ClipboardPaste}>Paste</ContextMenu.Item>
    </ContextMenu.Group>
    <ContextMenu.Group>
      <ContextMenu.Item startIcon={Trash} destructive>Delete</ContextMenu.Item>
    </ContextMenu.Group>`

describe('contextMenuCode', () => {
  it('writes the whole composition and leaves every default out', () => {
    expect(contextMenuCode(CONTEXT_MENU_DEFAULTS)).toBe(`<ContextMenu>
${TRIGGER}
  <ContextMenu.Popup>
${ROWS}
  </ContextMenu.Popup>
</ContextMenu>`)
  })

  it('writes a side, the offsets and a label only when they are set', () => {
    expect(
      contextMenuCode({
        ...CONTEXT_MENU_DEFAULTS,
        side: 'right',
        sideOffset: '0',
        label: 'File actions',
        disabled: true,
      }),
    ).toBe(`<ContextMenu disabled>
${TRIGGER}
  <ContextMenu.Popup side="right" sideOffset={0} label="File actions">
${ROWS}
  </ContextMenu.Popup>
</ContextMenu>`)
  })

  it('leaves out an offset that is empty or not a number', () => {
    expect(contextMenuCode({ ...CONTEXT_MENU_DEFAULTS, alignOffset: 'x' })).toBe(
      contextMenuCode(CONTEXT_MENU_DEFAULTS),
    )
  })
})
