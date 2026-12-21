import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Radio } from '../../../src/components/Radio'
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
  OPTIONS,
  ORIENTATIONS,
  RADIO_DEFAULTS,
  UNLABELED,
  radioCode,
  type RadioValues,
} from './radioCode'

/**
 * The Properties tab: a live group of three Radios, the code for it, and a
 * control per prop. `label` and `description` set the first option; the rest
 * set all three, as a group's options usually agree.
 */
export function RadioPlayground() {
  const [values, setValues] = useState(RADIO_DEFAULTS)
  const set =
    <K extends keyof RadioValues>(key: K) =>
    (value: RadioValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'value',
      type: 'string',
      description: 'Required. What the group selects this option by.',
      control: <Code>{OPTIONS.map((option) => `"${option.value}"`).join(', ')}</Code>,
    },
    {
      name: 'label',
      type: 'ReactNode',
      description:
        'The visible label, and the option’s accessible name. Clicking it picks the option. Sets the first option here.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'description',
      type: 'ReactNode',
      description: 'A second line under the label, in Content/Subtle. Sets the first option here.',
      control: (
        <TextControl label="description" value={values.description} onChange={set('description')} />
      ),
    },
    {
      name: 'inContainer',
      type: 'boolean',
      description:
        'Draws a card around the option and sets the label in semibold. The card takes the focus ring.',
      control: (
        <ToggleControl
          label="inContainer"
          checked={values.inContainer}
          onChange={set('inContainer')}
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description: (
        <>
          Draws the dial’s border in Feedback/Danger and sets <Code>aria-invalid</Code>. A Field
          marks the whole group instead, and carries the message.
        </>
      ),
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades the option to 40% and takes it out of the arrow keys’ reach.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
    {
      name: 'orientation',
      type: union(ORIENTATIONS),
      description: (
        <>
          <Code>Radio.Group</Code>’s. Defaults to vertical. A horizontal row shares its width
          between the options. Presentation only: all four arrow keys work either way.
        </>
      ),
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
  ]

  return (
    <Playground
      preview={
        <Radio.Group
          aria-label="Sort by"
          defaultValue={OPTIONS[0].value}
          orientation={values.orientation}
          className="max-w-96"
        >
          {OPTIONS.map((option, i) => {
            const label = i === 0 ? values.label : option.label
            return (
              <Radio
                key={option.value}
                value={option.value}
                label={label || undefined}
                aria-label={label ? undefined : UNLABELED}
                description={(i === 0 && values.description) || undefined}
                inContainer={values.inContainer}
                invalid={values.invalid}
                disabled={values.disabled}
              />
            )
          })}
        </Radio.Group>
      }
      code={radioCode(values)}
      rows={rows}
      nameWidth={124}
      note={
        <>
          Base UI’s Radio props pass through, such as <Code>readOnly</Code>, along with{' '}
          <Code>className</Code> and <Code>ref</Code>. The group holds the value:{' '}
          <Code>Radio.Group</Code> takes <Code>value</Code> or <Code>defaultValue</Code>,{' '}
          <Code>onValueChange</Code>, <Code>name</Code>, <Code>required</Code>,{' '}
          <Code>disabled</Code> and <Code>aria-label</Code>. <Code>Radio.Card</Code>’s props are
          under Parts on the Overview.
        </>
      }
    />
  )
}
