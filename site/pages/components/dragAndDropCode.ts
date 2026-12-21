import { jsxBlock } from '../../docs/jsxCode'
/**
 * The DragAndDrop playground's state and the code it writes, as plain data so
 * `dragAndDropCode.test.ts` can check it without a browser.
 */

/** Pixels a pointer travels before a press becomes a drag. 0 starts one on contact. */
export const DISTANCES = ['0', '4', '8', '16'] as const
/** dnd-kit's four collision strategies, each exported from `@dnd-kit/core`. */
export const COLLISIONS = [
  'closestCorners',
  'closestCenter',
  'pointerWithin',
  'rectIntersection',
] as const

/** The stories' list. */
export const PEOPLE = ['Alice', 'Bob', 'Carol', 'Dan', 'Eve']

export interface DragAndDropValues {
  activationDistance: (typeof DISTANCES)[number]
  collisionDetection: (typeof COLLISIONS)[number]
}

export const DRAG_DEFAULTS: DragAndDropValues = {
  activationDistance: '4',
  collisionDetection: 'closestCorners',
}

/** The one handler a single list needs: settle the order where the item was dropped. */
export const HANDLER_CODE = `const [items, setItems] = useState(["Alice", "Bob", "Carol", "Dan", "Eve"])

function handleDragEnd({ active, over }: DragEndEvent) {
  if (!over || active.id === over.id) return
  setItems((current) =>
    reorder(current, current.indexOf(String(active.id)), current.indexOf(String(over.id))),
  )
}`

export const LIST_CODE = `<Sortable
  id="people"
  label="People"
  items={items}
  render={<ul aria-label="People" />}
  className="flex w-72 flex-col gap-2"
>
  {items.map((name) => (
    <Sortable.Item key={name} id={name} label={name} render={<li />}>
      <Card padding={2} className="flex-row items-center gap-2">
        <DragHandle />
        <span>{name}</span>
      </Card>
    </Sortable.Item>
  ))}
</Sortable>`

/** The code for what the preview shows: the state, then the list, defaults left out. */
export function dragAndDropCode(values: DragAndDropValues) {
  const d = DRAG_DEFAULTS
  const element = jsxBlock(
    'DragAndDrop',
    [
      values.activationDistance !== d.activationDistance &&
        `activationDistance={${values.activationDistance}}`,
      values.collisionDetection !== d.collisionDetection &&
        `collisionDetection={${values.collisionDetection}}`,
      'onDragEnd={handleDragEnd}',
    ],
    LIST_CODE,
  )
  return `${HANDLER_CODE}\n\n${element}`
}
