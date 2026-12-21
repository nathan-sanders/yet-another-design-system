import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Slider, type SliderProps } from '../../../src/components/Slider'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  type PropRow,
} from '../../docs/Playground'
import {
  MARKS,
  SLIDER_DEFAULTS,
  THUMB_LABELS,
  TOOLTIPS,
  UNLABELED,
  VALUES,
  resolveSlider,
  sliderCode,
  type SliderValues,
} from './sliderCode'

/** The Properties tab: a live Slider, the code for it, and a control per prop. */
export function SliderPlayground() {
  const [values, setValues] = useState(SLIDER_DEFAULTS)
  const set =
    <K extends keyof SliderValues>(key: K) =>
    (value: SliderValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const resolved = resolveSlider(values)

  // The union refuses a slider with neither a label nor an aria-label, so the
  // preview always has one; the code says which.
  const props = {
    ...(values.label
      ? { label: values.label, description: values.description || undefined }
      : { 'aria-label': UNLABELED }),
    defaultValue: resolved.defaultValue,
    min: resolved.min,
    max: resolved.max,
    step: resolved.step,
    bounds: values.bounds,
    minLabel: values.minLabel || undefined,
    maxLabel: values.maxLabel || undefined,
    marks: resolved.marks,
    numberInput: values.numberInput,
    ...(resolved.valueTooltip !== undefined && { valueTooltip: resolved.valueTooltip }),
    thumbLabels: resolved.range && values.thumbLabels ? [...THUMB_LABELS] : undefined,
    disabled: values.disabled,
  } as SliderProps

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'ReactNode',
      description: (
        <>
          The visible label, which names every handle. Leave it out and pass <Code>aria-label</Code>{' '}
          instead: the props won’t compile with neither.
        </>
      ),
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'description',
      type: 'ReactNode',
      description:
        'A second line under the label, in Content/Subtle. It is part of the name, so keep it short. Needs a label.',
      control: (
        <TextControl label="description" value={values.description} onChange={set('description')} />
      ),
    },
    {
      name: 'defaultValue',
      type: 'number | readonly number[]',
      description: (
        <>
          The starting value. An array is a range: one handle per number. For a controlled slider,
          pass <Code>value</Code> and <Code>onValueChange</Code> instead.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultValue"
          value={values.defaultValue}
          options={VALUES}
          onChange={set('defaultValue')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'min',
      type: 'number',
      description: 'The start of the track. Defaults to 0.',
      control: <TextControl label="min" value={values.min} onChange={set('min')} numeric />,
    },
    {
      name: 'max',
      type: 'number',
      description: 'The end of the track. Defaults to 100.',
      control: <TextControl label="max" value={values.max} onChange={set('max')} numeric />,
    },
    {
      name: 'step',
      type: 'number',
      description: 'How far an arrow key moves a handle. Defaults to 1.',
      control: <TextControl label="step" value={values.step} onChange={set('step')} numeric />,
    },
    {
      name: 'bounds',
      type: 'boolean',
      description: 'The min and max labels, in mono, either side of the track. Defaults to true.',
      control: <ToggleControl label="bounds" checked={values.bounds} onChange={set('bounds')} />,
    },
    {
      name: 'minLabel',
      type: 'ReactNode',
      description: 'Replaces the leading bounds label, which is min, formatted.',
      control: <TextControl label="minLabel" value={values.minLabel} onChange={set('minLabel')} />,
    },
    {
      name: 'maxLabel',
      type: 'ReactNode',
      description: 'Replaces the trailing bounds label, which is max, formatted.',
      control: <TextControl label="maxLabel" value={values.maxLabel} onChange={set('maxLabel')} />,
    },
    {
      name: 'marks',
      type: 'readonly SliderMark[]',
      description: (
        <>
          Ticks along the track. A bare number labels itself; <Code>{'{ value }'}</Code> alone is an
          unlabeled tick. Here, five spaced evenly from min to max.
        </>
      ),
      control: (
        <ChoiceControl label="marks" value={values.marks} options={MARKS} onChange={set('marks')} />
      ),
    },
    {
      name: 'numberInput',
      type: 'boolean',
      description:
        'An editable number field at the trailing end, and one at each end of a range. Defaults to true.',
      control: (
        <ToggleControl
          label="numberInput"
          checked={values.numberInput}
          onChange={set('numberInput')}
        />
      ),
    },
    {
      name: 'valueTooltip',
      type: 'boolean',
      description:
        'The value in a tooltip above the handle. Defaults to the opposite of numberInput, so one number never shows twice.',
      control: (
        <ChoiceControl
          label="valueTooltip"
          value={values.valueTooltip}
          options={TOOLTIPS}
          onChange={set('valueTooltip')}
        />
      ),
    },
    {
      name: 'thumbLabels',
      type: 'readonly string[]',
      description: (
        <>
          Names each handle of a range, one string per value. Here,{' '}
          <Code>{'["Minimum", "Maximum"]'}</Code> on a range.
        </>
      ),
      control: (
        <ToggleControl
          label="thumbLabels"
          checked={values.thumbLabels}
          onChange={set('thumbLabels')}
        />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades the whole slider to 40% and takes every handle and field out of use.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-full max-w-96">
          <Slider
            // `defaultValue` is read once, so a change remounts the slider.
            key={JSON.stringify(resolved.defaultValue)}
            {...props}
          />
        </div>
      }
      code={sliderCode(values)}
      rows={rows}
      nameWidth={140}
      typeWidth={200}
      note={
        <>
          Base UI’s Slider props pass through, including <Code>value</Code>,{' '}
          <Code>onValueChange</Code>, <Code>onValueCommitted</Code>, <Code>largeStep</Code>,{' '}
          <Code>format</Code> and <Code>locale</Code> (which format the bounds, marks and fields
          too), <Code>name</Code>, <Code>className</Code> and <Code>ref</Code>. A vertical slider is
          left out: Figma draws none.
        </>
      }
    />
  )
}
