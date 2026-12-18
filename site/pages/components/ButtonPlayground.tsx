import { useState, type ReactNode } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Download,
  Ellipsis,
  ExternalLink,
  Plus,
  Settings,
  type LucideIcon,
} from 'lucide-react'

import { Button, type ButtonProps } from '../../../src/components/Button'
import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Input } from '../../../src/components/Input'
import { Select } from '../../../src/components/Select'
import { Switch } from '../../../src/components/Switch'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { DocSection } from '../../docs/DocPage'
import {
  APPEARANCES,
  DEFAULTS,
  NONE,
  SIZES,
  TYPES,
  buttonCode,
  capitalize,
  type Values,
} from './buttonCode'

/** The glyphs the icon controls offer: a few a button really reaches for. */
const ICONS: Record<string, LucideIcon> = {
  Plus,
  Download,
  Settings,
  Ellipsis,
  ArrowRight,
  ChevronDown,
  ExternalLink,
}

interface Prop {
  name: string
  type: string
  description: ReactNode
  control: ReactNode
}

const COLUMNS: TableColumn<Prop>[] = [
  {
    key: 'name',
    header: 'Property',
    width: pixel(124),
    renderCell: ({ name }) => <Text mono>{name}</Text>,
  },
  {
    key: 'type',
    header: 'Type',
    width: pixel(190),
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
    layout: 'fill',
    renderCell: ({ control }) => control,
  },
]

const union = (values: readonly string[]) => values.map((value) => `'${value}'`).join(' | ')

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
  none,
  capitalized = false,
}: {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
  /** Offer `None` first, for an optional prop. */
  none?: boolean
  /** Show values as names (`Primary`) rather than as the code writes them (`button`). */
  capitalized?: boolean
}) {
  return (
    <Select
      aria-label={label}
      value={value}
      onValueChange={(next) => onChange(next as T)}
      className="w-full"
    >
      {none && <Select.Item value={NONE}>{NONE}</Select.Item>}
      {options.map((option) => (
        <Select.Item key={option} value={option}>
          {capitalized ? capitalize(option) : option}
        </Select.Item>
      ))}
    </Select>
  )
}

/**
 * The Properties tab: a live Button, the code for it, and a table of every
 * prop with a control that sets it. Figma's `Live preview`, `Live code` and
 * `Props` table (`Components / Button · Properties`, `40006706:17330`).
 */
export function ButtonPlayground() {
  const [values, setValues] = useState(DEFAULTS)
  const set =
    <K extends keyof Values>(key: K) =>
    (value: Values[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const iconNames = Object.keys(ICONS)
  // The preview renders whatever the controls say, including the one shape
  // the types refuse (no label, no icon); the code shows it as written.
  const props = {
    appearance: values.appearance,
    size: values.size,
    startIcon: ICONS[values.startIcon],
    endIcon: ICONS[values.endIcon],
    'aria-label': values.ariaLabel || undefined,
    type: values.type,
    disabled: values.disabled,
    children: values.children || undefined,
  } as ButtonProps

  const rows: Prop[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description:
        'The label, and the button’s accessible name. Leave it out for an icon-only button.',
      control: (
        <Input
          aria-label="children"
          value={values.children}
          onChange={(event) => set('children')(event.target.value)}
        />
      ),
    },
    {
      name: 'appearance',
      type: union(APPEARANCES),
      description: 'Visual style. Defaults to primary.',
      control: (
        <Choice
          label="appearance"
          value={values.appearance}
          options={APPEARANCES}
          onChange={set('appearance')}
          capitalized
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description:
        'Defaults to default. Small fits inside something, large is a page’s main action.',
      control: (
        <Choice
          label="size"
          value={values.size}
          options={SIZES}
          onChange={set('size')}
          capitalized
        />
      ),
    },
    {
      name: 'startIcon',
      type: 'LucideIcon',
      description: (
        <>
          An icon before the label. Pass the component itself: <Code>startIcon={'{Plus}'}</Code>.
        </>
      ),
      control: (
        <Choice
          label="startIcon"
          value={values.startIcon}
          options={iconNames}
          onChange={set('startIcon')}
          none
        />
      ),
    },
    {
      name: 'endIcon',
      type: 'LucideIcon',
      description: 'An icon after the label, such as an arrow or chevron.',
      control: (
        <Choice
          label="endIcon"
          value={values.endIcon}
          options={iconNames}
          onChange={set('endIcon')}
          none
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description: 'Required when there are no children. The props won’t compile without it.',
      control: (
        <Input
          aria-label="aria-label"
          value={values.ariaLabel}
          onChange={(event) => set('ariaLabel')(event.target.value)}
        />
      ),
    },
    {
      name: 'type',
      type: union(TYPES),
      description: 'Defaults to button, so it never submits a form by accident.',
      control: <Choice label="type" value={values.type} options={TYPES} onChange={set('type')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'The native attribute. Takes it out of the tab order and fades it to 40%.',
      control: (
        <Switch
          aria-label="disabled"
          checked={values.disabled}
          onCheckedChange={(checked) => set('disabled')(checked)}
        />
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        <Card padding={0} className="rounded-container-outer p-1">
          <div className="flex items-center justify-center rounded-container-inner bg-surface-background-subtle p-3">
            <div className="flex items-center justify-center py-10">
              <Button {...props} />
            </div>
          </div>
        </Card>
        <CodeBlock code={buttonCode(values)} language="tsx" languageLabel={false} />
      </div>
      <DocSection id="props" title="Props">
        <Text>Change a value to update the preview and the code above.</Text>
        <Table label="Props" columns={COLUMNS} data={rows} idKey="name" textOverflow="wrap" />
        <Text>
          Every other native{' '}
          <Text mono render={<span />}>
            {'<button>'}
          </Text>{' '}
          attribute passes through, including <Code>onClick</Code>, <Code>className</Code> and{' '}
          <Code>ref</Code>.
        </Text>
      </DocSection>
    </div>
  )
}
