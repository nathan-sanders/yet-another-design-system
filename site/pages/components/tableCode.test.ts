import { describe, expect, it } from 'vitest'

import { COLUMNS_CODE, TABLE_DEFAULTS, tableCode } from './tableCode'

const element = (code: string) => code.slice(COLUMNS_CODE.length + 2)

describe('tableCode', () => {
  it('writes the columns, then the four required props and nothing else', () => {
    const code = tableCode(TABLE_DEFAULTS)
    expect(code.startsWith(COLUMNS_CODE)).toBe(true)
    expect(element(code)).toBe('<Table label="Team" columns={columns} data={team} idKey="id" />')
  })

  it('breaks to one attribute a line once a prop is added', () => {
    expect(element(tableCode({ ...TABLE_DEFAULTS, density: 'compact', isStriped: true })))
      .toBe(`<Table
  label="Team"
  columns={columns}
  data={team}
  idKey="id"
  density="compact"
  isStriped
/>`)
  })

  it('names the rows once selection or expansion is on, and indents the panel', () => {
    const code = element(tableCode({ ...TABLE_DEFAULTS, selectable: true, expandable: true }))
    expect(code).toContain(`  selectable
  renderExpanded={(person) => (
    <Text color="subtle">{person.name} works in {person.region}.</Text>
  )}
  rowLabel={(person) => person.name}`)
  })

  it('braces a label that would need escaping', () => {
    expect(element(tableCode({ ...TABLE_DEFAULTS, label: 'The "A" team' }))).toContain(
      'label={"The \\"A\\" team"}',
    )
  })
})
