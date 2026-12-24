import { useMemo } from 'react'

import { Table, proportional, pixel, type TableColumn } from '../../src/components/Table'
import { Text } from '../../src/components/Text'
import { usePlain } from './plain'
import { cssName, useTokenValues, type Mode, type TokenValues } from './tokenValues'

/**
 * The frames' 20px color chip, outlined in that mode's Surface/Border so a
 * white chip still reads on a white page and a black one on a black page.
 */
function Swatch({ color, border }: { color: string | null; border: string | null }) {
  return (
    <span
      aria-hidden
      className="size-5 shrink-0 rounded-xs border"
      style={{ backgroundColor: color ?? undefined, borderColor: border ?? undefined }}
    />
  )
}

/** A swatch and its hex, the Light or Dark cell of a token table. */
function Value({ values, token, mode }: { values: TokenValues | null; token: string; mode: Mode }) {
  const hex = values?.[token][mode] ?? null
  return (
    <span className="flex items-center gap-2">
      <Swatch color={hex} border={values?.['surface-border'][mode] ?? null} />
      <Text render={<span />} mono color="subtle" className="whitespace-nowrap">
        {hex ?? ' '}
      </Text>
    </span>
  )
}

/**
 * Token, Light, Dark: one row per token. The frames draw it 400 / 200 / 200
 * across the article's 800; narrower, the table scrolls rather than wrap a
 * token name.
 */
export function TokenTable({ label, tokens }: { label: string; tokens: readonly string[] }) {
  const values = useTokenValues(tokens)
  const columns = useMemo<TableColumn<{ id: string }>[]>(
    () => [
      {
        key: 'id',
        header: 'Token',
        width: proportional(2, 320),
        renderCell: ({ id }) => (
          <Text render={<span />} mono className="whitespace-nowrap">
            {cssName(id)}
          </Text>
        ),
      },
      ...(['light', 'dark'] as const).map((mode): TableColumn<{ id: string }> => ({
        key: mode,
        header: mode === 'light' ? 'Light' : 'Dark',
        width: proportional(1, 160),
        renderCell: ({ id }) => <Value values={values} token={id} mode={mode} />,
      })),
    ],
    [values],
  )
  const data = useMemo(() => tokens.map((id) => ({ id })), [tokens])
  // The values are read off the live tokens, so written out there are only names.
  const plain = usePlain()
  return (
    <Table label={label} columns={plain ? columns.slice(0, 1) : columns} data={data} idKey="id" />
  )
}

/** A token's Light then Dark chip, for a grid with no room for the hex. */
function Pair({ values, token }: { values: TokenValues | null; token: string }) {
  const light = values?.[token].light
  const dark = values?.[token].dark
  const name = cssName(token)
  return (
    <span
      role="img"
      aria-label={values ? `${name}: light ${light}, dark ${dark}` : name}
      title={name}
      className="flex gap-1"
    >
      <Swatch color={light ?? null} border={values?.['surface-border'].light ?? null} />
      <Swatch color={dark ?? null} border={values?.['surface-border'].dark ?? null} />
    </span>
  )
}

/**
 * A grid of token families: one row per variant, status or hue, one column
 * per role, each cell a Light/Dark pair. `token` returns `null` where a family
 * has no such role (Overlay has no border), drawn as a dash.
 */
export function PairTable<Row extends string>({
  label,
  rowHeader,
  rows,
  roles,
  token,
  firstColumn = 200,
}: {
  label: string
  rowHeader: string
  rows: readonly Row[]
  roles: readonly { key: string; header: string }[]
  token: (row: Row, role: string) => string | null
  /** The row header column's width; the roles share the rest. */
  firstColumn?: number
}) {
  const tokens = useMemo(
    () => rows.flatMap((row) => roles.map((role) => token(row, role.key))).filter(isString),
    [rows, roles, token],
  )
  const values = useTokenValues(tokens)
  const columns = useMemo<TableColumn<{ id: Row }>[]>(
    () => [
      { key: 'id', header: rowHeader, width: pixel(firstColumn, 112) },
      ...roles.map((role): TableColumn<{ id: Row }> => ({
        key: role.key,
        header: role.header,
        width: proportional(1, 96),
        renderCell: ({ id }) => {
          const name = token(id, role.key)
          return name ? <Pair values={values} token={name} /> : <Dash />
        },
      })),
    ],
    [rowHeader, firstColumn, roles, token, values],
  )
  const data = useMemo(() => rows.map((id) => ({ id })), [rows])
  return <Table label={label} columns={columns} data={data} idKey="id" />
}

function Dash() {
  return (
    <Text render={<span />} color="subtle">
      <span aria-hidden>—</span>
      <span className="sr-only">None</span>
    </Text>
  )
}

function isString(value: string | null): value is string {
  return value !== null
}

export interface Ramp {
  name: string
  /** The family's names, written short: `--color-data-viz-mono-a{01–10}`. */
  pattern: string
  tokens: readonly string[]
}

/** A ramp as one strip of its steps, in order. */
function Strip({ values, tokens, mode, label }: StripProps) {
  return (
    <span role="img" aria-label={label} className="flex h-5 w-full overflow-hidden rounded-xs">
      {tokens.map((token) => (
        <span
          key={token}
          className="h-full flex-1"
          style={{ backgroundColor: values?.[token][mode] ?? undefined }}
        />
      ))}
    </span>
  )
}

interface StripProps {
  values: TokenValues | null
  tokens: readonly string[]
  mode: Mode
  label: string
}

/** Ramp, Light, Dark: a whole family per row, drawn as a strip in each mode. */
export function RampTable({ label, ramps }: { label: string; ramps: readonly Ramp[] }) {
  const tokens = useMemo(() => ramps.flatMap((ramp) => ramp.tokens), [ramps])
  const values = useTokenValues(tokens)
  const columns = useMemo<TableColumn<Ramp>[]>(
    () => [
      {
        key: 'name',
        header: 'Ramp',
        width: proportional(2, 320),
        renderCell: (ramp) => (
          <span className="flex flex-col">
            <Text render={<span />}>{ramp.name}</Text>
            <Text render={<span />} mono color="subtle">
              {ramp.pattern}
            </Text>
          </span>
        ),
      },
      ...(['light', 'dark'] as const).map((mode): TableColumn<Ramp> => ({
        key: mode,
        header: mode === 'light' ? 'Light' : 'Dark',
        width: proportional(1, 160),
        layout: 'fill',
        renderCell: (ramp) => (
          <Strip
            values={values}
            tokens={ramp.tokens}
            mode={mode}
            label={`${ramp.name}, ${mode}: ${ramp.tokens.length} steps`}
          />
        ),
      })),
    ],
    [values],
  )
  const plain = usePlain()
  return (
    <Table
      label={label}
      columns={plain ? columns.slice(0, 1) : columns}
      data={ramps}
      idKey="name"
      verticalAlign="top"
    />
  )
}
