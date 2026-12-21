import { describe, expect, it } from 'vitest'

import { BENTO_DEFAULTS, bentoGridCode } from './bentoGridCode'

describe('bentoGridCode', () => {
  it('leaves both defaults out', () => {
    const lines = bentoGridCode(BENTO_DEFAULTS).split('\n')
    expect(lines[0]).toBe('<BentoGrid>')
    expect(lines[1]).toBe('  <BentoGrid.Cell colSpan={2} rowSpan={2}>')
    expect(lines.at(-1)).toBe('</BentoGrid>')
  })

  it('writes columns as a number and gap as a string', () => {
    expect(bentoGridCode({ columns: '3', gap: 'tight' }).split('\n')[0]).toBe(
      '<BentoGrid columns={3} gap="tight">',
    )
  })
})
