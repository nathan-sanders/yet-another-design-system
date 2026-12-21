import { describe, expect, it } from 'vitest'

import { FUNNEL_CODE, SANKEY_DEFAULTS, SPLIT, sankeyCode } from './sankeyCode'

describe('sankeyCode', () => {
  it('writes the required props for the defaults', () => {
    expect(sankeyCode(SANKEY_DEFAULTS)).toBe(`<Sankey
  nodes={nodes}
  flows={flows}
  label="Signups by acquisition path"
/>`)
  })

  it('writes the changes, and leaves out the default height', () => {
    const code = sankeyCode({ ...SANKEY_DEFAULTS, data: 'split', height: '440', legend: 'false' })
    expect(code).toContain('  nodes={splitNodes}\n  flows={splitFlows}')
    expect(code).toContain('  height={440}\n  legend={false}')
    expect(sankeyCode({ ...SANKEY_DEFAULTS, height: '320' })).not.toContain('height=')
  })

  it('names flows by node key', () => {
    expect(FUNNEL_CODE).toContain('  { source: "search", target: "trial", value: 3200 },')
  })

  it('splits the funnel past the twelve categorical colors', () => {
    expect(SPLIT.nodes).toHaveLength(13)
  })
})
