import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Radar } from '../../../src/components/Radar'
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
  LEGENDS,
  RADAR_DEFAULTS,
  SERIES_SETS,
  radarCode,
  type RadarDataset,
  type RadarSeriesSet,
  type RadarValues,
} from './radarCode'
import { typedNumber } from '../../docs/jsxCode'

/** The Properties tab: a live Radar, the code for it, and a control per prop. */
export function RadarPlayground() {
  const [values, setValues] = useState(RADAR_DEFAULTS)
  const set =
    <K extends keyof RadarValues>(key: K) =>
    (value: RadarValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const height = typedNumber(values.height)

  const rows: PropRow[] = [
    {
      name: 'data',
      type: 'Record<string, unknown>[]',
      description: 'One row per dimension, with a value per series.',
      control: (
        <ChoiceControl
          label="data"
          value={values.data}
          options={Object.keys(DATASETS) as RadarDataset[]}
          onChange={set('data')}
        />
      ),
    },
    {
      name: 'axisKey',
      type: 'string',
      description: 'The property holding each row’s dimension name.',
      control: <TextControl label="axisKey" value={values.axisKey} onChange={set('axisKey')} />,
    },
    {
      name: 'series',
      type: 'ChartSeries[]',
      description: (
        <>
          One entry per shape: <Code>key</Code> is the property to read, <Code>label</Code> the name
          in the legend and tooltip.
        </>
      ),
      control: (
        <ChoiceControl
          label="series"
          value={values.series}
          options={Object.keys(SERIES_SETS) as RadarSeriesSet[]}
          onChange={set('series')}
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
      name: 'height',
      type: 'number',
      description: 'Height in pixels. Defaults to 320.',
      control: (
        <TextControl
          label="height"
          value={values.height}
          onChange={set('height')}
          placeholder="320"
          numeric
        />
      ),
    },
    {
      name: 'showScale',
      type: 'boolean',
      description:
        'Shows the numbers along the scale, between two spokes. Off by default: the shape is the message.',
      control: (
        <ToggleControl label="showScale" checked={values.showScale} onChange={set('showScale')} />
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
      description: 'Lets the reader switch series off from the legend.',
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
        <Radar
          className="w-full max-w-100"
          data={DATASETS[values.data]}
          axisKey={values.axisKey}
          series={SERIES_SETS[values.series]}
          label={values.label}
          // A height being typed passes through 3 and 32 on its way to 320;
          // below 160 the polygon has no room, so it waits.
          height={height !== undefined && height >= 160 ? height : 320}
          showScale={values.showScale}
          legend={values.legend === 'false' ? false : values.legend}
          interactiveLegend={values.interactiveLegend}
        />
      }
      code={radarCode(values)}
      rows={rows}
      note={
        <>
          A series can also set its own <Code>color</Code>, though the default, its position in the
          categorical scale, is almost always right. <Code>className</Code> goes on the wrapper.
        </>
      }
    />
  )
}
