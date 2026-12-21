import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Divider } from '../../../src/components/Divider'
import { ChoiceControl, Playground, capitalize, union, type PropRow } from '../../docs/Playground'
import {
  DIVIDER_DEFAULTS,
  EMPHASES,
  LINE_STYLES,
  ORIENTATIONS,
  dividerCode,
  type DividerValues,
} from './dividerCode'

/** The Properties tab: a live Divider, the code for it, and a control per prop. */
export function DividerPlayground() {
  const [values, setValues] = useState(DIVIDER_DEFAULTS)
  const set =
    <K extends keyof DividerValues>(key: K) =>
    (value: DividerValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'orientation',
      type: union(ORIENTATIONS),
      description:
        'Defaults to horizontal, the full width of its container. Vertical stretches to the height of the flex row it sits in.',
      control: (
        <ChoiceControl
          label="orientation"
          value={values.orientation}
          options={ORIENTATIONS}
          onChange={set('orientation')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'lineStyle',
      type: union(LINE_STYLES),
      description: 'Defaults to solid. Dashed is 4px on, 4px off.',
      control: (
        <ChoiceControl
          label="lineStyle"
          value={values.lineStyle}
          options={LINE_STYLES}
          onChange={set('lineStyle')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'emphasis',
      type: union(EMPHASES),
      description:
        'Defaults to default, Surface/Border. Emphasized is Surface/Border Emphasized, for a real structural break.',
      control: (
        <ChoiceControl
          label="emphasis"
          value={values.emphasis}
          options={EMPHASES}
          onChange={set('emphasis')}
          labelOf={capitalize}
        />
      ),
    },
  ]

  return (
    <Playground
      // A fixed box, so a horizontal line has a width to fill and a vertical
      // one a row height to stretch to.
      preview={
        <div className="flex h-24 w-full max-w-md items-center justify-center">
          <Divider
            orientation={values.orientation}
            lineStyle={values.lineStyle}
            emphasis={values.emphasis}
          />
        </div>
      }
      code={dividerCode(values)}
      rows={rows}
      nameWidth={130}
      note={
        <>
          Every other <Code>{'<div>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>. The line is 1px in every combination.
        </>
      }
    />
  )
}
