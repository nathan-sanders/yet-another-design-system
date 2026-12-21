import { TrendingUp } from 'lucide-react'
import { useState } from 'react'

import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import { Gauge } from '../../../src/components/Gauge'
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
  GAUGE_DEFAULTS,
  LEGENDS,
  gaugeCode,
  type GaugeDataset,
  type GaugeValues,
} from './gaugeCode'
import { typedNumber } from '../../docs/jsxCode'

/** The figure under the arch, as `CENTER_CODE` writes it (the With metric story's). */
export function TargetFigure() {
  return (
    <>
      <Text render={<span />} size="sm" color="subtle">
        Quarterly target
      </Text>
      <span className="flex items-center gap-2">
        <Text
          render={<span />}
          size="2xl"
          weight="bold"
          color="emphasized"
          mono
          className="tabular-nums"
        >
          1,234
        </Text>
        <Badge color="green" startIcon={TrendingUp}>
          8%
        </Badge>
      </span>
    </>
  )
}

/** The Properties tab: a live Gauge, the code for it, and a control per prop. */
export function GaugePlayground() {
  const [values, setValues] = useState(GAUGE_DEFAULTS)
  const set =
    <K extends keyof GaugeValues>(key: K) =>
    (value: GaugeValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  // A dataset brings its own keys, or the chart would read properties its rows don't have.
  const setData = (data: GaugeDataset) =>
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
          options={Object.keys(DATASETS) as GaugeDataset[]}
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
      description: 'The figure under the arch, usually a metric.',
      control: <ToggleControl label="center" checked={values.center} onChange={set('center')} />,
    },
    {
      name: 'height',
      type: 'number',
      description: 'Height in pixels. Defaults to 200.',
      control: (
        <TextControl
          label="height"
          value={values.height}
          onChange={set('height')}
          placeholder="200"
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
        <Gauge
          className="w-full max-w-100"
          data={DATASETS[values.data]}
          nameKey={values.nameKey}
          valueKey={values.valueKey}
          colorKey={values.colorKey || undefined}
          label={values.label}
          center={values.center ? <TargetFigure /> : undefined}
          // A height being typed passes through 2 and 20 on its way to 200;
          // below 120 the arch has no room, so it waits.
          height={height !== undefined && height >= 120 ? height : 200}
          legend={values.legend === 'false' ? false : values.legend}
          interactiveLegend={values.interactiveLegend}
        />
      }
      code={gaugeCode(values)}
      rows={rows}
      note={
        <>
          <Code>onSliceClick</Code> opens one slice, exactly as on Donut: it gets the row, its index
          in <Code>data</Code> and its name. <Code>className</Code> goes on the wrapper. Slice
          colors come from the Data Viz categorical tokens in order, so there is no color prop.
        </>
      }
    />
  )
}
