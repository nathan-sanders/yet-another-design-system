import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Donut } from '../../../src/components/Donut'
import { Text } from '../../../src/components/Text'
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
  DATASETS,
  DATASET_KEYS,
  DONUT_DEFAULTS,
  LEGENDS,
  centerFigure,
  donutCode,
  type DonutDataset,
  type DonutValues,
} from './donutCode'
import { typedNumber } from '../../docs/jsxCode'

/** The hole's figure the examples use, as `centerCode` writes it. */
export function TotalFigure({ data = 'browsers' }: { data?: DonutDataset }) {
  const { caption, total } = centerFigure(data)
  return (
    <>
      <Text render={<span />} size="sm" color="subtle">
        {caption}
      </Text>
      <Text render={<span />} size="3xl" weight="semibold" color="emphasized">
        {total}
      </Text>
    </>
  )
}

/** The Properties tab: a live Donut, the code for it, and a control per prop. */
export function DonutPlayground() {
  const [values, setValues] = useState(DONUT_DEFAULTS)
  const set =
    <K extends keyof DonutValues>(key: K) =>
    (value: DonutValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  // A dataset brings its own keys, or the chart would read properties its rows don't have.
  const setData = (data: DonutDataset) =>
    setValues((current) => ({ ...current, data, ...DATASET_KEYS[data] }))

  const height = typedNumber(values.height)

  const rows: PropRow[] = [
    {
      name: 'data',
      type: 'Record<string, unknown>[]',
      description: 'One row per slice.',
      control: (
        <ChoiceControl
          label="data"
          value={values.data}
          options={Object.keys(DATASETS) as DonutDataset[]}
          onChange={setData}
        />
      ),
    },
    {
      name: 'nameKey',
      type: 'string',
      description: 'The property holding each slice’s name.',
      control: <TextControl label="nameKey" value={values.nameKey} onChange={set('nameKey')} />,
    },
    {
      name: 'valueKey',
      type: 'string',
      description: 'The property holding each slice’s value.',
      control: <TextControl label="valueKey" value={values.valueKey} onChange={set('valueKey')} />,
    },
    {
      name: 'colorKey',
      type: 'string',
      description:
        'The property holding a slice’s own color, for categories that have colors of their own, such as sentiment. Rows without it keep their color by position.',
      control: (
        <TextControl
          label="colorKey"
          value={values.colorKey}
          onChange={set('colorKey')}
          placeholder="None"
        />
      ),
    },
    {
      name: 'label',
      type: 'string',
      description: 'What the chart shows, as a sentence. Becomes its accessible name.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'center',
      type: 'ReactNode',
      description: 'Content for the hole, usually the total.',
      control: <ToggleControl label="center" checked={values.center} onChange={set('center')} />,
    },
    {
      name: 'height',
      type: 'number',
      description: 'Height in pixels. Defaults to 280.',
      control: (
        <TextControl
          label="height"
          value={values.height}
          onChange={set('height')}
          placeholder="280"
          numeric
        />
      ),
    },
    {
      name: 'legend',
      type: union(LEGENDS),
      description: 'Defaults to horizontal. Vertical suits a long list.',
      control: (
        <ChoiceControl
          label="legend"
          value={values.legend}
          options={LEGENDS}
          onChange={set('legend')}
          labelOf={(legend) => (legend === 'false' ? 'false' : capitalize(legend))}
        />
      ),
    },
    {
      name: 'interactiveLegend',
      type: 'boolean',
      description: 'Lets the reader switch slices off from the legend.',
      control: (
        <ToggleControl
          label="interactiveLegend"
          checked={values.interactiveLegend}
          onChange={set('interactiveLegend')}
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      nameWidth={168}
      typeWidth={160}
      preview={
        <Donut
          className="w-full"
          data={DATASETS[values.data]}
          nameKey={values.nameKey}
          valueKey={values.valueKey}
          colorKey={values.colorKey || undefined}
          label={values.label}
          center={values.center ? <TotalFigure data={values.data} /> : undefined}
          // A height being typed passes through 2 and 28 on its way to 280;
          // below 120 the ring has no room, so it waits.
          height={height !== undefined && height >= 120 ? height : 280}
          legend={values.legend === 'false' ? false : values.legend}
          interactiveLegend={values.interactiveLegend}
        />
      }
      code={donutCode(values)}
      rows={rows}
      note={
        <>
          <Code>onSliceClick</Code> opens one slice: it gets the row, its index in <Code>data</Code>{' '}
          and its name (see Slice click on the Overview). <Code>className</Code> goes on the
          wrapper. Slice colors come from the Data Viz categorical tokens in order, so there is no
          color prop.
        </>
      }
    />
  )
}
