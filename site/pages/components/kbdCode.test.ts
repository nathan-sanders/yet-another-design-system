import { describe, expect, it } from 'vitest'

import { KBD_DEFAULTS, kbdCode } from './kbdCode'

describe('kbdCode', () => {
  it('always writes keys, since it is required', () => {
    expect(kbdCode(KBD_DEFAULTS)).toBe('<Kbd keys="mod+k" />')
  })

  it('writes a label only when one is typed', () => {
    expect(kbdCode({ keys: 'mod+shift+p', label: 'Command palette' })).toBe(
      '<Kbd keys="mod+shift+p" label="Command palette" />',
    )
  })

  it('braces a value that would need escaping', () => {
    expect(kbdCode({ keys: 'shift+"', label: '' })).toBe('<Kbd keys={"shift+\\""} />')
  })
})
