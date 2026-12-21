import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Table } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  DENSITIES,
  DIVIDERS,
  TABLE_DEFAULTS,
  TEAM,
  TEAM_COLUMNS,
  TEXT_OVERFLOWS,
  VERTICAL_ALIGNS,
  tableCode,
  type TableValues,
} from './tableCode'

/**
 * The Properties tab: a live Table on the columns API, the code for it, and
 * a table of the props a reader sets, with a control for each.
 */
export function TablePlayground() {
  const [values, setValues] = useState(TABLE_DEFAULTS)
  const set =
    <K extends keyof TableValues>(key: K) =>
    (value: TableValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const toggle = (key: keyof TableValues & string, description: string) => ({
    name: key,
    type: 'boolean',
    description,
    control: (
      <ToggleControl
        label={key}
        checked={values[key] as boolean}
        onChange={(checked) => setValues((current) => ({ ...current, [key]: checked }))}
      />
    ),
  })

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'string',
      description:
        'Required. Names the scrollable region and becomes the table’s caption, read by screen readers only unless you pass a visible caption.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'density',
      type: union(DENSITIES),
      description: 'Row height from padding: 32, 40 or 56. Defaults to balanced.',
      control: (
        <ChoiceControl
          label="density"
          value={values.density}
          options={DENSITIES}
          onChange={set('density')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'dividers',
      type: union(DIVIDERS),
      description: 'Which rules to draw. Defaults to rows.',
      control: (
        <ChoiceControl
          label="dividers"
          value={values.dividers}
          options={DIVIDERS}
          onChange={set('dividers')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'textOverflow',
      type: union(TEXT_OVERFLOWS),
      description:
        'What body text does when it outgrows its column. Defaults to wrap. Headers always truncate.',
      control: (
        <ChoiceControl
          label="textOverflow"
          value={values.textOverflow}
          options={TEXT_OVERFLOWS}
          onChange={set('textOverflow')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'verticalAlign',
      type: union(VERTICAL_ALIGNS),
      description: 'Where a cell’s content sits in a taller row. Defaults to middle.',
      control: (
        <ChoiceControl
          label="verticalAlign"
          value={values.verticalAlign}
          options={VERTICAL_ALIGNS}
          onChange={set('verticalAlign')}
          labelOf={capitalize}
        />
      ),
    },
    toggle(
      'hasHover',
      'A hover fill on rows: Background Subtle, or a translucent wash on a striped table.',
    ),
    toggle('isStriped', 'A quiet fill on every other row, for scanning. It carries no meaning.'),
    toggle(
      'sortable',
      'A sort button on every column that has one: ascending, descending, then the data’s own order.',
    ),
    toggle(
      'selectable',
      'A checkbox in each row’s first cell and a select-all in the header. Pair it with rowLabel.',
    ),
    {
      name: 'renderExpanded',
      type: '(item: T, index: number) => ReactNode',
      description:
        'The detail panel for a row, or null for a row that does not expand. Returning one puts a chevron in that row.',
      control: (
        <ToggleControl
          label="renderExpanded"
          checked={values.expandable}
          onChange={set('expandable')}
        />
      ),
    },
    toggle(
      'resizable',
      'A drag handle on each column’s right edge, which the arrow keys also move.',
    ),
  ]

  // `key` remounts the table when a feature that keeps its own state changes.
  const key = `${values.selectable}-${values.expandable}-${values.sortable}-${values.resizable}`

  return (
    <Playground
      surface="primary"
      preview={
        <div className="w-full">
          <Table
            key={key}
            label={values.label || 'Team'}
            columns={TEAM_COLUMNS}
            data={TEAM}
            idKey="id"
            density={values.density}
            dividers={values.dividers}
            textOverflow={values.textOverflow}
            verticalAlign={values.verticalAlign}
            hasHover={values.hasHover}
            isStriped={values.isStriped}
            sortable={values.sortable}
            selectable={values.selectable}
            renderExpanded={
              values.expandable
                ? (person) => (
                    <Text render={<span />} color="subtle">
                      {person.name} works in {person.region}.
                    </Text>
                  )
                : undefined
            }
            rowLabel={(person) => person.name}
            resizable={values.resizable}
          />
        </div>
      }
      code={tableCode(values)}
      rows={rows}
      nameWidth={152}
      note={
        <>
          <Code>columns</Code>, <Code>data</Code> and <Code>idKey</Code> are required too; the code
          above shows the columns this preview uses. The controlled pairs pass through beside each
          feature: <Code>sort</Code> / <Code>defaultSort</Code> / <Code>onSortChange</Code>,{' '}
          <Code>selectedKeys</Code>, <Code>expandedKeys</Code>, <Code>onColumnResize</Code>. So do{' '}
          <Code>caption</Code>, <Code>emptyState</Code>, <Code>rowLabel</Code>,{' '}
          <Code>rowCount</Code> / <Code>rowIndexStart</Code> for a paginated view, and{' '}
          <Code>groupBy</Code> / <Code>groups</Code> for grouped rows. The parts for composing a
          table by hand are under Parts on the Overview.
        </>
      }
    />
  )
}
