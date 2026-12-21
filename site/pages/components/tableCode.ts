import type { TableColumn } from '../../../src/components/Table'
import { proportional } from '../../../src/components/Table/widths'
import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Table playground's state and the code it writes, as plain data so
 * `tableCode.test.ts` can check it without a browser.
 */

export interface Person {
  id: string
  name: string
  role: string
  region: string
  seats: number
  spend: string
}

/** The stories' four rows. */
export const TEAM: Person[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    role: 'Engineer',
    region: 'Platform',
    seats: 30,
    spend: '$1.2M',
  },
  { id: '2', name: 'Bob Smith', role: 'Designer', region: 'Product', seats: 25, spend: '$840K' },
  {
    id: '3',
    name: 'Charlie Brown',
    role: 'Manager',
    region: 'Platform',
    seats: 5,
    spend: '$1.04M',
  },
  {
    id: '4',
    name: 'Diana Prince',
    role: 'Engineer',
    region: 'Infrastructure',
    seats: 128,
    spend: '$96K',
  },
]

/** The column definitions every playground render uses, as the code writes them. */
export const COLUMNS_CODE = `const columns: TableColumn<Person>[] = [
  { key: "name", header: "Name", width: proportional(2) },
  { key: "role", header: "Role" },
  { key: "seats", header: "Seats", align: "right" },
  { key: "spend", header: "Spend", numeric: true },
]`

/** The columns `COLUMNS_CODE` writes. */
export const TEAM_COLUMNS: TableColumn<Person>[] = [
  { key: 'name', header: 'Name', width: proportional(2) },
  { key: 'role', header: 'Role' },
  { key: 'seats', header: 'Seats', align: 'right' },
  { key: 'spend', header: 'Spend', numeric: true },
]

export const DENSITIES = ['compact', 'balanced', 'spacious'] as const
export const DIVIDERS = ['rows', 'columns', 'grid', 'none'] as const
export const TEXT_OVERFLOWS = ['wrap', 'truncate'] as const
export const VERTICAL_ALIGNS = ['top', 'middle', 'bottom'] as const

export interface TableValues {
  label: string
  density: (typeof DENSITIES)[number]
  dividers: (typeof DIVIDERS)[number]
  textOverflow: (typeof TEXT_OVERFLOWS)[number]
  verticalAlign: (typeof VERTICAL_ALIGNS)[number]
  hasHover: boolean
  isStriped: boolean
  sortable: boolean
  selectable: boolean
  /** Whether `renderExpanded` is passed: every row then gets a chevron. */
  expandable: boolean
  resizable: boolean
}

export const TABLE_DEFAULTS: TableValues = {
  label: 'Team',
  density: 'balanced',
  dividers: 'rows',
  textOverflow: 'wrap',
  verticalAlign: 'middle',
  hasHover: false,
  isStriped: false,
  sortable: false,
  selectable: false,
  expandable: false,
  resizable: false,
}

/** The detail panel the expandable rows open, as the code writes it. */
export const EXPANDED_CODE = `renderExpanded={(person) => (
  <Text color="subtle">{person.name} works in {person.region}.</Text>
)}`

/**
 * The code for what the preview shows: the columns, then the table with its
 * four required props and whatever else changed from the default. A row
 * label comes with selection or expansion, since both name their controls
 * after the row.
 */
export function tableCode(values: TableValues) {
  const d = TABLE_DEFAULTS
  const element = jsxElement('Table', [
    stringAttribute('label', values.label),
    'columns={columns}',
    'data={team}',
    'idKey="id"',
    values.density !== d.density && `density="${values.density}"`,
    values.dividers !== d.dividers && `dividers="${values.dividers}"`,
    values.textOverflow !== d.textOverflow && `textOverflow="${values.textOverflow}"`,
    values.verticalAlign !== d.verticalAlign && `verticalAlign="${values.verticalAlign}"`,
    values.hasHover && 'hasHover',
    values.isStriped && 'isStriped',
    values.sortable && 'sortable',
    values.selectable && 'selectable',
    values.expandable && EXPANDED_CODE,
    (values.selectable || values.expandable) && 'rowLabel={(person) => person.name}',
    values.resizable && 'resizable',
  ])
  return `${COLUMNS_CODE}\n\n${element}`
}
