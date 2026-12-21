import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { ProgressBar, type ProgressBarProps } from '../../../src/components/ProgressBar'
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
  MARKS,
  PROGRESS_BAR_DEFAULTS,
  TYPES,
  progressBarCode,
  type ProgressBarValues,
} from './progressBarCode'
import { typedNumber } from '../../docs/jsxCode'

/** The Properties tab: a live ProgressBar, the code for it, and a control per prop. */
export function ProgressBarPlayground() {
  const [values, setValues] = useState(PROGRESS_BAR_DEFAULTS)
  const set =
    <K extends keyof ProgressBarValues>(key: K) =>
    (value: ProgressBarValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const max = typedNumber(values.max)

  // The preview renders whatever the controls say, including the one shape
  // the types refuse (no label and no aria-label); the code shows it as written.
  const props = {
    label: values.label || undefined,
    'aria-label': values.ariaLabel || undefined,
    value: typedNumber(values.value) ?? null,
    // A max being typed passes through 0 on its way somewhere; the bar waits.
    max: max !== undefined && max > 0 ? max : 100,
    type: values.type,
    valueLabel: values.valueLabel,
    labelHidden: values.labelHidden,
    marks: MARKS[values.marks].marks,
    disabled: values.disabled,
  } as ProgressBarProps

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'ReactNode',
      description: 'What is in progress, above the bar. It is also the bar’s accessible name.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Required when there is no label: with neither, the props won’t compile, because nothing else names the bar.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'value',
      type: 'number | null',
      description: (
        <>
          How far along it is, between <Code>min</Code> and <Code>max</Code>. Clear the field for{' '}
          <Code>null</Code>: the bar sweeps instead of filling, for a task with no known end.
        </>
      ),
      control: (
        <TextControl
          label="value"
          value={values.value}
          onChange={set('value')}
          placeholder="null"
          numeric
        />
      ),
    },
    {
      name: 'max',
      type: 'number',
      description: 'The end of the scale. Defaults to 100; min defaults to 0.',
      control: (
        <TextControl
          label="max"
          value={values.max}
          onChange={set('max')}
          placeholder="100"
          numeric
        />
      ),
    },
    {
      name: 'type',
      type: union(TYPES),
      description:
        'The fill’s color. Defaults to default. Reach for a severity only when the number itself is the news; the bar never recolors itself at 100%.',
      control: (
        <ChoiceControl
          label="type"
          value={values.type}
          options={TYPES}
          onChange={set('type')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'valueLabel',
      type: 'boolean',
      description: 'Prints the formatted value beside the label. Not shown while indeterminate.',
      control: (
        <ToggleControl
          label="valueLabel"
          checked={values.valueLabel}
          onChange={set('valueLabel')}
        />
      ),
    },
    {
      name: 'labelHidden',
      type: 'boolean',
      description:
        'Takes the label off the page and keeps it for screen readers, for a bar whose row already says what is loading.',
      control: (
        <ToggleControl
          label="labelHidden"
          checked={values.labelHidden}
          onChange={set('labelHidden')}
        />
      ),
    },
    {
      name: 'marks',
      type: 'readonly ProgressBarMark[]',
      description: (
        <>
          Targets on the track. A number is a bare tick; <Code>{'{ value, label }'}</Code> draws the
          label under it and adds it to what the bar announces. Ignored while indeterminate.
        </>
      ),
      control: (
        <ChoiceControl
          label="marks"
          value={values.marks}
          options={Object.keys(MARKS)}
          onChange={set('marks')}
        />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description:
        'A canceled or inactive operation. Fades the whole bar to 40% and sets aria-disabled.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-full max-w-96">
          <ProgressBar {...props} />
        </div>
      }
      code={progressBarCode(values)}
      rows={rows}
      nameWidth={130}
      note={
        <>
          <Code>min</Code>, <Code>format</Code> and <Code>locale</Code> pass to Base UI’s Progress,
          so the value can be anything <Code>Intl.NumberFormat</Code> prints.{' '}
          <Code>formatValue</Code> rewrites the printed value and <Code>getAriaValueText</Code> the
          spoken one. <Code>className</Code> goes on the outer element.
        </>
      }
    />
  )
}
