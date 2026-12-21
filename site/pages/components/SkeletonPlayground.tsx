import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Skeleton } from '../../../src/components/Skeleton'
import {
  ChoiceControl,
  Playground,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  APPEARANCES,
  SHAPES,
  SKELETON_DEFAULTS,
  skeletonCode,
  type SkeletonShape,
  type SkeletonValues,
} from './skeletonCode'

/** The Properties tab: a live Skeleton, the code for it, and a control per prop. */
export function SkeletonPlayground() {
  const [values, setValues] = useState(SKELETON_DEFAULTS)
  const set =
    <K extends keyof SkeletonValues>(key: K) =>
    (value: SkeletonValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'appearance',
      type: union(APPEARANCES),
      description:
        'Defaults to default. Subtle is half the ink, for a placeholder that sits further back.',
      control: (
        <ChoiceControl
          label="appearance"
          value={values.appearance}
          options={APPEARANCES}
          onChange={set('appearance')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'inverse',
      type: 'boolean',
      description:
        'Paints with Content/Inverse, for a skeleton on an emphasized surface. The preview puts it on one.',
      control: <ToggleControl label="inverse" checked={values.inverse} onChange={set('inverse')} />,
    },
    {
      name: 'className',
      type: 'string',
      description:
        'Size and shape. There is no width, height or radius prop: a circle is size-9 rounded-full.',
      control: (
        <ChoiceControl
          label="className"
          value={values.shape}
          options={Object.keys(SHAPES) as SkeletonShape[]}
          onChange={set('shape')}
        />
      ),
    },
  ]

  const skeleton = (
    <Skeleton
      appearance={values.appearance}
      inverse={values.inverse}
      className={SHAPES[values.shape]}
    />
  )

  return (
    <Playground
      preview={
        values.inverse ? (
          <div className="inline-flex rounded-container-inner bg-surface-background-emphasized p-4">
            {skeleton}
          </div>
        ) : (
          skeleton
        )
      }
      code={skeletonCode(values)}
      rows={rows}
      nameWidth={124}
      note={
        <>
          Every other <Code>{'<div>'}</Code> attribute passes through, including <Code>ref</Code>.{' '}
          <Code>Skeleton.Text</Code> takes the same two props and a <Code>size</Code> of{' '}
          <Code>sm</Code>, <Code>base</Code> (the default), <Code>lg</Code> or <Code>xl</Code>.
        </>
      }
    />
  )
}
