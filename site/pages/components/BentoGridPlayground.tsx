import { useState } from 'react'

import { BentoGrid, type BentoGridColumns } from '../../../src/components/BentoGrid'
import { Code } from '../../../src/components/Code'
import { ContentBlock } from '../../../src/components/ContentBlock'
import { Text } from '../../../src/components/Text'
import { ChoiceControl, Playground, capitalize, union, type PropRow } from '../../docs/Playground'
import {
  BENTO_DEFAULTS,
  COLUMNS,
  GAPS,
  TILES,
  bentoGridCode,
  type BentoGridValues,
} from './bentoGridCode'

/** The `Playground` story's grid: an accent anchor in a 2×2 cell and four tiles. */
export function SalesGrid({
  columns,
  gap,
}: Pick<BentoGridValues, 'gap'> & { columns: BentoGridColumns }) {
  return (
    <BentoGrid columns={columns} gap={gap}>
      <BentoGrid.Cell colSpan={2} rowSpan={2}>
        <ContentBlock emphasis="accent">
          <ContentBlock.Header>Total sales</ContentBlock.Header>
          <ContentBlock.Content>
            <Text size="4xl" weight="semibold" color="inherit">
              12,847
            </Text>
            <Text size="sm" color="inherit" className="opacity-70">
              +8.2% vs. last week
            </Text>
          </ContentBlock.Content>
        </ContentBlock>
      </BentoGrid.Cell>
      {TILES.map(({ title, value }) => (
        <ContentBlock key={title}>
          <ContentBlock.Header>{title}</ContentBlock.Header>
          <ContentBlock.Content>
            <Text size="2xl" weight="semibold" color="emphasized">
              {value}
            </Text>
          </ContentBlock.Content>
        </ContentBlock>
      ))}
    </BentoGrid>
  )
}

/**
 * The Properties tab: a live BentoGrid, the code for it, and a table of the
 * grid's props with a control for each.
 */
export function BentoGridPlayground() {
  const [values, setValues] = useState(BENTO_DEFAULTS)
  const set =
    <K extends keyof BentoGridValues>(key: K) =>
    (value: BentoGridValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'columns',
      type: COLUMNS.join(' | '),
      description:
        'Columns from 768px of window up. Below that the grid is always one column. Defaults to 4, which divides into halves and quarters.',
      control: (
        <ChoiceControl
          label="columns"
          value={values.columns}
          options={COLUMNS}
          onChange={set('columns')}
        />
      ),
    },
    {
      name: 'gap',
      type: union(GAPS),
      description: 'The gutter on both axes: 8, 12 or 20px. Defaults to default.',
      control: (
        <ChoiceControl
          label="gap"
          value={values.gap}
          options={GAPS}
          onChange={set('gap')}
          labelOf={capitalize}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-full">
          <SalesGrid columns={Number(values.columns) as BentoGridColumns} gap={values.gap} />
        </div>
      }
      code={bentoGridCode(values)}
      rows={rows}
      nameWidth={80}
      note={
        <>
          <Code>BentoGrid.Cell</Code> takes <Code>colSpan</Code> (1–4) and <Code>rowSpan</Code>{' '}
          (1–3); they are under Parts on the Overview. Both elements pass every other{' '}
          <Code>{'<div>'}</Code> attribute through, including <Code>className</Code>.
        </>
      }
    />
  )
}
