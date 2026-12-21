import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Spark } from '../../../src/components/Spark'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  COLORS,
  DATASETS,
  DATA_KEYS,
  NONE,
  SENTIMENT_TOKENS,
  SPARK_DEFAULTS,
  TYPES,
  sparkCode,
  type SparkDataset,
  type SparkValues,
} from './sparkCode'
import { typedNumber } from '../../docs/jsxCode'

/** The Properties tab: a live Spark, the code for it, and a control per prop. */
export function SparkPlayground() {
  const [values, setValues] = useState(SPARK_DEFAULTS)
  const set =
    <K extends keyof SparkValues>(key: K) =>
    (value: SparkValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const height = typedNumber(values.height)
  const shared = {
    className: 'w-full max-w-68',
    data: DATASETS[values.data],
    dataKey: values.dataKey,
    type: values.type,
    color: values.color === NONE ? undefined : SENTIMENT_TOKENS[values.color],
    // A height being typed passes through 9 on its way to 96; below 16 the
    // line is a smear, so it waits.
    height: height !== undefined && height >= 16 ? height : 96,
  }

  const rows: PropRow[] = [
    {
      name: 'data',
      type: 'Record<string, unknown>[]',
      description: 'The rows to plot, in order.',
      control: (
        <ChoiceControl
          label="data"
          value={values.data}
          options={Object.keys(DATASETS) as SparkDataset[]}
          onChange={set('data')}
        />
      ),
    },
    {
      name: 'dataKey',
      type: 'string',
      description: 'The property holding the value. One series, always.',
      control: (
        <ChoiceControl
          label="dataKey"
          value={values.dataKey}
          options={DATA_KEYS}
          onChange={set('dataKey')}
        />
      ),
    },
    {
      name: 'type',
      type: union(TYPES),
      description: 'A line, bars, or a line with a wash under it. Defaults to line.',
      control: (
        <ChoiceControl label="type" value={values.type} options={TYPES} onChange={set('type')} />
      ),
    },
    {
      name: 'color',
      type: 'string',
      description: (
        <>
          The series color, as a token. Defaults to the first categorical color. Here, the{' '}
          <Code>sentiment</Code> colors from Chart.
        </>
      ),
      control: (
        <ChoiceControl
          label="color"
          value={values.color}
          options={COLORS}
          onChange={set('color')}
        />
      ),
    },
    {
      name: 'height',
      type: 'number',
      description: 'Height in pixels. Defaults to 96; beside a metric, about 36 to 40.',
      control: (
        <TextControl
          label="height"
          value={values.height}
          onChange={set('height')}
          placeholder="96"
          numeric
        />
      ),
    },
    {
      name: 'decorative',
      type: 'true',
      description:
        'Hides it from assistive technology, for a spark beside the number it summarizes. Takes the place of label.',
      control: (
        <ToggleControl
          label="decorative"
          checked={values.decorative}
          onChange={set('decorative')}
        />
      ),
    },
    {
      name: 'label',
      type: 'string',
      description:
        'What it shows, as a sentence, when the spark is the only thing carrying the information. Required unless decorative.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
  ]

  return (
    <Playground
      surface="primary"
      nameWidth={124}
      typeWidth={160}
      preview={
        values.decorative ? (
          <Spark {...shared} decorative />
        ) : (
          <Spark {...shared} label={values.label} />
        )
      }
      code={sparkCode(values)}
      rows={rows}
      note={
        <>
          A Spark takes <Code>label</Code> or <Code>decorative</Code>, never both and never neither,
          and the types hold it to that. While decorative is on here, the label is left out.{' '}
          <Code>className</Code> goes on the wrapper.
        </>
      }
    />
  )
}
