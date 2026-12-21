import { useRef, useState } from 'react'
import type { DragEndEvent, DragOverEvent, DragStartEvent } from '@dnd-kit/core'
import { CircleCheck, CircleDashed, CircleDot } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { ContentBlock } from '../../../src/components/ContentBlock'
import {
  DragAndDrop,
  DragHandle,
  Sortable,
  findContainer,
  moveItem,
  reorder,
  type Containers,
} from '../../../src/components/DragAndDrop'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { DragAndDropPlayground, PeopleList } from './DragAndDropPlayground'
import { DRAG_DEFAULTS, PEOPLE, dragAndDropCode } from './dragAndDropCode'

const TASKS: Record<string, string> = {
  'task-1': 'Audit the color tokens',
  'task-2': 'Draw the drag handle',
  'task-3': 'Write the table record',
  'task-4': 'Measure the focus ring',
  'task-5': 'Name the neutral ramps',
}

const COLUMNS = [
  { id: 'todo', name: 'Todo', icon: CircleDashed },
  { id: 'doing', name: 'In Progress', icon: CircleDot },
  { id: 'done', name: 'Done', icon: CircleCheck },
]

const BOARD: Containers<string> = {
  todo: ['task-1', 'task-2', 'task-3'],
  doing: ['task-4'],
  done: ['task-5'],
}

const boardCode = `const [columns, setColumns] = useState(board)
const snapshot = useRef(board)

<DragAndDrop
  onDragStart={() => (snapshot.current = columns)}
  // Crossing into another column moves the card while it is still carried.
  onDragOver={({ active, over }) => {
    if (!over) return
    setColumns((current) => {
      const from = findContainer(current, active.id)
      const to = findContainer(current, over.id)
      return !from || !to || from === to ? current : moveItem(current, active.id, over.id)
    })
  }}
  // Dropping settles its place inside the column.
  onDragEnd={({ active, over }) => {
    if (over) setColumns((current) => moveItem(current, active.id, over.id))
  }}
  // Escape puts everything back.
  onDragCancel={() => setColumns(snapshot.current)}
>
  {COLUMNS.map((column) => (
    <ContentBlock key={column.id}>
      <ContentBlock.Header
        icon={column.icon}
        titleSlot={<Badge color="neutral">{columns[column.id].length}</Badge>}
      >
        {column.name}
      </ContentBlock.Header>
      <ContentBlock.Content className="flex-1">
        <Sortable
          id={column.id}
          label={column.name}
          items={columns[column.id]}
          role="list"
          aria-label={column.name}
          className="flex min-h-24 flex-1 flex-col gap-2 rounded-md"
        >
          {columns[column.id].map((id) => (
            <Sortable.Item key={id} id={id} label={tasks[id]} role="listitem">
              <Card padding={2} className="flex-row items-center gap-2">
                <DragHandle />
                <span>{tasks[id]}</span>
              </Card>
            </Sortable.Item>
          ))}
        </Sortable>
      </ContentBlock.Content>
    </ContentBlock>
  ))}
</DragAndDrop>`

/** The `Kanban` story, cut to three columns of plain cards: moving between containers. */
function Board() {
  const [columns, setColumns] = useState(BOARD)
  const snapshot = useRef(BOARD)
  return (
    <DragAndDrop
      onDragStart={() => {
        snapshot.current = columns
      }}
      onDragOver={({ active, over }: DragOverEvent) => {
        if (!over) return
        setColumns((current) => {
          const from = findContainer(current, active.id)
          const to = findContainer(current, over.id)
          if (!from || !to || from === to) return current
          return moveItem(current, active.id, over.id)
        })
      }}
      onDragEnd={({ active, over }: DragEndEvent) => {
        if (!over) return
        setColumns((current) => moveItem(current, active.id, over.id))
      }}
      onDragCancel={() => setColumns(snapshot.current)}
    >
      <div className="grid w-full gap-3 md:grid-cols-3">
        {COLUMNS.map((column) => (
          <ContentBlock key={column.id}>
            <ContentBlock.Header
              icon={column.icon}
              titleSlot={<Badge color="neutral">{columns[column.id].length}</Badge>}
            >
              {column.name}
            </ContentBlock.Header>
            <ContentBlock.Content className="flex-1">
              <Sortable
                id={column.id}
                label={column.name}
                items={columns[column.id]}
                role="list"
                aria-label={column.name}
                className="flex min-h-24 flex-1 flex-col gap-2 rounded-md"
              >
                {columns[column.id].map((id) => (
                  <Sortable.Item key={id} id={id} label={TASKS[id]} role="listitem">
                    <Card padding={2} className="flex-row items-center gap-2">
                      <DragHandle />
                      <span>{TASKS[id]}</span>
                    </Card>
                  </Sortable.Item>
                ))}
              </Sortable>
            </ContentBlock.Content>
          </ContentBlock>
        ))}
      </div>
    </DragAndDrop>
  )
}

