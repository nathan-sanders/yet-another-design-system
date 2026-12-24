import type { ReactNode } from 'react'

import { CodeBlock } from '../../src/components/CodeBlock'
import { Input } from '../../src/components/Input'
import { Select } from '../../src/components/Select'
import { Switch } from '../../src/components/Switch'
import { Table, pixel, proportional, type TableColumn } from '../../src/components/Table'
import { Text } from '../../src/components/Text'
import { DocSection } from './DocPage'
import { LivePreview } from './Example'
import { usePlain } from './plain'

/** One row of a Properties tab's table: the prop, its type, what it does, and a control for it. */
export interface PropRow {
  name: string
  type: string
  description: ReactNode
  control: ReactNode
}

/**
 * The table's columns. The first two are sized per page, as Figma sizes them
 * (Button 124 / 190; Radial 168 / 160, since `interactiveLegend` needs 168 with the padding): a prop name in mono can't wrap.
 */
const columns = (nameWidth: number, typeWidth: number): TableColumn<PropRow>[] => [
  {
    key: 'name',
    header: 'Property',
    width: pixel(nameWidth),
    renderCell: ({ name }) => <Text mono>{name}</Text>,
  },
  {
    key: 'type',
    header: 'Type',
    width: pixel(typeWidth),
    renderCell: ({ type }) => <Text mono>{type}</Text>,
  },
  {
    key: 'description',
    header: 'Description',
    width: proportional(1, 200),
    renderCell: ({ description }) => description,
  },
  {
    key: 'control',
    header: 'Control',
    width: pixel(160),
    // A cell hugs its content unless told to fill, and a Select hugs its value.
    layout: 'fill',
    renderCell: ({ control }) => control,
  },
]

/** A string-literal union as TypeScript writes it: `'small' | 'default'`. */
export const union = (values: readonly string[]) =>
  values.map((value) => (value === 'false' ? 'false' : `'${value}'`)).join(' | ')

export const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

/**
 * The Properties tab: a live preview, the code for it, then the Props table
 * (Figma's `Live preview`, `Live code` and `Props`). `note` is the line under
 * the table about what the table leaves out.
 */
export function Playground({
  preview,
  surface,
  code,
  rows,
  note,
  nameWidth = 124,
  typeWidth = 190,
}: {
  preview: ReactNode
  surface?: 'subtle' | 'primary'
  code: string
  rows: readonly PropRow[]
  note: ReactNode
  /** Width of the Property column: as wide as the longest prop name. */
  nameWidth?: number
  typeWidth?: number
}) {
  const plain = usePlain()
  const all = columns(nameWidth, typeWidth)
  return (
    <div className="flex flex-col gap-8">
      {/* Written out, the starting code is the hero example again, and there is
          nothing to change. */}
      {!plain && (
        <div className="flex flex-col gap-6">
          <LivePreview surface={surface}>{preview}</LivePreview>
          <CodeBlock code={code} language="tsx" languageLabel={false} />
        </div>
      )}
      <DocSection id="props" title="Props">
        {!plain && <Text>Change a value to update the preview and the code above.</Text>}
        <Table
          label="Props"
          columns={plain ? all.filter((column) => column.key !== 'control') : all}
          data={rows}
          idKey="name"
          textOverflow="wrap"
        />
        <Text>{note}</Text>
      </DocSection>
    </div>
  )
}

/** A Select of a prop's values, named after the prop. */
export function ChoiceControl<T extends string>({
  label,
  value,
  options,
  onChange,
  labelOf = (option) => option,
}: {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
  /** What a value reads as in the menu. Defaults to the value as the code writes it. */
  labelOf?: (option: T) => string
}) {
  return (
    <Select aria-label={label} value={value} onValueChange={(next) => onChange(next as T)}>
      {options.map((option) => (
        <Select.Item key={option} value={option}>
          {labelOf(option)}
        </Select.Item>
      ))}
    </Select>
  )
}

/** An Input for a string or number prop, named after the prop. */
export function TextControl({
  label,
  value,
  onChange,
  placeholder,
  numeric = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  numeric?: boolean
}) {
  return (
    <Input
      aria-label={label}
      value={value}
      placeholder={placeholder}
      inputMode={numeric ? 'numeric' : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}

/** A Switch for a boolean prop, named after the prop. */
export function ToggleControl({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return <Switch aria-label={label} checked={checked} onCheckedChange={onChange} />
}
