import { describe, expect, it } from 'vitest'

import { BANNER_DEFAULTS, bannerCode } from './bannerCode'

describe('bannerCode', () => {
  it('writes the title and description, and leaves every default out, past 72 a line each', () => {
    expect(bannerCode(BANNER_DEFAULTS)).toBe(`<Banner
  title="New feature available"
>
  Try the new dashboard layout in Settings.
</Banner>`)
  })

  it('self-closes a title-only banner', () => {
    expect(bannerCode({ ...BANNER_DEFAULTS, children: '', title: 'Saved' })).toBe(
      '<Banner title="Saved" />',
    )
  })

  it('writes the props a caller changed, one a line once it outgrows a line', () => {
    expect(
      bannerCode({
        ...BANNER_DEFAULTS,
        type: 'danger',
        title: 'Payment failed',
        children: 'We could not process your last payment.',
        action: 'Retry',
        dismissable: true,
      }),
    ).toBe(`<Banner
  type="danger"
  title="Payment failed"
  action={<Button appearance="overlay" size="small">Retry</Button>}
  onDismiss={() => setOpen(false)}
>
  We could not process your last payment.
</Banner>`)
  })

  it('writes dismissLabel only beside onDismiss, and only when it changed', () => {
    expect(
      bannerCode({ ...BANNER_DEFAULTS, children: '', title: 'Hi', dismissLabel: 'Close' }),
    ).toBe('<Banner title="Hi" />')
    expect(
      bannerCode({
        ...BANNER_DEFAULTS,
        children: '',
        title: 'Hi',
        dismissable: true,
        dismissLabel: 'Close',
      }),
    ).toBe(`<Banner
  title="Hi"
  onDismiss={() => setOpen(false)}
  dismissLabel="Close"
/>`)
  })
})
