import type { ReactNode } from 'react'

import { Table, pixel, proportional, type TableColumn } from '../../src/components/Table'

/** Two columns, the first a name and the second what it means, wrapping as it needs. */
export function TwoColumns({
  label,
  head,
  rows,
  first = 120,
}: {
  label: string
  head: [string, string]
  rows: readonly [string, ReactNode][]
  first?: number
}) {
  const columns: TableColumn<{ id: string; detail: ReactNode }>[] = [
    { key: 'id', header: head[0], width: pixel(first), renderCell: ({ id }) => id },
    {
      key: 'detail',
      header: head[1],
      width: proportional(1, 240),
      renderCell: ({ detail }) => detail,
    },
  ]
  const data = rows.map(([id, detail]) => ({ id, detail }))
  return <Table label={label} columns={columns} data={data} idKey="id" textOverflow="wrap" />
}
