import { useMemo } from 'react'

import { Code } from '../../src/components/Code'
import { Table, pixel, proportional, type TableColumn } from '../../src/components/Table'
import { Text } from '../../src/components/Text'
import { contrastRatio, formatRatio } from './contrast'
import { usePlain } from './plain'
import { cssName, useTokenValues, type Mode } from './tokenValues'

/**
 * One row of a component's Color contrast table: a part, the two color tokens
 * it puts side by side (named without `--color-`, as `theme.css` declares
 * them: `action-primary-foreground`), and what is being measured.
 */
export interface ContrastPair {
  part: string
  foreground: string
  background: string
  /** What the pair is: "Label on its background." Shown in the last column. */
  against: string
  /**
   * The WCAG minimum it has to clear: 4.5 for text (1.4.3), 3 for a border,
   * icon or focus ring that identifies the control (1.4.11). Defaults to 4.5.
   */
  minimum?: 3 | 4.5
}

interface Row {
  part: string
  light: string
  dark: string
  against: string
}

const MODES: Mode[] = ['light', 'dark']

/**
 * The Accessibility tab's Color contrast table, measured live from the
 * tokens rather than typed in: each pair's ratio in Light and Dark, at
 * whatever neutral ramp and primary theme the page is in. A ratio under its
 * minimum is marked, so a regression in the tokens shows on the page.
 *
 * A translucent background is laid over the canvas of its own mode, which is
 * what a component sits on.
 */
export function ContrastTable({
  pairs,
  label = 'Color contrast',
}: {
  pairs: readonly ContrastPair[]
  label?: string
}) {
  const tokens = useMemo(
    () => [
      ...new Set(pairs.flatMap((pair) => [pair.foreground, pair.background])),
      'surface-canvas',
    ],
    [pairs],
  )
  const values = useTokenValues(tokens)
  const plain = usePlain()

  // The ratios are measured in the browser, so written out the table says so,
  // and names the two tokens and the minimum they have to clear.
  if (plain) {
    return (
      <>
        <Text>
          The page shows each pair’s ratio, measured in the browser. These are the pairs and the
          minimum each has to clear.
        </Text>
        <Table
          label={label}
          idKey="part"
          data={pairs}
          columns={[
            { key: 'part', header: 'Part' },
            {
              key: 'foreground',
              header: 'Foreground',
              renderCell: (p) => <Code>{cssName(p.foreground)}</Code>,
            },
            {
              key: 'background',
              header: 'Background',
              renderCell: (p) => <Code>{cssName(p.background)}</Code>,
            },
            { key: 'minimum', header: 'Minimum', renderCell: (p) => `${p.minimum ?? 4.5}:1` },
            { key: 'against', header: 'Measured against' },
          ]}
        />
      </>
    )
  }

  const data: Row[] = pairs.map((pair) => {
    const [light, dark] = MODES.map((mode) => {
      const foreground = values?.[pair.foreground]?.[mode]
      const background = values?.[pair.background]?.[mode]
      const canvas = values?.['surface-canvas']?.[mode]
      if (!foreground || !background || !canvas) return '…'
      const ratio = contrastRatio(foreground, background, canvas)
      const pass = ratio >= (pair.minimum ?? 4.5)
      return pass ? formatRatio(ratio) : `${formatRatio(ratio)} (below ${pair.minimum ?? 4.5}:1)`
    })
    return { part: pair.part, light, dark, against: pair.against }
  })

  const columns: TableColumn<Row>[] = [
    { key: 'part', header: 'Part', width: pixel(140), renderCell: ({ part }) => part },
    {
      key: 'light',
      header: 'Light',
      width: pixel(88),
      renderCell: ({ light }) => <Text mono>{light}</Text>,
    },
    {
      key: 'dark',
      header: 'Dark',
      width: pixel(88),
      renderCell: ({ dark }) => <Text mono>{dark}</Text>,
    },
    {
      key: 'against',
      header: 'Measured against',
      width: proportional(1, 200),
      renderCell: ({ against }) => against,
    },
  ]

  return <Table label={label} columns={columns} data={data} idKey="part" textOverflow="wrap" />
}
