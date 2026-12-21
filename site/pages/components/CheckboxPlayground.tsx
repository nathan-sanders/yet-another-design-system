import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Checkbox } from '../../../src/components/Checkbox'
import { Playground, TextControl, ToggleControl, type PropRow } from '../../docs/Playground'
import { CHECKBOX_DEFAULTS, UNLABELED, checkboxCode, type CheckboxValues } from './checkboxCode'

/** The Properties tab: a live Checkbox, the code for it, and a control per prop. */
export function CheckboxPlayground() {
  const [values, setValues] = useState(CHECKBOX_DEFAULTS)
  const set =
    <K extends keyof CheckboxValues>(key: K) =>
    (value: CheckboxValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'ReactNode',
      description:
        'The visible label, and the checkbox’s accessible name. Clicking it toggles the box.',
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
          Starts ticked. For a controlled checkbox, pass <Code>checked</Code> and{' '}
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
      name: 'indeterminate',
      type: 'boolean',
      description:
        'Draws the dash. Its own prop, not a third value of checked, and announced as mixed. It reports the boxes underneath; nobody picks it.',
      control: (
        <ToggleControl
          label="indeterminate"
          checked={values.indeterminate}
          onChange={set('indeterminate')}
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description:
        'Draws the box’s border, and the card’s line, in Feedback/Danger, and sets aria-invalid.',
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades the whole row to 40% and takes the checkbox out of the tab order.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="flex w-full max-w-96 justify-center">
          <Checkbox
            // `defaultChecked` is read once, so a change remounts the checkbox.
            key={String(values.defaultChecked)}
            label={values.label || undefined}
            description={values.description || undefined}
            inContainer={values.inContainer}
            defaultChecked={values.defaultChecked}
            indeterminate={values.indeterminate}
            invalid={values.invalid}
            disabled={values.disabled}
            aria-label={values.label ? undefined : UNLABELED}
          >
            {values.children || undefined}
          </Checkbox>
        </div>
      }
      code={checkboxCode(values)}
      rows={rows}
      nameWidth={150}
      note={
        <>
          Base UI’s Checkbox props pass through: <Code>checked</Code>, <Code>onCheckedChange</Code>,{' '}
          <Code>name</Code>, <Code>value</Code>, <Code>required</Code> and <Code>readOnly</Code>,
          along with <Code>className</Code> and <Code>ref</Code>. Without a <Code>label</Code>, give
          the checkbox an <Code>aria-label</Code>. <Code>Checkbox.Group</Code>’s props are under
          Parts on the Overview.
        </>
      }
    />
  )
}
