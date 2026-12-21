import { jsxBlock } from '../../docs/jsxCode'
/**
 * The BentoGrid playground's state and the code it writes, as plain data so
 * `bentoGridCode.test.ts` can check it without a browser.
 */
export const COLUMNS = ['2', '3', '4'] as const
export const GAPS = ['tight', 'default', 'loose'] as const

export interface BentoGridValues {
  columns: (typeof COLUMNS)[number]
  gap: (typeof GAPS)[number]
}

export const BENTO_DEFAULTS: BentoGridValues = { columns: '4', gap: 'default' }

/** The `Playground` story's four tiles, beside the 2×2 anchor. */
export const TILES = [
  { title: 'Active customers', value: '5,689' },
  { title: 'Total revenue', value: '$87,632' },
  { title: 'Refund requests', value: '274' },
  { title: 'Orders', value: '1,204' },
]

/** The cells the preview draws: an accent anchor in a 2×2 cell, then one-column blocks. */
export const CELLS_CODE = `<BentoGrid.Cell colSpan={2} rowSpan={2}>
  <ContentBlock emphasis="accent">
    <ContentBlock.Header>Total sales</ContentBlock.Header>
    <ContentBlock.Content>
      <Text size="4xl" weight="semibold" color="inherit">12,847</Text>
      <Text size="sm" color="inherit" className="opacity-70">+8.2% vs. last week</Text>
    </ContentBlock.Content>
  </ContentBlock>
</BentoGrid.Cell>
{tiles.map(({ title, value }) => (
  <ContentBlock key={title}>
    <ContentBlock.Header>{title}</ContentBlock.Header>
    <ContentBlock.Content>
      <Text size="2xl" weight="semibold" color="emphasized">{value}</Text>
    </ContentBlock.Content>
  </ContentBlock>
))}`

/** The code for what the preview shows, with the defaults left out. */
export function bentoGridCode(values: BentoGridValues) {
  return jsxBlock(
    'BentoGrid',
    [
      values.columns !== BENTO_DEFAULTS.columns && `columns={${values.columns}}`,
      values.gap !== BENTO_DEFAULTS.gap && `gap="${values.gap}"`,
    ],
    CELLS_CODE,
  )
}
