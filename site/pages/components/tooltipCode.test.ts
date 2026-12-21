import { describe, expect, it } from 'vitest'

import { TOOLTIP_DEFAULTS, tooltipCode } from './tooltipCode'
import { jsxBlock } from '../../docs/jsxCode'

describe('tooltipCode', () => {
  it('writes the label and the trigger, and leaves every default out', () => {
    expect(tooltipCode(TOOLTIP_DEFAULTS)).toBe(`<Tooltip label="Copy link">
  <Button appearance="secondary" startIcon={Link}>Copy link</Button>
</Tooltip>`)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(tooltipCode({ ...TOOLTIP_DEFAULTS, side: 'bottom', delay: '0', disabled: true }))
      .toBe(`<Tooltip label="Copy link" side="bottom" delay={0} disabled>
  <Button appearance="secondary" startIcon={Link}>Copy link</Button>
</Tooltip>`)
  })

  it('leaves out a number that is empty, not a number, or the default', () => {
    expect(
      tooltipCode({ ...TOOLTIP_DEFAULTS, sideOffset: '', delay: 'soon', closeDelay: '0' }),
    ).toBe(tooltipCode(TOOLTIP_DEFAULTS))
  })

  it('puts one attribute a line once the opening tag outgrows a line', () => {
    expect(
      tooltipCode({
        ...TOOLTIP_DEFAULTS,
        label: 'Copies the share link to your clipboard',
        side: 'right',
        align: 'start',
        sideOffset: '8',
      }),
    ).toBe(`<Tooltip
  label="Copies the share link to your clipboard"
  side="right"
  align="start"
  sideOffset={8}
>
  <Button appearance="secondary" startIcon={Link}>Copy link</Button>
</Tooltip>`)
  })
})

describe('jsxBlock', () => {
  it('indents children that span lines', () => {
    expect(jsxBlock('Root', [], '<A>\n  <B />\n</A>')).toBe(
      '<Root>\n  <A>\n    <B />\n  </A>\n</Root>',
    )
  })
})
