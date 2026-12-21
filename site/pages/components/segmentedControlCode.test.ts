import { describe, expect, it } from 'vitest'

import { SEGMENTED_CONTROL_DEFAULTS, segmentedControlCode } from './segmentedControlCode'

describe('segmentedControlCode', () => {
  it('leaves every default out but the name and the starting value', () => {
    expect(segmentedControlCode(SEGMENTED_CONTROL_DEFAULTS))
      .toBe(`<SegmentedControl aria-label="View mode" defaultValue="grid">
  <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
  <SegmentedControl.Item value="list">List</SegmentedControl.Item>
  <SegmentedControl.Item value="table">Table</SegmentedControl.Item>
</SegmentedControl>`)
  })

  it('writes the group props a caller changed, and breaks the tag once it outgrows a line', () => {
    expect(
      segmentedControlCode({
        ...SEGMENTED_CONTROL_DEFAULTS,
        appearance: 'ghost',
        size: 'small',
        layout: 'fill',
        defaultValue: 'list',
      }),
    ).toBe(`<SegmentedControl
  aria-label="View mode"
  defaultValue="list"
  appearance="ghost"
  size="small"
  layout="fill"
>
  <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
  <SegmentedControl.Item value="list">List</SegmentedControl.Item>
  <SegmentedControl.Item value="table">Table</SegmentedControl.Item>
</SegmentedControl>`)
  })

  it('names icon-only segments, disables one, and breaks an item that outgrows a line', () => {
    expect(
      segmentedControlCode({
        ...SEGMENTED_CONTROL_DEFAULTS,
        content: 'icon only',
        itemDisabled: true,
      }),
    ).toBe(`<SegmentedControl aria-label="View mode" defaultValue="grid">
  <SegmentedControl.Item
    value="grid"
    startIcon={LayoutGrid}
    aria-label="Grid"
  />
  <SegmentedControl.Item
    value="list"
    startIcon={List}
    aria-label="List"
  />
  <SegmentedControl.Item
    value="table"
    startIcon={Table}
    aria-label="Table"
    disabled
  />
</SegmentedControl>`)
  })

  it('puts an icon before each label', () => {
    expect(segmentedControlCode({ ...SEGMENTED_CONTROL_DEFAULTS, content: 'icon and label' }))
      .toContain(`  <SegmentedControl.Item
    value="grid"
    startIcon={LayoutGrid}
  >
    Grid
  </SegmentedControl.Item>`)
  })
})
