import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import {
  ChoiceControl,
  Playground,
  TextControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { COLORS, DEFAULTS, SIZES, codeCode, type Values } from './codeCode'

/** The Properties tab: a live Code, the code for it, and a control per prop. */
export function CodePlayground() {
  const [values, setValues] = useState(DEFAULTS)
  const set =
    <K extends keyof Values>(key: K) =>
    (value: Values[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: 'The term: a function, a prop, a path or a flag. Keep it to one line.',
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'color',
      type: union(COLORS),
      description:
        'Defaults to primary. Secondary is for code inside a sentence set in subtle text, such as helper or caption copy.',
      control: (
        <ChoiceControl
          label="color"
          value={values.color}
          options={COLORS}
          onChange={set('color')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: (
        <>
          The type step, one below the prose around it: <Code>sm</Code> (the default, 12px) in{' '}
          <Code>text-sm</Code> or <Code>text-base</Code>, <Code>base</Code> (14px) in{' '}
          <Code>text-lg</Code>, <Code>lg</Code> (16px) in <Code>text-xl</Code>.
        </>
      ),
      control: (
        <ChoiceControl label="size" value={values.size} options={SIZES} onChange={set('size')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <Code color={values.color} size={values.size}>
          {values.children}
        </Code>
      }
      code={codeCode(values)}
      rows={rows}
      note={
        <>
          Every other native <Code>{'<code>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>.
        </>
      }
    />
  )
}
