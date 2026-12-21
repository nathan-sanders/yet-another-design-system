import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Pagination } from '../../../src/components/Pagination'
import { Table, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { PaginationPlayground } from './PaginationPlayground'

const heroCode = `<Pagination totalItems={100} />`

const partsCode = `<Pagination totalItems={100} hasRange={false} aria-label="No range" />
<Pagination totalItems={100} hasPageJump={false} aria-label="No page jump" />
<Pagination totalItems={100} hasNavigation={false} aria-label="No navigation" />`

const boundariesCode = `<Pagination totalItems={95} defaultPage={10} aria-label="Last page" />
<Pagination totalItems={0} aria-label="Empty" />`

const tableCode = `const [page, setPage] = useState(1)
const [pageSize, setPageSize] = useState(10)
const start = (page - 1) * pageSize

<Table
  label="Accounts"
  idKey="id"
  columns={columns}
  data={rows.slice(start, start + pageSize)}
  rowCount={rows.length}
  rowIndexStart={start + 1}
/>
<Pagination
  aria-label="Accounts pagination"
  totalItems={rows.length}
  page={page}
  onPageChange={setPage}
  pageSize={pageSize}
  onPageSizeChange={setPageSize}
/>`

interface Account extends Record<string, unknown> {
  id: string
  name: string
  region: string
  seats: number
}

/** The stories' 42 accounts. */
const ACCOUNTS: Account[] = Array.from({ length: 42 }, (_, index) => ({
  id: String(index + 1),
  name: `Account ${index + 1}`,
  region: ['Platform', 'Product', 'Infrastructure'][index % 3],
  seats: (index % 7) * 12 + 4,
}))

const ACCOUNT_COLUMNS: TableColumn<Account>[] = [
  { key: 'name', header: 'Name' },
  { key: 'region', header: 'Region' },
  { key: 'seats', header: 'Seats' },
]

/** The `WithTable` story: the caller slices, and the two share only the counts. */
function PaginatedTable() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const start = (page - 1) * pageSize

  return (
    <div className="flex w-full flex-col gap-3">
      <Table
        label="Accounts"
        idKey="id"
        columns={ACCOUNT_COLUMNS}
        data={ACCOUNTS.slice(start, start + pageSize)}
        rowCount={ACCOUNTS.length}
        rowIndexStart={start + 1}
      />
      <Pagination
        aria-label="Accounts pagination"
        totalItems={ACCOUNTS.length}
        page={page}
        onPageChange={setPage}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
      />
    </div>
  )
}

