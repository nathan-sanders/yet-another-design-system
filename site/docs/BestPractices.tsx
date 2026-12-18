import type { ReactNode } from 'react'

import { Badge } from '../../src/components/Badge'
import { Table, pixel, proportional, type TableColumn } from '../../src/components/Table'
import { DocSection } from './DocPage'

export interface Practice {
  kind: 'do' | 'dont'
  text: ReactNode
}

type Row = Practice & { id: string }

const COLUMNS: TableColumn<Row>[] = [
  {
    key: 'kind',
    header: 'Guidance',
    width: pixel(120),
    renderCell: ({ kind }) =>
      kind === 'do' ? <Badge color="green">Do</Badge> : <Badge color="red">Don’t</Badge>,
  },
  { key: 'text', header: 'Practices', width: proportional(1, 240), renderCell: ({ text }) => text },
]

/**
 * The last section of every Foundations frame: a Guidance / Practices table,
 * Do in a green Badge and Don't in a red one, each practice wrapping to as
 * many lines as it needs.
 */
export function BestPractices({ practices }: { practices: readonly Practice[] }) {
  const data = practices.map((practice, i) => ({ ...practice, id: String(i) }))
  return (
    <DocSection id="best-practices" title="Best practices">
      <Table label="Best practices" columns={COLUMNS} data={data} idKey="id" textOverflow="wrap" />
    </DocSection>
  )
}
