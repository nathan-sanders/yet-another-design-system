import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { AreaSeries } from '../../../src/components/AreaSeries'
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
  AREA_SERIES_DEFAULTS,
  DATASETS,
  FILLS,
  INTERPOLATIONS,
  LEGENDS,
  NONE,
  SERIES_SETS,
  X_PRESETS,
  Y_LINES,
  areaSeriesCode,
  type AreaSeriesValues,
} from './areaSeriesCode'
import { legendLabel, previewHeight, previewTimeZone } from './lineSeriesCode'

/**
 * The Properties tab: a live AreaSeries, the code for it, and a table of
 * every prop a reader sets with a control for each.
 */
export function AreaSeriesPlayground() {
  const [values, setValues] = useState(AREA_SERIES_DEFAULTS)
  const set =
    <K extends keyof AreaSeriesValues>(key: K) =>
    (value: AreaSeriesValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'data',
      type: 'Record<string, unknown>[]',
      description: 'One row per x value, a column per series.',
      control: (
        <ChoiceControl
          label="data"
          value={values.data}
          options={Object.keys(DATASETS) as (keyof typeof DATASETS)[]}
          onChange={set('data')}
        />
      ),
    },
    {
      name: 'xKey',
      type: 'string',
      description: 'The property holding the x value: a Date, an ISO string or a timestamp.',
      control: <TextControl label="xKey" value={values.xKey} onChange={set('xKey')} />,
    },
    {
      name: 'series',
      type: 'AreaSeriesSeries[]',
      description: 'The areas, in paint order, back to front. For solid, largest first.',
      control: (
        <ChoiceControl
          label="series"
          value={values.series}
          options={Object.keys(SERIES_SETS) as (keyof typeof SERIES_SETS)[]}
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
      description: 'Plot height in pixels. Defaults to 280.',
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
      name: 'interpolation',
      type: union(INTERPOLATIONS),
      description: 'Defaults to curve, which is monotone and never overshoots a point.',
      control: (
        <ChoiceControl
          label="interpolation"
          value={values.interpolation}
          options={INTERPOLATIONS}
          onChange={set('interpolation')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'fill',
      type: union(FILLS),
      description:
        'Defaults to solid: opaque, with a surface-colored edge. Gradient fades downward.',
      control: (
        <ChoiceControl
          label="fill"
          value={values.fill}
          options={FILLS}
          onChange={set('fill')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'yLines',
      type: 'number',
      description: 'Gridlines, 2 to 8. Defaults to 5.',
      control: (
        <ChoiceControl
          label="yLines"
          value={values.yLines}
          options={Y_LINES}
          onChange={set('yLines')}
        />
      ),
    },
    {
      name: 'legend',
      type: union(LEGENDS),
      description: 'Defaults to horizontal. False only when something else names the series.',
      control: (
        <ChoiceControl
          label="legend"
          value={values.legend}
          options={LEGENDS}
          onChange={set('legend')}
          labelOf={legendLabel}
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
    {
      name: 'xPreset',
      type: union(X_PRESETS.slice(1)),
      description: 'The x axis labels. Inferred from the data unless set.',
      control: (
        <ChoiceControl
          label="xPreset"
          value={values.xPreset}
          options={X_PRESETS}
          onChange={set('xPreset')}
          labelOf={(preset) => (preset === NONE ? NONE : capitalize(preset))}
        />
      ),
    },
    {
      name: 'timeZone',
      type: 'string',
      description: 'The zone date labels are written in. Defaults to UTC.',
      control: (
        <TextControl
          label="timeZone"
          value={values.timeZone}
          onChange={set('timeZone')}
          placeholder="UTC"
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
        <AreaSeries
          data={DATASETS[values.data]}
          xKey={values.xKey}
          series={SERIES_SETS[values.series]}
          label={values.label}
          height={previewHeight(values.height)}
          interpolation={values.interpolation}
          fill={values.fill}
          yLines={Number(values.yLines)}
          legend={values.legend === 'false' ? false : values.legend}
          interactiveLegend={values.interactiveLegend}
          xPreset={values.xPreset === NONE ? undefined : values.xPreset}
          timeZone={previewTimeZone(values.timeZone)}
        />
      }
      code={areaSeriesCode(values)}
      rows={rows}
      note={
        <>
          <Code>className</Code> goes on the wrapper. <Code>onPointClick</Code> opens a point, as on
          LineSeries. A series can also set its own <Code>curve</Code> and <Code>color</Code>; area
          colors otherwise come from the Data Viz categorical tokens in order.
        </>
      }
    />
  )
}
