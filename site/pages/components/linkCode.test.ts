import { describe, expect, it } from 'vitest'

import { LINK_DEFAULTS, NONE, linkCode } from './linkCode'

describe('linkCode', () => {
  it('writes the standalone link the playground starts with', () => {
    expect(linkCode(LINK_DEFAULTS)).toBe('<Link href="/docs" size="base">Documentation</Link>')
  })

  it('leaves size out when the link inherits it', () => {
    expect(linkCode({ ...LINK_DEFAULTS, size: NONE })).toBe(
      '<Link href="/docs">Documentation</Link>',
    )
  })

  it('writes newTabLabel only on an external link, and only when it changed', () => {
    expect(linkCode({ ...LINK_DEFAULTS, newTabLabel: '(new tab)' })).toBe(
      '<Link href="/docs" size="base">Documentation</Link>',
    )
    expect(
      linkCode({
        ...LINK_DEFAULTS,
        href: 'https://github.com',
        children: 'GitHub repo',
        external: true,
        newTabLabel: '(new tab)',
      }),
    ).toBe(`<Link
  href="https://github.com"
  size="base"
  external
  newTabLabel="(new tab)"
>
  GitHub repo
</Link>`)
  })

  it('writes disabled and braces an awkward label', () => {
    expect(linkCode({ ...LINK_DEFAULTS, children: 'a < b', disabled: true })).toBe(
      '<Link href="/docs" size="base" disabled>{"a < b"}</Link>',
    )
  })
})
