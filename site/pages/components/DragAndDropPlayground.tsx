import { useState } from 'react'
import {
  closestCenter,
  closestCorners,
  pointerWithin,
  rectIntersection,
  type CollisionDetection,
} from '@dnd-kit/core'

import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { DragAndDrop, DragHandle, Sortable, reorder } from '../../../src/components/DragAndDrop'
import { ChoiceControl, Playground, union, type PropRow } from '../../docs/Playground'
import {
  COLLISIONS,
  DISTANCES,
  DRAG_DEFAULTS,
  PEOPLE,
  dragAndDropCode,
  type DragAndDropValues,
} from './dragAndDropCode'

const STRATEGIES: Record<DragAndDropValues['collisionDetection'], CollisionDetection> = {
  closestCorners,
  closestCenter,
  pointerWithin,
  rectIntersection,
}

/** The `SortableList` story: five people, reordered by the grip or the whole row. */
export function PeopleList({
  activationDistance = 4,
  collisionDetection = closestCorners,
  label = 'People',
}: {
  activationDistance?: number
  collisionDetection?: CollisionDetection
  label?: string
}) {
  const [items, setItems] = useState(PEOPLE)
  return (
    <DragAndDrop
      activationDistance={activationDistance}
      collisionDetection={collisionDetection}
      onDragEnd={({ active, over }) => {
        if (!over || active.id === over.id) return
        setItems((current) =>
          reorder(current, current.indexOf(String(active.id)), current.indexOf(String(over.id))),
        )
      }}
    >
      <Sortable
        id="people"
        label={label}
        items={items}
        render={<ul aria-label={label} />}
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
    </DragAndDrop>
  )
}

/**
 * The Properties tab: a live sortable list, the code for it, and a table of
 * the root's own props with a control for each.
 */
export function DragAndDropPlayground() {
  const [values, setValues] = useState(DRAG_DEFAULTS)
  const set =
    <K extends keyof DragAndDropValues>(key: K) =>
    (value: DragAndDropValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'activationDistance',
      type: 'number',
      description:
        'How far, in pixels, a pointer travels before a press becomes a drag. Defaults to 4, which keeps a click on a card inside an item a click.',
      control: (
        <ChoiceControl
          label="activationDistance"
          value={values.activationDistance}
          options={DISTANCES}
          onChange={set('activationDistance')}
        />
      ),
    },
    {
      name: 'collisionDetection',
      type: 'CollisionDetection',
      description: (
        <>
          How the drop target is chosen, one of dnd-kit’s strategies: {union(COLLISIONS)}. Defaults
          to closestCorners, which suits lists and columns.
        </>
      ),
      control: (
        <ChoiceControl
          label="collisionDetection"
          value={values.collisionDetection}
          options={COLLISIONS}
          onChange={set('collisionDetection')}
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      preview={
        <PeopleList
          key={`${values.activationDistance}-${values.collisionDetection}`}
          activationDistance={Number(values.activationDistance)}
          collisionDetection={STRATEGIES[values.collisionDetection]}
        />
      }
      code={dragAndDropCode(values)}
      rows={rows}
      nameWidth={176}
      typeWidth={170}
      note={
        <>
          The root passes the rest of dnd-kit’s <Code>DndContext</Code> props through:{' '}
          <Code>onDragStart</Code>, <Code>onDragOver</Code>, <Code>onDragEnd</Code> and{' '}
          <Code>onDragCancel</Code>, where the state is yours to keep. Sensors, measuring and the
          announcements are fixed. <Code>Sortable</Code>, <Code>Sortable.Item</Code>,{' '}
          <Code>DragHandle</Code>, <Code>DragAndDrop.Source</Code> and{' '}
          <Code>DragAndDrop.Overlay</Code> take their own props, under Parts on the Overview.
        </>
      }
    />
  )
}
