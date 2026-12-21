import { describe, expect, it } from 'vitest'

import { DIALOG_DEFAULTS, dialogCode } from './dialogCode'

const footer = `    <div className="flex justify-end gap-2">
      <Dialog.Close render={<Button appearance="secondary">Cancel</Button>} />
      <Dialog.Close render={<Button>Copy link</Button>} />
    </div>`

describe('dialogCode', () => {
  it('writes the whole composition and leaves every default out', () => {
    expect(dialogCode(DIALOG_DEFAULTS)).toBe(`<Dialog>
  <Dialog.Trigger render={<Button appearance="secondary">Share file</Button>} />
  <Dialog.Popup>
    <div className="flex items-center justify-between gap-2">
      <Dialog.Title>Share this file</Dialog.Title>
      <Dialog.Close />
    </div>
    <Dialog.Description>
      Anyone with the link can view it. You can revoke access at any time.
    </Dialog.Description>
${footer}
  </Dialog.Popup>
</Dialog>`)
  })

  it('writes the props a caller changed, each on its own part', () => {
    expect(
      dialogCode({
        ...DIALOG_DEFAULTS,
        modal: 'false',
        disablePointerDismissal: true,
        width: '480',
        headingLevel: '3',
        closeLabel: 'Close sharing',
      }),
    ).toBe(`<Dialog modal={false} disablePointerDismissal>
  <Dialog.Trigger render={<Button appearance="secondary">Share file</Button>} />
  <Dialog.Popup width={480}>
    <div className="flex items-center justify-between gap-2">
      <Dialog.Title headingLevel={3}>Share this file</Dialog.Title>
      <Dialog.Close label="Close sharing" />
    </div>
    <Dialog.Description>
      Anyone with the link can view it. You can revoke access at any time.
    </Dialog.Description>
${footer}
  </Dialog.Popup>
</Dialog>`)
  })

  it('writes trap-focus as a string and drops the header row without the ×', () => {
    const code = dialogCode({ ...DIALOG_DEFAULTS, modal: 'trap-focus', closeButton: false })
    expect(code).toContain('<Dialog modal="trap-focus">')
    expect(code).toContain('  <Dialog.Popup>\n    <Dialog.Title>Share this file</Dialog.Title>\n')
    expect(code).not.toContain('<Dialog.Close />')
  })

  it('leaves out a width that is empty, not a number, or the default', () => {
    for (const width of ['', 'wide', '600']) {
      expect(dialogCode({ ...DIALOG_DEFAULTS, width })).toBe(dialogCode(DIALOG_DEFAULTS))
    }
  })
})