const overlayCode = `const [active, setActive] = useState<string | null>(null)

<DragAndDrop
  onDragStart={({ active }) => setActive(String(active.id))}
  onDragCancel={() => setActive(null)}
  onDragEnd={(event) => {
    setActive(null)
    handleDragEnd(event)
  }}
>
  <Sortable id="people" label="People" items={items} render={<ul aria-label="People" />}>
    {/* the same rows */}
  </Sortable>
  <DragAndDrop.Overlay>
    {active ? (
      <Card padding={2} className="flex-row items-center gap-2 shadow-medium">
        <DragHandle label={active} aria-hidden="true" tabIndex={-1} />
        <span>{active}</span>
      </Card>
    ) : null}
  </DragAndDrop.Overlay>
</DragAndDrop>`

/** The `WithOverlay` story: the row stays put at half opacity while a copy is carried. */
function OverlayList() {
  const [items, setItems] = useState(PEOPLE)
  const [active, setActive] = useState<string | null>(null)
  return (
    <DragAndDrop
      onDragStart={({ active }: DragStartEvent) => setActive(String(active.id))}
      onDragCancel={() => setActive(null)}
      onDragEnd={({ active, over }: DragEndEvent) => {
        setActive(null)
        if (!over || active.id === over.id) return
        setItems((current) =>
          reorder(current, current.indexOf(String(active.id)), current.indexOf(String(over.id))),
        )
      }}
    >
      <Sortable
        id="crew"
        label="Crew"
        items={items}
        render={<ul aria-label="Crew" />}
        className="flex w-72 max-w-full flex-col gap-2"
      >
        {items.map((name) => (
          <Sortable.Item key={name} id={name} label={name} render={<li />}>
            <Card padding={2} className="flex-row items-center gap-2">
              <DragHandle />
              <span>{name}</span>
            </Card>
          </Sortable.Item>
        ))}
      </Sortable>
      <DragAndDrop.Overlay>
        {active ? (
          <Card padding={2} className="flex-row items-center gap-2 shadow-medium">
            <DragHandle label={active} aria-hidden="true" tabIndex={-1} />
            <span>{active}</span>
          </Card>
        ) : null}
      </DragAndDrop.Overlay>
    </DragAndDrop>
  )
}

