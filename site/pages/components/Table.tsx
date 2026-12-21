import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import {
  Table,
  proportional,
  type TableColumn,
  type TableGroup,
} from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { cn } from '../../../src/lib/cn'
import { focusRing } from '../../../src/lib/focus'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { TablePlayground } from './TablePlayground'
import { TEAM, TEAM_COLUMNS, type Person } from './tableCode'

const heroColumns: TableColumn<Person>[] = [
  { key: 'name', header: 'Account', width: proportional(2) },
  {
    key: 'role',
    header: 'Plan',
    sortable: false,
    renderCell: (person) => (
      <Badge color={person.role === 'Engineer' ? 'blue' : 'neutral'}>{person.role}</Badge>
    ),
  },
  { key: 'region', header: 'Region' },
  { key: 'seats', header: 'Seats', align: 'right' },
  { key: 'spend', header: 'Spend', numeric: true, sortValue: (person) => person.seats },
]

const heroCode = `const columns: TableColumn<Account>[] = [
  { key: "name", header: "Account", width: proportional(2) },
  {
    key: "role",
    header: "Plan",
    sortable: false,
    renderCell: (account) => (
      <Badge color={account.role === "Engineer" ? "blue" : "neutral"}>{account.role}</Badge>
    ),
  },
  { key: "region", header: "Region" },
  { key: "seats", header: "Seats", align: "right" },
  { key: "spend", header: "Spend", numeric: true, sortValue: (account) => account.seats },
]

<Table
  label="Accounts"
  columns={columns}
  data={accounts}
  idKey="id"
  sortable
  hasHover
  selectable
  rowLabel={(account) => account.name}
/>`

const numbersCode = `const columns: TableColumn<Person>[] = [
  { key: "name", header: "Name", width: proportional(2) },
  { key: "role", header: "Role" },
  { key: "seats", header: "Seats", align: "right" }, // numbers: mono on their own
  { key: "spend", header: "Spend", numeric: true }, // "$1.2M" is a string: say so
]

<Table label="Numbers" columns={columns} data={team} idKey="id" />`

const expandedCode = `<Table
  label="Expandable rows"
  columns={columns}
  data={team}
  idKey="id"
  rowLabel={(person) => person.name}
  renderExpanded={(person) =>
    person.name === "Charlie Brown" ? null : (
      <Text color="subtle">{person.name} works in {person.region}.</Text>
    )
  }
/>`

const GROUPS: TableGroup[] = [
  { key: 'Platform', label: 'Platform', note: '35 seats between them' },
  { key: 'Infrastructure', label: 'Infrastructure' },
  { key: 'Product', label: 'Product' },
]

const groupedCode = `<Table
  label="Grouped"
  columns={columns}
  data={team}
  idKey="id"
  sortable
  groupBy={(person) => person.region}
  groups={[
    { key: "Platform", label: "Platform", note: "35 seats between them" },
    { key: "Infrastructure", label: "Infrastructure" },
    { key: "Product", label: "Product" },
  ]}
/>`

const composedCode = `{/* In children mode the frame is yours, and so are its label and its ring. */}
<div
  tabIndex={0}
  role="region"
  aria-label="Composed"
  className={cn(
    "isolate overflow-x-auto rounded-lg border border-surface-border bg-surface-background-primary",
    focusRing,
  )}
>
  <table className="w-full table-fixed border-separate border-spacing-0 font-sans">
    <caption className="sr-only">Composed</caption>
    <Table.Header>
      <Table.Row>
        <Table.Head>Name</Table.Head>
        <Table.Head align="right">Seats</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {team.map((person) => (
        <Table.Row key={person.id}>
          <Table.Cell>{person.name}</Table.Cell>
          <Table.Cell align="right">{person.seats}</Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
    <Table.Footer>
      <Table.Row>
        <Table.Cell>Total</Table.Cell>
        <Table.Cell align="right">{total}</Table.Cell>
      </Table.Row>
    </Table.Footer>
  </table>
</div>`

