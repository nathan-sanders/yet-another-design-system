import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { HorizontalBar } from '../../../src/components/HorizontalBar'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  DATASETS,
  DATASET_KEYS,
  HORIZONTAL_BAR_DEFAULTS,
  LEGENDS,
  SERIES_SETS,
  SHOW_TOTALS,
  NONE,
  X_LINES,
  horizontalBarCode,
  type HorizontalBarValues,
} from './horizontalBarCode'
import { legendLabel } from './lineSeriesCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: a live HorizontalBar, the code for it, and a table of
 * every prop a reader sets with a control for each. Picking a data set also
 * picks its `yKey`, series and label, so the chart stays drawable; each can
 * still be changed after.
 */
export function HorizontalBarPlayground() {
  const [values, setValues] = useState(HORIZONTAL_BAR_DEFAULTS)
  const set =
    <K extends keyof HorizontalBarValues>(key: K) =>
    (value: HorizontalBarValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const height = typedNumber(values.height)

  const rows: PropRow[] = [
    {
      name: 'data',
      type: 'Record<string, unknown>[]',
      description: 'One row per category, a column per series.',
      control: (
        <ChoiceControl
          label="data"
          value={values.data}
          options={Object.keys(DATASETS) as (keyof typeof DATASETS)[]}
          onChange={(data) => setValues((current) => ({ ...current, data, ...DATASET_KEYS[data] }))}
        />
      ),
    },
    {
      name: 'yKey',
      type: 'string',
      description: 'The property holding each row’s category name.',
      control: <TextControl label="yKey" value={values.yKey} onChange={set('yKey')} />,
    },
    {
      name: 'series',
      type: 'ChartSeries[]',
      description:
        'The bars, in a fixed order. Color comes from position; a stack builds out from the first.',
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
      description:
        'Defaults to 32px a row plus the axis. Set it only when something else owns the height.',
      control: (
        <TextControl
          label="height"
          value={values.height}
          onChange={set('height')}
          placeholder="By rows"
          numeric
        />
      ),
    },
    {
      name: 'stacked',
      type: 'boolean',
      description:
        'One row per category instead of bars one under another. Only when the parts sum to something.',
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
      name: 'xLines',
      type: 'number',
      description: 'Gridlines along the value axis, 2 to 8. Defaults to 5.',
      control: (
        <ChoiceControl
          label="xLines"
          value={values.xLines}
          options={X_LINES}
          onChange={set('xLines')}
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
  ]

  return (
    <Playground
      surface="primary"
      nameWidth={196}
      typeWidth={160}
      preview={
        <HorizontalBar
          data={DATASETS[values.data]}
          yKey={values.yKey}
          series={SERIES_SETS[values.series]}
          label={values.label}
          // A height being typed passes through 2 and 28; below 120 the rows wait.
          height={height !== undefined && height >= 120 ? height : undefined}
          stacked={values.stacked}
          showTotal={values.showTotal === NONE ? undefined : values.showTotal === 'true'}
          accessibilityOverlay={values.accessibilityOverlay}
          xLines={Number(values.xLines)}
          legend={values.legend === 'false' ? false : values.legend}
          interactiveLegend={values.interactiveLegend}
        />
      }
      code={horizontalBarCode(values)}
      rows={rows}
      note={
        <>
          <Code>className</Code> goes on the wrapper. <Code>onBarClick</Code> opens a bar; see the
          Bar click example. A series can also set its own <Code>color</Code>; bar colors otherwise
          come from the Data Viz categorical tokens in order.
        </>
      }
    />
  )
}
