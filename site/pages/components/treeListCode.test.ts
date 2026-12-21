import { describe, expect, it } from 'vitest'

import { FILES_CODE, TREE_DEFAULTS, treeListCode } from './treeListCode'

const element = (code: string) => code.slice(FILES_CODE.length + 2)

describe('treeListCode', () => {
  it('writes the data, then the name, the items and the open parents', () => {
    const code = treeListCode(TREE_DEFAULTS)
    expect(code.startsWith(FILES_CODE)).toBe(true)
    expect(element(code)).toBe(`<TreeList
  aria-label="Project files"
  items={files}
  defaultExpandedIds={['src', 'components']}
/>`)
  })

  it('stays on one line when little changed', () => {
    expect(element(treeListCode({ ...TREE_DEFAULTS, defaultExpandedIds: 'None' }))).toBe(
      '<TreeList aria-label="Project files" items={files} />',
    )
  })

  it('writes a header, guides off and a selected row, in the table’s order', () => {
    expect(
      element(
        treeListCode({
          ariaLabel: '',
          header: 'Explorer',
          guides: false,
          defaultExpandedIds: 'src',
          defaultSelectedId: 'app',
        }),
      ),
    ).toBe(`<TreeList
  header="Explorer"
  items={files}
  guides={false}
  defaultExpandedIds={['src']}
  defaultSelectedId="app"
/>`)
  })
})