/** The tokens the cells, header, group row and frame paint with (`Table/styles.ts`). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Cell text',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'Content/Primary on the frame’s Background Primary.',
  },
  {
    part: 'Header label',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'Content/Subtle, the column headers, on Background Primary.',
  },
  {
    part: 'Row, hover or stripe',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'Cell text on Background Subtle: a hovered row, or a stripe on a striped table.',
  },
  {
    part: 'Group heading',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'A group’s name on its Background Subtle row.',
  },
  {
    part: 'Group note',
    foreground: 'content-subtle',
    background: 'surface-background-subtle',
    against: 'The note after a group’s count.',
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The scroll region’s outer ring on the canvas.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          storybook="components-table--in-context"
          code={heroCode}
          description="Accounts with sorting, selection and a hover fill. Spend sorts on the seats behind it through sortValue, and Plan opts out of sorting."
          preview={
            <div className="w-full">
              <Table
                label="Accounts"
                columns={heroColumns}
                data={TEAM}
                idKey="id"
                sortable
                hasHover
                selectable
                rowLabel={(person) => person.name}
              />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Table" registry="table">
          Table shows structured data in rows and columns, where every row answers the same
          questions. Pass columns and data, and it owns sorting, selection, expansion, grouping and
          column resizing. Add only the features the table is for. When the fields vary from one
          item to the next, use Card or a list instead.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-numbers"
              title="Table — Numbers"
              subtitle="Figures in mono, lined up on their edge"
            >
              <ExampleCard
                surface="primary"
                storybook="components-table--numbers"
                code={numbersCode}
                description="A cell holding a real number sets it in mono with tabular figures, with nothing declared. Formatted values like $1.2M are strings, so the column says numeric, which also right-aligns it."
                preview={
                  <div className="w-full">
                    <Table label="Numbers" columns={TEAM_COLUMNS} data={TEAM} idKey="id" />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-expandable"
              title="Table — Expandable rows"
              subtitle="A detail panel under a row"
            >
              <ExampleCard
                surface="primary"
                storybook="components-table--expandable-rows"
                code={expandedCode}
                description="A row expands when renderExpanded returns something for it, which puts a chevron in its first cell. Charlie Brown returns null and has none. The panel is only rendered while it is open."
                preview={
                  <div className="w-full">
                    <Table
                      label="Expandable rows"
                      columns={TEAM_COLUMNS}
                      data={TEAM}
                      idKey="id"
                      rowLabel={(person) => person.name}
                      renderExpanded={(person) =>
                        person.name === 'Charlie Brown' ? null : (
                          <Text render={<span />} color="subtle">
                            {person.name} works in {person.region}.
                          </Text>
                        )
                      }
                    />
                  </div>
                }
              />
            </Example>
            <Example id="example-grouped" title="Table — Grouped" subtitle="Rows under headings">
              <ExampleCard
                surface="primary"
                storybook="components-table--grouped"
                code={groupedCode}
                description="groupBy says which group a row is in, and groups gives their order, names and notes. Each heading folds its rows, and a sort still works inside each group."
                preview={
                  <div className="w-full">
                    <Table
                      label="Grouped"
                      columns={TEAM_COLUMNS}
                      data={TEAM}
                      idKey="id"
                      sortable
                      groupBy={(person) => person.region}
                      groups={GROUPS}
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-composable"
              title="Table — Composed from parts"
              subtitle="For a layout the columns cannot describe"
            >
              <ExampleCard
                surface="primary"
                storybook="components-table--composable"
                code={composedCode}
                description="The parts are the escape hatch, here for a totals row in a footer. The columns API renders through these same parts. In this mode the frame, its label and its focus ring are yours."
                preview={
                  <div className="w-full">
                    <div
                      tabIndex={0}
                      role="region"
                      aria-label="Composed"
                      className={cn(
                        'isolate overflow-x-auto rounded-lg border border-surface-border bg-surface-background-primary',
                        focusRing,
                      )}
                    >
                      <table className="w-full table-fixed border-separate border-spacing-0 font-sans">
                        <caption className="sr-only">Composed</caption>
                        <Table.Header>
                          <Table.Row>
                            <Table.Head>Name</Table.Head>
                            <Table.Head align="right">Seats</Table.Head>
                          </Table.Row>
                        </Table.Header>
                        <Table.Body>
                          {TEAM.map((person) => (
                            <Table.Row key={person.id}>
                              <Table.Cell>{person.name}</Table.Cell>
                              <Table.Cell align="right">{person.seats}</Table.Cell>
                            </Table.Row>
                          ))}
                        </Table.Body>
                        <Table.Footer>
                          <Table.Row>
                            <Table.Cell>Total</Table.Cell>
                            <Table.Cell align="right">
                              {TEAM.reduce((sum, person) => sum + person.seats, 0)}
                            </Table.Cell>
                          </Table.Row>
                        </Table.Footer>
                      </table>
                    </div>
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Frame',
                'The rounded, bordered scroll region. It takes focus so a wide table can be scrolled from the keyboard.',
              ],
              [
                'Header',
                'The column labels, 32px tall at every density, in Content/Subtle. It sticks to the top when the frame scrolls.',
              ],
              [
                'Sort control',
                'A small ghost button after a sortable column’s label, with an arrow for its state.',
              ],
              ['Resize handle', 'A grip on a column’s right edge, when the table is resizable.'],
              ['Row', 'A rule at its top edge; the first row’s rule is the line under the header.'],
              [
                'Cell',
                'The value, with a checkbox and an expand chevron in the first cell when those are on.',
              ],
              [
                'Group heading',
                'A 36px row on Background Subtle: chevron, name, count and note. The whole row is the fold button.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            For a table the columns cannot describe, compose it from the parts the columns API
            renders through. They are presentation only: sorting, selection, expansion and folding
            are yours to keep, and you pass the controls in. Every row goes inside a header, body or
            footer.
          </Text>
          <TwoColumns
            label="Parts"
            first={160}
            head={['Part', 'Description']}
            rows={[
              [
                'Table.Header',
                <>
                  A <Code>{'<thead>'}</Code>.
                </>,
              ],
              [
                'Table.Body',
                <>
                  A <Code>{'<tbody>'}</Code>.
                </>,
              ],
              [
                'Table.Footer',
                <>
                  A <Code>{'<tfoot>'}</Code>, for a totals row.
                </>,
              ],
              [
                'Table.Row',
                <>
                  Takes <Code>selected</Code>, <Code>striped</Code>, <Code>hoverable</Code> and{' '}
                  <Code>clickable</Code>.
                </>,
              ],
              [
                'Table.Head',
                <>
                  Takes <Code>align</Code>, <Code>sortDirection</Code> with <Code>sortLabel</Code>{' '}
                  and <Code>onSort</Code>, <Code>selectionControl</Code> and{' '}
                  <Code>resizeHandle</Code>.
                </>,
              ],
              [
                'Table.Cell',
                <>
                  Takes <Code>align</Code>, <Code>numeric</Code>, <Code>layout</Code>,{' '}
                  <Code>selectionControl</Code>, <Code>expandControl</Code> and{' '}
                  <Code>rowTarget</Code>.
                </>,
              ],
              [
                'Table.GroupRow',
                <>
                  A group heading: <Code>colSpan</Code>, <Code>label</Code>, <Code>count</Code>,{' '}
                  <Code>note</Code>, <Code>open</Code> and <Code>onOpenChange</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Table/CLAUDE.md.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Set numbers in the mono face so a column of figures lines up on the decimal. A
                  cell holding a real number does it on its own; a column of formatted values like{' '}
                  <Code>$1.2M</Code> has to be marked numeric.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Match the density to the data. Compact suits a dense numeric table somebody scans down; spacious suits rows carrying a name and an avatar.',
            },
            {
              kind: 'do',
              text: 'Give a column a width when it should not just take an equal share. Columns are fixed rather than sized to their content, so an omitted width means one equal share with a 120px floor — right for most columns, wrong for a 64px icon column.',
            },
            {
              kind: 'do',
              text: 'Right-align a numeric column so the digits line up on the edge they are read from. Leave an identifier like an order number on the left — it reads as a label, not a quantity.',
            },
            {
              kind: 'do',
              text: 'Name every row checkbox after its row. Six boxes all called "Select row" is a list a screen reader cannot navigate.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Don't reach for a table when the fields vary from one item to the next. A table
                  promises that every row answers the same questions; use <Code>Card</Code> or a
                  list when they don't.
                </>
              ),
            },
            {
              kind: 'dont',
              text: "Don't turn on every feature at once. Sorting, selection, expansion and resizing each put another control in the row — add only the ones the table is actually for.",
            },
            {
              kind: 'dont',
              text: "Don't let the stripe carry meaning. It is a scanning aid, and it is deliberately quieter than hover and selection so those two still read on every other row.",
            },
            {
              kind: 'dont',
              text: "Don't reserve the sort spacer in a column that has no sort control. It holds the button's 32px open so a right-aligned value stays under its label; with no button above it the value just sits short of the edge.",
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            A table, not a grid: Tab moves through the controls in reading order, and there is no
            cell-by-cell arrow navigation.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves to the scroll region, then through the sort buttons, resize handles, checkboxes, expand chevrons and group headings in order.',
              ],
              [
                'Arrow keys',
                'On the focused region, scroll a table wider or taller than its frame.',
              ],
              [
                'Enter / Space',
                'Press the focused sort button, checkbox, chevron or group heading.',
              ],
              [
                '← / →',
                'On a focused resize handle, narrow or widen the column by 8px. With Shift, by 40px.',
              ],
              ['Home', 'On a focused resize handle, takes the column back to its floor.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Region',
                <>
                  The frame is <Code>role="region"</Code> named by <Code>label</Code>, which is also
                  the table’s caption. <Code>label</Code> is required, so a table cannot ship
                  unnamed.
                </>,
              ],
              [
                'Column headers',
                'Each <th> is named by its label alone, so a sortable, resizable column is not read as “Name Sort by Name Resize Name column” on every cell.',
              ],
              [
                'Sorting',
                <>
                  <Code>aria-sort</Code> on columns that can sort, and nowhere else. The button
                  reads “Sort by Name”, then “Sorted by Name, ascending”.
                </>,
              ],
              [
                'Selection',
                'Each checkbox is named “Select” plus rowLabel; the header’s is “Select all rows”, and is mixed when some are picked.',
              ],
              [
                'Expansion',
                <>
                  The chevron reads “Expand” or “Collapse” plus the row’s name, with{' '}
                  <Code>aria-expanded</Code> and <Code>aria-controls</Code> pointing at the panel.
                </>,
              ],
              [
                'Groups',
                <>
                  Each group is a <Code>{'<tbody>'}</Code> headed by a{' '}
                  <Code>{'<th scope="rowgroup">'}</Code>. Its button reads “Platform, 2 items, 35
                  seats between them”, with <Code>aria-expanded</Code>.
                </>,
              ],
              [
                'Resize handle',
                'A focusable separator, “Resize Name column”, with its width as the current value.',
              ],
              [
                'Pages',
                <>
                  <Code>rowCount</Code> and <Code>rowIndexStart</Code> write{' '}
                  <Code>aria-rowcount</Code> and <Code>aria-rowindex</Code>, so a paginated view can
                  say which row of how many there are, the header counted as row 1. A grouped table
                  writes neither.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1 and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). A
            selected row and a striped table’s hover are a translucent wash, which is not listed:
            what it composites over is the table’s own surface, and the measurement here lays a wash
            over the canvas.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Table`, built from the Button template: Overview, Properties, Accessibility. */
export function TablePage() {
  return (
    <ComponentPage
      title="Table"
      source="src/components/Table"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TablePlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
