import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { StackedBar } from '../../../src/components/StackedBar'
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
  SEGMENT_SETS,
  SIZES,
  STACKED_BAR_DEFAULTS,
  stackedBarCode,
  type StackedBarValues,
} from './stackedBarCode'

/**
 * The Properties tab: a live StackedBar, the code for it, and a table of
 * every prop a reader sets with a control for each.
 */
export function StackedBarPlayground() {
  const [values, setValues] = useState(STACKED_BAR_DEFAULTS)
  const set =
    <K extends keyof StackedBarValues>(key: K) =>
    (value: StackedBarValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const segments = SEGMENT_SETS[values.segments]

  const rows: PropRow[] = [
    {
      name: 'segments',
      type: 'StackedBarSegment[]',
      description: 'The parts, in the order they are drawn. Empty ones are skipped.',
      control: (
        <ChoiceControl
          label="segments"
          value={values.segments}
          options={Object.keys(SEGMENT_SETS) as (keyof typeof SEGMENT_SETS)[]}
          onChange={set('segments')}
        />
      ),
    },
    {
      name: 'label',
      type: 'string',
      description: 'What the bar shows. The accessible name adds each part and its share.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'decorative',
      type: 'boolean',
      description:
        'Hides the bar from assistive technology, in place of a label, when the figures are in text beside it.',
      control: (
        <ToggleControl
          label="decorative"
          checked={values.decorative}
          onChange={set('decorative')}
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'Defaults to default, 16px. Small is 8px, for a table cell or a row of text.',
      control: (
        <ChoiceControl
          label="size"
          value={values.size}
          options={SIZES}
          onChange={set('size')}
          labelOf={capitalize}
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      nameWidth={124}
      typeWidth={190}
      preview={
        <div className="w-80">
          {values.decorative ? (
            <StackedBar decorative segments={segments} size={values.size} />
          ) : (
            <StackedBar label={values.label} segments={segments} size={values.size} />
          )}
        </div>
      }
      code={stackedBarCode(values)}
      rows={rows}
      note={
        <>
          <Code>label</Code> and <Code>decorative</Code> are one or the other: the type refuses
          both, and refuses neither. <Code>formatValue</Code> rewrites each part’s value in the
          accessible name, a percent by default. <Code>className</Code> and the other{' '}
          <Code>div</Code> attributes go on the bar.
        </>
      }
    />
  )
}