/** The tokens a drag paints with (`DragAndDrop/styles.ts`, the ghost Button). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Grip',
    foreground: 'action-ghost-foreground',
    background: 'surface-background-primary',
    against: 'The ghost Button’s grip glyph on the card it sits in.',
    minimum: 3,
  },
  {
    part: 'Drop ring',
    foreground: 'surface-border-emphasized',
    background: 'surface-canvas',
    against: 'The 2px ring on the item or empty container a drag is over.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-background-primary',
    against: 'The outer ring on the focused grip, against the card.',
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
          storybook="components-draganddrop--sortable-list"
          code={dragAndDropCode(DRAG_DEFAULTS)}
          description="A list reordered by dragging. A pointer can grab the row anywhere; a keyboard focuses the grip, presses Space, moves with the arrow keys and presses Space again."
          preview={<PeopleList />}
        />,
        <ComponentUsage key="usage" name="DragAndDrop" registry="drag-and-drop">
          DragAndDrop reorders items in a list, moves them between containers like the columns of a
          board, and drops new ones in from a palette. It is built on dnd-kit, with a keyboard path
          and spoken announcements for every drag. The state is yours: the drag reports into it. For
          a short, static list, a move up and move down pair is smaller.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-board"
              title="Sortable — Between containers"
              subtitle="A board of columns"
            >
              <ExampleCard
                storybook="components-draganddrop--kanban"
                code={boardCode}
                description="Each column is a Sortable. onDragOver moves a card into the column it is carried over, so the counts follow; onDragEnd settles it; Escape restores the snapshot."
                preview={<Board />}
              />
            </Example>
            <Example
              id="example-overlay"
              title="DragAndDrop.Overlay — A carried copy"
              subtitle="For leaving a scroll container"
            >
              <ExampleCard
                surface="primary"
                storybook="components-draganddrop--with-overlay"
                code={overlayCode}
                description="The row stays in the list at half opacity as the placeholder, and a copy rides on the overlay layer, portalled to the body, so a scroll container cannot clip it. Only for that case; otherwise the item itself moves."
                preview={<OverlayList />}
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
                'Container',
                'A Sortable: a list or a column, with a 2px inset ring when a drag is over it empty.',
              ],
              [
                'Item',
                'A Sortable.Item around your card. Lifted, it fades to 50% with a medium shadow; under a drag, it takes the drop ring.',
              ],
              [
                'Grip',
                'A ghost icon Button with a vertical grip glyph. The keyboard’s way in, and a finger’s.',
              ],
              ['Card', 'Yours, inside the item. A ClickableCard keeps its click.'],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <TwoColumns
            label="Parts"
            first={176}
            head={['Part', 'Description']}
            rows={[
              [
                'Sortable',
                <>
                  A container. <Code>id</Code>, <Code>label</Code> and <Code>items</Code> are
                  required; <Code>capacity</Code> refuses more, <Code>strategy</Code> defaults to a
                  vertical list, and <Code>render</Code> makes it a <Code>{'<ul>'}</Code>.
                </>,
              ],
              [
                'Sortable.Item',
                <>
                  One item: <Code>id</Code>, <Code>label</Code>, <Code>disabled</Code> and{' '}
                  <Code>render</Code>.
                </>,
              ],
              [
                'DragHandle',
                <>
                  The grip. Named “Move” plus the item’s label, or its own <Code>label</Code>{' '}
                  outside an item; <Code>size</Code> is the Button’s.
                </>,
              ],
              [
                'DragAndDrop.Source',
                <>
                  Something dragged in without leaving, like a palette tile: <Code>id</Code>,{' '}
                  <Code>label</Code>, <Code>data</Code>, <Code>disabled</Code>, <Code>render</Code>.
                </>,
              ],
              [
                'DragAndDrop.Overlay',
                'A copy carried on the overlay layer, for an item that has to leave a scroll container.',
              ],
              [
                'Helpers',
                <>
                  <Code>reorder</Code>, <Code>moveItem</Code>, <Code>moveBetweenContainers</Code>{' '}
                  and <Code>findContainer</Code> for the state; the board and span helpers for a
                  dashboard of resizable rows.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/DragAndDrop/CLAUDE.md.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Give every item and container a name that says what it is (<Code>label</Code>).
                  The grip is named after it and the screen reader reads it; an id is not a name.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Put the grip beside a clickable card inside the item, never inside it. The item wrapper is what lets the two coexist.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Keep the container state yourself and let the drag report into it: one handler for
                  crossing a boundary (<Code>onDragOver</Code>), one for settling (
                  <Code>onDragEnd</Code>), and a snapshot so Escape can put everything back.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Mark a control that must not start a drag — a remove button, a menu trigger — so a
                  press on it stays a press (<Code>data-drag-ignore</Code>).
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Give a container that has a limit a <Code>capacity</Code>, and one that can empty
                  a minimum height. A full row refuses a fifth block; an emptied row keeps a place
                  to come back to.
                </>
              ),
            },
            {
              kind: 'dont',
              text: (
                <>
                  Don't make a draggable card a link. A link is natively draggable and the browser's
                  own drag wins; use a click action instead (<Code>onClick</Code>, or take
                  responsibility for <Code>draggable={'{false}'}</Code>).
                </>
              ),
            },
            {
              kind: 'dont',
              text: "Don't put a ring on the card inside the item. The drop ring belongs on the item wrapper, where it cannot fight the card's focus ring.",
            },
            {
              kind: 'dont',
              text: (
                <>
                  Don't reach for the overlay by default. The item itself moves, on the motion
                  tokens; the overlay copy (<Code>DragAndDrop.Overlay</Code>) is only for an item
                  carried out of a scroll container.
                </>
              ),
            },
            {
              kind: 'dont',
              text: "Don't reach for this to reorder a short, static list — a move up / move down pair is smaller, and a keyboard user does not have to learn a mode.",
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
            The grip is the keyboard’s way in. Picking up is a mode: the arrow keys move the item
            until it is dropped or put back.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Tab', 'Moves between grips, and to any control in a card.'],
              ['Space / Enter', 'On a grip, picks the item up. While carrying it, drops it.'],
              [
                'Arrow keys',
                'While carrying, move the item to the next place in the list, or into the next container.',
              ],
              ['Escape', 'Puts the item back where it was picked up.'],
              ['Tab, while carrying', 'Drops the item where it is, as Space does.'],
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
                'Grip',
                <>
                  A button named “Move Alice”, with <Code>aria-roledescription="sortable"</Code> and
                  a description: “Press Space to pick this up. Use the arrow keys to move it. Press
                  Space again to drop it, or Escape to put it back.”
                </>,
              ],
              [
                'Live region',
                'Each step is spoken: “Picked up Alice.”, “Alice is over People, position 2 of 5.”, “Alice dropped in People, position 3 of 5.”, “Move cancelled. Alice is back where it was.”',
              ],
              [
                'Names',
                <>
                  Every message uses the item’s and container’s <Code>label</Code>, never their id.
                </>,
              ],
              [
                'Structure',
                <>
                  With <Code>render</Code> or <Code>role</Code>, a container is still a list and an
                  item a list item, so the count and position are read as usual.
                </>,
              ],
              ['Focus', 'Comes back to the grip that was dropped, in its new place.'],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. The grip identifies a control and the rings show where focus or a drop is,
            so each needs 3:1 (WCAG 2.2 AA, 1.4.11). The lifted item’s 50% fade is exempt: the item
            is mid-move, and the live region says where it is.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / DragAndDrop`, built from the Button template: Overview, Properties, Accessibility. */
export function DragAndDropPage() {
  return (
    <ComponentPage
      title="DragAndDrop"
      source="src/components/DragAndDrop"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <DragAndDropPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
