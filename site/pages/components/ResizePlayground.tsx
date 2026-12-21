import { useState, type CSSProperties } from 'react'

import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { ResizeHandle } from '../../../src/components/Resize'
import { Text } from '../../../src/components/Text'
import {
  ChoiceControl,
  Playground,
  TextControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  ORIENTATIONS,
  PIXELS,
  RANGES,
  RESIZE_START,
  SIZED,
  VALUE_TEXTS,
  numbers,
  resizeCode,
  type ResizeValues,
} from './resizeCode'

/**
 * Two cards and the handle between them, as the stories draw it: the handle
 * is the 12px gap, and the card it sizes takes its width or height from a
 * custom property a utility reads back, never an inline `width`.
 */
export function ResizeDemo({
  values,
  onResize,
}: {
  values: ResizeValues
  onResize: (next: number) => void
}) {
  const n = numbers(values)
  const vertical = values.orientation === 'vertical'
  const after = values.sized === 'after'
  const sizedName = vertical ? (after ? 'Details' : 'Sidebar') : 'Preview'
  const otherName = vertical ? (after ? 'Page' : 'Content') : 'Details'

  const sized = (
    <Card className={vertical ? 'w-(--size) shrink-0' : 'h-(--size) shrink-0'}>
      <Text weight="semibold" color="emphasized">
        {sizedName}
      </Text>
      <Text color="subtle">
        {n.value}px {vertical ? 'wide' : 'tall'}
      </Text>
    </Card>
  )
  const other = (
    <Card className={vertical ? 'min-w-0 flex-1' : undefined}>
      <Text weight="semibold" color="emphasized">
        {otherName}
      </Text>
      <Text color="subtle">Takes the rest.</Text>
    </Card>
  )
  const handle = (
    <ResizeHandle
      label={values.label}
      orientation={values.orientation}
      value={n.value}
      min={n.min}
      max={n.max}
      unit={n.unit}
      step={n.step}
      largeStep={n.largeStep}
      valueText={values.valueText === PIXELS ? (value) => `${value} pixels` : undefined}
      sized={values.sized}
      onResize={onResize}
    />
  )

  return (
    <div
      className={vertical ? 'flex h-48 w-full' : 'flex w-full flex-col'}
      style={{ '--size': `${n.value}px` } as CSSProperties}
    >
      {after ? other : sized}
      {handle}
      {after ? sized : other}
    </div>
  )
}

/** A demo that holds its own size, for the Overview's cards. */
export function ResizeExample({ start }: { start: ResizeValues }) {
  const [values, setValues] = useState(start)
  return (
    <ResizeDemo
      values={values}
      onResize={(next) => setValues((current) => ({ ...current, value: String(next) }))}
    />
  )
}

/**
 * The Properties tab: a live handle between two cards, the code for it, and
 * a table of every prop with a control that sets it.
 */
export function ResizePlayground() {
  const [values, setValues] = useState(RESIZE_START)
  const set =
    <K extends keyof ResizeValues>(key: K) =>
    (value: ResizeValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'string',
      description:
        'What it resizes: the accessible name. “Resize Revenue”, “Resize Main”. Required.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'orientation',
      type: union(ORIENTATIONS),
      description:
        'Required. Vertical sits between two blocks and changes a width; horizontal sits under a row and changes a height. Switching it here also switches the range.',
      control: (
        <ChoiceControl
          label="orientation"
          value={values.orientation}
          options={ORIENTATIONS}
          // Each orientation brings the stories' range for it, so the preview stays in its box.
          onChange={(orientation) =>
            setValues((current) => ({ ...current, orientation, ...RANGES[orientation] }))
          }
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'value',
      type: 'number',
      description:
        'The current size, in the caller’s unit. Required and controlled: the handle reports the next one through onResize. Drag the handle or type here.',
      control: <TextControl label="value" value={values.value} onChange={set('value')} numeric />,
    },
    {
      name: 'min',
      type: 'number',
      description: 'The floor. Required; the handle clamps to it, and Home goes to it.',
      control: <TextControl label="min" value={values.min} onChange={set('min')} numeric />,
    },
    {
      name: 'max',
      type: 'number',
      description: 'The ceiling. Required; the handle clamps to it, and End goes to it.',
      control: <TextControl label="max" value={values.max} onChange={set('max')} numeric />,
    },
    {
      name: 'unit',
      type: 'number | (() => number)',
      description:
        'How many pixels one unit of value is. Defaults to 1, for a pixel value. For a column span, pass a function: it is read when a drag starts, so it can measure the grid then.',
      control: <TextControl label="unit" value={values.unit} onChange={set('unit')} numeric />,
    },
    {
      name: 'step',
      type: 'number',
      description: 'How far one arrow key moves, in units. Defaults to 1.',
      control: <TextControl label="step" value={values.step} onChange={set('step')} numeric />,
    },
    {
      name: 'largeStep',
      type: 'number',
      description: 'How far Shift and an arrow key move, in units. Defaults to step.',
      control: (
        <TextControl
          label="largeStep"
          value={values.largeStep}
          onChange={set('largeStep')}
          placeholder="step"
          numeric
        />
      ),
    },
    {
      name: 'valueText',
      type: '(value: number) => string',
      description:
        'Reads the value for a screen reader in the user’s words: “6 of 12 columns”, “224 pixels”. Without it, the bare number.',
      control: (
        <ChoiceControl
          label="valueText"
          value={values.valueText}
          options={VALUE_TEXTS}
          onChange={set('valueText')}
        />
      ),
    },
    {
      name: 'sized',
      type: union(SIZED),
      description:
        'Which side of the handle the sized block is on. Defaults to before: the block to the left or above. After is a block on the far side, like a Panel, which grows as the handle moves toward the start.',
      control: (
        <ChoiceControl
          label="sized"
          value={values.sized}
          options={SIZED}
          onChange={set('sized')}
          labelOf={capitalize}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <ResizeDemo
          values={values}
          onResize={(next) => setValues((current) => ({ ...current, value: String(next) }))}
        />
      }
      code={resizeCode(values)}
      rows={rows}
      nameWidth={124}
      note={
        <>
          <Code>onResize</Code>, required, gets the next value on every step of a drag or key.{' '}
          <Code>onResizeStart</Code> and <Code>onResizeEnd</Code> bracket a pointer drag, and only
          that, so a caller can switch its size’s transition off while the pointer is down.{' '}
          <Code>className</Code> carries the handle’s width (<Code>w-2</Code> beside the rail) and
          its position. No other attributes pass through.
        </>
      }
    />
  )
}
