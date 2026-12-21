import { describe, expect, it } from 'vitest'

import { POPOVER_DEFAULTS, modalValue, popoverCode } from './popoverCode'

const TRIGGER = '  <Popover.Trigger render={<Button appearance="secondary">Share file</Button>} />'

const CONTENT = `    <div className="flex items-center justify-between gap-2">
      <Popover.Title>Share this file</Popover.Title>
      <Popover.Close />
    </div>
    <Popover.Description>
      Anyone with the link can view it. You can revoke access at any time.
    </Popover.Description>
    <div className="flex justify-end gap-2">
      <Popover.Close render={<Button appearance="secondary">Cancel</Button>} />
      <Popover.Close render={<Button>Copy link</Button>} />
    </div>`

describe('popoverCode', () => {
  it('writes the whole composition and leaves every default out', () => {
    expect(popoverCode(POPOVER_DEFAULTS)).toBe(`<Popover>
${TRIGGER}
  <Popover.Popup>
${CONTENT}
  </Popover.Popup>
</Popover>`)
  })

  it('writes the props a caller changed, root on Popover and the rest on the popup', () => {
    expect(popoverCode({ ...POPOVER_DEFAULTS, modal: 'trap-focus', width: '240', side: 'top' }))
      .toBe(`<Popover modal="trap-focus">
${TRIGGER}
  <Popover.Popup width={240} side="top">
${CONTENT}
  </Popover.Popup>
</Popover>`)
  })

  it('writes modal as a bare attribute when it is true', () => {
    expect(popoverCode({ ...POPOVER_DEFAULTS, modal: 'true' })).toMatch(/^<Popover modal>/)
  })

  it('leaves out a number that is empty, not a number, or the default', () => {
    expect(popoverCode({ ...POPOVER_DEFAULTS, width: '', sideOffset: 'x', alignOffset: '0' })).toBe(
      popoverCode(POPOVER_DEFAULTS),
    )
  })

  it('breaks the popup’s tag once it outgrows a line', () => {
    expect(
      popoverCode({
        ...POPOVER_DEFAULTS,
        side: 'inline-end',
        align: 'center',
        sideOffset: '12',
        label: 'Share settings',
      }),
    ).toContain(`  <Popover.Popup
    side="inline-end"
    align="center"
    sideOffset={12}
    label="Share settings"
  >`)
  })
})

describe('modalValue', () => {
  it('turns the control’s strings into what the root takes', () => {
    expect([modalValue('false'), modalValue('true'), modalValue('trap-focus')]).toEqual([
      false,
      true,
      'trap-focus',
    ])
  })
})
