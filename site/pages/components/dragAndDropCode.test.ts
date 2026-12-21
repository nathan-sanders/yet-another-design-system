import { describe, expect, it } from 'vitest'

import { DRAG_DEFAULTS, HANDLER_CODE, dragAndDropCode } from './dragAndDropCode'

const element = (code: string) => code.slice(HANDLER_CODE.length + 2)

describe('dragAndDropCode', () => {
  it('writes the state, then the root with only its handler at the defaults', () => {
    const code = dragAndDropCode(DRAG_DEFAULTS)
    expect(code.startsWith(HANDLER_CODE)).toBe(true)
    expect(element(code).split('\n')[0]).toBe('<DragAndDrop onDragEnd={handleDragEnd}>')
    expect(element(code)).toContain(
      '    <Sortable.Item key={name} id={name} label={name} render={<li />}>',
    )
    expect(code.endsWith('</DragAndDrop>')).toBe(true)
  })

  it('writes a changed distance as a number and a strategy as the function it names', () => {
    const open = element(
      dragAndDropCode({ activationDistance: '0', collisionDetection: 'pointerWithin' }),
    ).split('\n')
    expect(open.slice(0, 5)).toEqual([
      '<DragAndDrop',
      '  activationDistance={0}',
      '  collisionDetection={pointerWithin}',
      '  onDragEnd={handleDragEnd}',
      '>',
    ])
  })
})
