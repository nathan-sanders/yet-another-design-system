import { describe, expect, it } from 'vitest'

import { ACCORDION_DEFAULTS, accordionCode } from './accordionCode'

describe('accordionCode', () => {
  it('leaves every default out and writes the three items', () => {
    const code = accordionCode(ACCORDION_DEFAULTS)
    expect(code.split('\n')[0]).toBe('<Accordion>')
    expect(code).toContain('  <Accordion.Item value="shipping">')
    expect(code).toContain('    <Accordion.Trigger>How do returns work?</Accordion.Trigger>')
    expect(code.endsWith('</Accordion>')).toBe(true)
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(
      accordionCode({
        ...ACCORDION_DEFAULTS,
        headingLevel: '2',
        multiple: true,
        defaultValue: 'returns',
      }).split('\n')[0],
    ).toBe(`<Accordion headingLevel={2} multiple defaultValue={['returns']}>`)
  })

  it('breaks the opening tag once it outgrows a line', () => {
    const lines = accordionCode({
      container: false,
      headingLevel: '4',
      multiple: true,
      defaultValue: 'payment',
      disabled: true,
      hiddenUntilFound: true,
    }).split('\n')
    expect(lines.slice(0, 8)).toEqual([
      '<Accordion',
      '  container={false}',
      '  headingLevel={4}',
      '  multiple',
      "  defaultValue={['payment']}",
      '  disabled',
      '  hiddenUntilFound',
      '>',
    ])
  })
})
