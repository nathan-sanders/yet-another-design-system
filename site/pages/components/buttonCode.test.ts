import { describe, expect, it } from 'vitest'

import { DEFAULTS, buttonCode } from './buttonCode'

describe('buttonCode', () => {
  it('leaves every default out', () => {
    expect(buttonCode(DEFAULTS)).toBe('<Button>Button</Button>')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      buttonCode({
        ...DEFAULTS,
        appearance: 'secondary',
        type: 'submit',
        disabled: true,
      }),
    ).toBe('<Button appearance="secondary" type="submit" disabled>Button</Button>')
  })

  it('drops type once an href makes it a link', () => {
    expect(buttonCode({ ...DEFAULTS, href: '/start', type: 'submit' })).toBe(
      '<Button href="/start">Button</Button>',
    )
  })

  it('self-closes an icon-only button and braces an awkward label', () => {
    expect(
      buttonCode({ ...DEFAULTS, children: '', startIcon: 'Plus', ariaLabel: 'Add "item"' }),
    ).toBe('<Button startIcon={Plus} aria-label={"Add \\"item\\""} />')
  })

  it('puts one attribute a line once it outgrows a line', () => {
    expect(
      buttonCode({
        ...DEFAULTS,
        appearance: 'destructive',
        size: 'large',
        startIcon: 'Download',
        endIcon: 'ChevronDown',
        children: 'Download report',
      }),
    ).toBe(`<Button
  appearance="destructive"
  size="large"
  startIcon={Download}
  endIcon={ChevronDown}
>
  Download report
</Button>`)
  })
})