const CONTRAST: ContrastPair[] = [
  {
    part: 'Range and count',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'The range and “of 10 pages” on Canvas.',
  },
  {
    part: 'On a card',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'The same text on Background Primary.',
  },
  {
    part: 'Arrows',
    foreground: 'action-ghost-foreground',
    background: 'surface-canvas',
    against: 'The ghost buttons’ icons on Canvas. Disabled at an end of the set, and exempt there.',
    minimum: 3,
  },
  {
    part: 'Select border',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'The edge that marks each Select as a control.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'Outer ring on Canvas.',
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
          storybook="components-pagination--playground"
          code={heroCode}
          description="All four parts: the range, the page size, the page jump and the arrows. The counts are all it needs."
          preview={
            <div className="w-full">
              <Pagination totalItems={100} />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Pagination" registry="pagination">
          Pagination says where you are in a set and moves you through it a page at a time. Put it
          directly under what it pages, usually a Table: it takes counts, not rows, so slicing the
          data stays with you. For a set short enough to scroll, leave it out.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-parts"
              title="Pagination — Parts"
              subtitle="Turn off what you can’t serve"
            >
              <ExampleCard
                storybook="components-pagination--all-variants"
                code={partsCode}
                description={
                  <>
                    Each part has a switch. <Code>hasNavigation</Code> takes the page jump and the
                    arrows with it, since they are one group. Each bar names itself, because two
                    landmarks called Pagination can’t be told apart.
                  </>
                }
                preview={
                  <div className="flex w-full flex-col gap-6">
                    <Pagination totalItems={100} hasRange={false} aria-label="No range" />
                    <Pagination totalItems={100} hasPageJump={false} aria-label="No page jump" />
                    <Pagination totalItems={100} hasNavigation={false} aria-label="No navigation" />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-boundaries"
              title="Pagination — Boundaries"
              subtitle="A short last page and an empty set"
            >
              <ExampleCard
                storybook="components-pagination--boundaries"
                code={boundariesCode}
                description="95 items end at 95 on the last page, not 100. An empty set still has a page 1, with both arrows off, so it reads as empty rather than broken."
                preview={
                  <div className="flex w-full flex-col gap-6">
                    <Pagination
                      totalItems={95}
                      defaultPage={10}
                      defaultPageSize={10}
                      aria-label="Last page"
                    />
                    <Pagination totalItems={0} defaultPageSize={10} aria-label="Empty" />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-table"
              title="Pagination — With a table"
              subtitle="The composition it was built for"
            >
              <ExampleCard
                storybook="components-pagination--with-table"
                code={tableCode}
                description={
                  <>
                    The bar sits under the table, outside its border. You slice the rows; the two
                    share only <Code>rowCount</Code> and <Code>rowIndexStart</Code>, so a screen
                    reader says “row 12 of 42” on page 2.
                  </>
                }
                preview={<PaginatedTable />}
              />
            </Example>
            <Example
              id="example-narrow"
              title="Pagination — Narrow"
              subtitle="It wraps rather than hiding anything"
            >
              <ExampleCard
                storybook="components-pagination--narrow"
                code={`<div className="w-80">\n  <Pagination totalItems={100} aria-label="Narrow" />\n</div>`}
                description="In a 320px column the right-hand group moves to a second line and stays flush right. Nothing is dropped."
                preview={
                  <div className="w-80">
                    <Pagination totalItems={100} aria-label="Narrow" />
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
            first={140}
            rows={[
              [
                'Range',
                <>
                  “1 – 10 of 100 items”, worked out from the counts and announced as it changes.{' '}
                  <Code>hasRange</Code>.
                </>,
              ],
              [
                'Page size',
                <>
                  A Select of <Code>pageSizeOptions</Code>, “10 per page”. <Code>hasPageSize</Code>.
                </>,
              ],
              [
                'Page jump',
                <>
                  A Select of every page, then “of 10 pages”. <Code>hasPageJump</Code>.
                </>,
              ],
              ['Previous and next', 'Two ghost icon buttons, off at the first and last page.'],
              [
                'Navigation group',
                <>
                  The page jump and the arrows, held to the right edge on whichever line they land
                  on. <Code>hasNavigation</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Pagination/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Put it directly under the thing it pages, outside that thing’s border. It draws no chrome of its own, so it reads as belonging to what is above it.',
            },
            {
              kind: 'do',
              text: 'Keep the range visible. It is the only part that says how much there is, and it is what tells somebody whether paging through is worth it.',
            },
            {
              kind: 'do',
              text: 'Turn off the parts you cannot serve. A set whose total nobody has counted has no range and no page count, and the arrows still work.',
            },
            {
              kind: 'do',
              text: 'Wire it to Table with rowCount and rowIndexStart. Without them a screen reader announces “row 3” on page 4, true of the page and false of the data.',
            },
            {
              kind: 'do',
              text: 'Give every bar on a page its own aria-label. Two landmarks called “Pagination” can’t be told apart in a landmark list.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for a set somebody would rather scroll. Under a screenful of rows, paging adds a decision without removing any work.',
            },
            {
              kind: 'dont',
              text: 'Do not leave the page select on for thousands of pages. Past a few hundred it is a wall of numbers, and the arrows and the range are enough.',
            },
            {
              kind: 'dont',
              text: 'Do not stretch it wider than the thing it pages. The arrows belong under that thing’s right edge, not the window’s.',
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
            The bar is two Selects and two Buttons in reading order. Each keeps its own keys.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Moves through the page-size Select, the page Select, Previous and Next. An arrow that is off at an end of the set is skipped.',
              ],
              ['Enter or Space', 'On an arrow, moves one page. On a Select, opens it.'],
              [
                'Up and down arrows',
                'On a closed Select, open it. In the open list, move between options; Enter picks one and Escape closes it.',
              ],
              [
                'Typing',
                'On a closed Select, picks the option that matches without opening the list.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            first={140}
            rows={[
              [
                'Landmark',
                <>
                  A <Code>{'<nav>'}</Code> named Pagination, or your <Code>aria-label</Code>. Give
                  each bar on a page its own name.
                </>,
              ],
              [
                'Range',
                <>
                  A polite live region (<Code>aria-live="polite"</Code>, <Code>aria-atomic</Code>),
                  so paging announces the new range, such as “11 – 20 of 100 items”.
                </>,
              ],
              [
                'Selects',
                'Named Items per page and Page, written out rather than borrowed from the text beside them.',
              ],
              [
                'Arrows',
                'Buttons named Previous page and Next page. At an end of the set the one that goes nowhere is disabled and announced as unavailable.',
              ],
              [
                'With a table',
                <>
                  Pass the table <Code>rowCount</Code> and <Code>rowIndexStart</Code>, or it
                  announces “row 3” on page 4: true of the page, false of the data.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp. Text needs
            4.5:1, and an icon or border that identifies a control 3:1 (WCAG 2.2 AA, 1.4.3 and
            1.4.11). The Selects’ own text is measured on the Select page.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** The Pagination page: Overview, Properties and Accessibility, from its record and stories. */
export function PaginationPage() {
  return (
    <ComponentPage
      title="Pagination"
      source="src/components/Pagination"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <PaginationPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
