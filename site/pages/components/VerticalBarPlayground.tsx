import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { VerticalBar } from '../../../src/components/VerticalBar'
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
  NONE,
  SERIES_SETS,
  SHOW_TOTALS,
  VERTICAL_BAR_DEFAULTS,
  X_PRESETS,
  Y_LINES,
  verticalBarCode,
  type VerticalBarValues,
} from './verticalBarCode'
import { legendLabel, previewHeight, previewTimeZone } from './lineSeriesCode'

/**
 * The Properties tab: a live VerticalBar, the code for it, and a table of
 * every prop a reader sets with a control for each.
 */
export function VerticalBarPlayground() {
  const [values, setValues] = useState(VERTICAL_BAR_DEFAULTS)
  const set =
    <K extends keyof VerticalBarValues>(key: K) =>
    (value: VerticalBarValues[K]) =>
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
      type: 'ChartSeries[]',
      description:
        'The bars, in a fixed order. Color comes from position; a stack builds up from the first.',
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
      name: 'stacked',
      type: 'boolean',
      description:
        'One column per category instead of bars side by side. Only when the parts sum to something.',
      control: <ToggleControl label="stacked" checked={values.stacked} onChange={set('stacked')} />,
    },
    {
      name: 'showTotal',
      type: 'boolean',
      description: 'A Total row in the tooltip. Defaults to stacked.',
      control: (
        <ChoiceControl
          label="showTotal"
          value={values.showTotal}
          options={SHOW_TOTALS}
          onChange={set('showTotal')}
        />
      ),
    },
    {
      name: 'accessibilityOverlay',
      type: 'boolean',
      description: 'Outlines every bar, for a color that is hard to find against the surface.',
      control: (
        <ToggleControl
          label="accessibilityOverlay"
          checked={values.accessibilityOverlay}
          onChange={set('accessibilityOverlay')}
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
      nameWidth={196}
      typeWidth={160}
      preview={
        <VerticalBar
          data={DATASETS[values.data]}
          xKey={values.xKey}
          series={SERIES_SETS[values.series]}
          label={values.label}
          height={previewHeight(values.height)}
          stacked={values.stacked}
          showTotal={values.showTotal === NONE ? undefined : values.showTotal === 'true'}
          accessibilityOverlay={values.accessibilityOverlay}
          yLines={Number(values.yLines)}
          legend={values.legend === 'false' ? false : values.legend}
          interactiveLegend={values.interactiveLegend}
          xPreset={values.xPreset === NONE ? undefined : values.xPreset}
          timeZone={previewTimeZone(values.timeZone)}
        />
      }
      code={verticalBarCode(values)}
      rows={rows}
      note={
        <>
          <Code>className</Code> goes on the wrapper. A series can also set its own{' '}
          <Code>color</Code>; bar colors otherwise come from the Data Viz categorical tokens in
          order.
        </>
      }
    />
  )
}
