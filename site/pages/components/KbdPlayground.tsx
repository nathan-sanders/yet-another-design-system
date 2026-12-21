import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Kbd } from '../../../src/components/Kbd'
import { Playground, TextControl, type PropRow } from '../../docs/Playground'
import { KBD_DEFAULTS, kbdCode, type KbdValues } from './kbdCode'

/** The Properties tab: a live Kbd, the code for it, and a control per prop. */
export function KbdPlayground() {
  const [values, setValues] = useState(KBD_DEFAULTS)
  const set =
    <K extends keyof KbdValues>(key: K) =>
    (value: KbdValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'keys',
      type: 'string',
      description: (
        <>
          Required. The shortcut as one string, split on <Code>+</Code>, one key per keystroke.
          Named keys such as <Code>mod</Code>, <Code>shift</Code>, <Code>enter</Code> and{' '}
          <Code>up</Code> draw a glyph; anything else is drawn as typed, a single letter uppercased.
          A <Code>+</Code> where a key should be is the plus key: <Code>ctrl++</Code>.
        </>
      ),
      control: <TextControl label="keys" value={values.keys} onChange={set('keys')} />,
    },
    {
      name: 'label',
      type: 'string',
      description:
        'Overrides the spoken name, which is otherwise the key names joined with “+”: Command + K.',
      control: (
        <TextControl
          label="label"
          value={values.label}
          onChange={set('label')}
          placeholder="Built from keys"
        />
      ),
    },
  ]

  return (
    <Playground
      preview={<Kbd keys={values.keys} label={values.label || undefined} />}
      code={kbdCode(values)}
      rows={rows}
      nameWidth={96}
      typeWidth={120}
      note={
        <>
          Every other <Code>{'<kbd>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>. There is no <Code>children</Code>,{' '}
          <Code>size</Code> or <Code>color</Code>: the string is the whole API.
        </>
      }
    />
  )
}
