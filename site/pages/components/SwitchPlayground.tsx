import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Switch } from '../../../src/components/Switch'
import { Playground, TextControl, ToggleControl, type PropRow } from '../../docs/Playground'
import { SWITCH_DEFAULTS, UNLABELED, switchCode, type SwitchValues } from './switchCode'

/** The Properties tab: a live Switch, the code for it, and a control per prop. */
export function SwitchPlayground() {
  const [values, setValues] = useState(SWITCH_DEFAULTS)
  const set =
    <K extends keyof SwitchValues>(key: K) =>
    (value: SwitchValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'ReactNode',
      description:
        'The visible label, and the switch’s accessible name. Clicking it flips the switch.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'description',
      type: 'ReactNode',
      description: 'A second line under the label, in Content/Subtle. Read out as the description.',
      control: (
        <TextControl label="description" value={values.description} onChange={set('description')} />
      ),
    },
    {
      name: 'inContainer',
      type: 'boolean',
      description:
        'Draws the card around the row and sets the label in semibold. The card takes the focus ring.',
      control: (
        <ToggleControl
          label="inContainer"
          checked={values.inContainer}
          onChange={set('inContainer')}
        />
      ),
    },
    {
      name: 'children',
      type: 'ReactNode',
      description: 'The card’s slot: content under the row. Drawn only when inContainer is on.',
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'defaultChecked',
      type: 'boolean',
      description: (
        <>
          Starts on. For a controlled switch, pass <Code>checked</Code> and{' '}
          <Code>onCheckedChange</Code> instead.
        </>
      ),
      control: (
        <ToggleControl
          label="defaultChecked"
          checked={values.defaultChecked}
          onChange={set('defaultChecked')}
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description: 'Draws the track’s border in Feedback/Danger and sets aria-invalid.',
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades the whole row to 40% and takes the switch out of the tab order.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="flex w-full max-w-96 justify-center">
          <Switch
            // `defaultChecked` is read once, so a change remounts the switch.
            key={String(values.defaultChecked)}
            label={values.label || undefined}
            description={values.description || undefined}
            inContainer={values.inContainer}
            defaultChecked={values.defaultChecked}
            invalid={values.invalid}
            disabled={values.disabled}
            aria-label={values.label ? undefined : UNLABELED}
          >
            {values.children || undefined}
          </Switch>
        </div>
      }
      code={switchCode(values)}
      rows={rows}
      nameWidth={150}
      note={
        <>
          Base UI’s Switch props pass through: <Code>checked</Code>, <Code>onCheckedChange</Code>,{' '}
          <Code>name</Code>, <Code>value</Code>, <Code>required</Code> and <Code>readOnly</Code>{' '}
          (which has no style of its own), along with <Code>className</Code> and <Code>ref</Code>.
          Without a <Code>label</Code>, give the switch an <Code>aria-label</Code>.
        </>
      }
    />
  )
}
