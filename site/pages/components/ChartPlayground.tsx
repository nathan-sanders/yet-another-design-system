import { useState } from 'react'
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts'

import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  chartGridProps,
  chartTooltipWrapperStyle,
  cursorHighlight,
  dateTickFormatter,
  formatDateTick,
  inferXPreset,
  markerShape,
  surface,
  useChart,
  useVisibleSeries,
  xAxisProps,
  yAxisProps,
} from '../../../src/components/Chart'
import { Code } from '../../../src/components/Code'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  type PropRow,
} from '../../docs/Playground'
import {
  CHART_DEFAULTS,
  DATASETS,
  HEADERS,
  NONE,
  SERIES_SETS,
  SWATCHES,
  chartCode,
  type ChartValues,
} from './chartCode'
import { previewHeight } from './lineSeriesCode'

/**
 * A line plot that reads its series, colors and width from the container
 * around it: the smallest chart that shows what `ChartContainer` hands its
 * child. `PLOT_CODE` in `chartCode.ts` is this source as a reader would write
 * it; keep the two in step.
 */
export function SessionsPlot({
  data,
  xKey,
}: {
  data: readonly Record<string, unknown>[]
  xKey: string
}) {
  // The visible series: one switched off in the legend stops being drawn,
  // and the rest keep the colors they already had.
  const series = useVisibleSeries()
  const wide = useChart()?.wide ?? true
  const values = data.map((row) => row[xKey])
  const preset = inferXPreset(values)

  return (
    <LineChart
      data={data as Record<string, unknown>[]}
      margin={{ top: 4, right: 8, bottom: 0, left: 0 }}
      accessibilityLayer
    >
      <CartesianGrid {...chartGridProps} />
      <XAxis
        dataKey={xKey}
        {...xAxisProps({ wide, count: data.length })}
        tickFormatter={dateTickFormatter(values, preset, { wide })}
      />
      <YAxis {...yAxisProps()} />
      <Tooltip
        cursor={{ stroke: cursorHighlight, strokeWidth: 1 }}
        isAnimationActive={false}
        wrapperStyle={chartTooltipWrapperStyle}
        content={<ChartTooltip formatLabel={(value) => formatDateTick(value, preset)} />}
      />
      {series.map((s) => {
        const marker = s.marker
        return (
          <Line
            key={s.key}
            dataKey={s.key}
            name={s.label}
            type="monotone"
            stroke={s.color}
            strokeWidth={1.5}
            strokeDasharray={s.dashed ? '6 4' : undefined}
            isAnimationActive={false}
            dot={
              marker === false
                ? false
                : (point: { cx?: number; cy?: number | null; index?: number }) =>
                    point.cy == null
                      ? null
                      : markerShape({
                          marker,
                          color: s.color,
                          surface,
                          size: 8,
                          strokeWidth: 1.5,
                          cx: point.cx ?? 0,
                          cy: point.cy,
                          key: `${s.key}-${point.index}`,
                        })
            }
          />
        )
      })}
    </LineChart>
  )
}

/**
 * The Properties tab: a live ChartContainer around `SessionsPlot`, the code
 * for it, and a table of the props a reader sets with a control for each.
 */
export function ChartPlayground() {
  const [values, setValues] = useState(CHART_DEFAULTS)
  const set =
    <K extends keyof ChartValues>(key: K) =>
    (value: ChartValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const data = DATASETS[values.data]

  const rows: PropRow[] = [
    {
      name: 'series',
      type: 'ChartSeries[]',
      description:
        'The series, in a fixed order. Color and marker are assigned from position here.',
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
      name: 'data',
      type: 'Record<string, unknown>[]',
      description: 'The rows the chart plots, and what the hidden table is built from.',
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
      description:
        'The property holding each row’s x value. Heads the hidden table’s first column.',
      control: <TextControl label="xKey" value={values.xKey} onChange={set('xKey')} />,
    },
    {
      name: 'label',
      type: 'string',
      description:
        'What the chart shows, as a sentence. The plot’s accessible name and the table’s caption.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'height',
      type: 'number',
      description: 'Plot height in pixels, never a percentage. Defaults to 280.',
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
      name: 'header',
      type: 'ReactNode',
      description: (
        <>
          Rendered above the plot: where the legend goes. Here a <Code>ChartLegend</Code> of either
          categorical type.
        </>
      ),
      control: (
        <ChoiceControl
          label="header"
          value={values.header}
          options={HEADERS}
          onChange={set('header')}
          labelOf={(header) => (header === NONE ? NONE : capitalize(header))}
        />
      ),
    },
    {
      name: 'swatch',
      type: 'ChartSwatchShape',
      description:
        'The key for series that name no marker. colorSwatch for a chart of areas, bars or slices.',
      control: (
        <ChoiceControl
          label="swatch"
          value={values.swatch}
          options={SWATCHES}
          onChange={set('swatch')}
        />
      ),
    },
    {
      name: 'swatchLine',
      type: 'boolean',
      description:
        'Whether a marker key draws the line under its shape. Defaults to true; Scatter turns it off.',
      control: (
        <ToggleControl
          label="swatchLine"
          checked={values.swatchLine}
          onChange={set('swatchLine')}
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
      typeWidth={190}
      preview={
        <ChartContainer
          series={SERIES_SETS[values.series]}
          data={data}
          xKey={values.xKey}
          label={values.label}
          height={previewHeight(values.height)}
          header={values.header === NONE ? undefined : <ChartLegend type={values.header} />}
          swatch={values.swatch === NONE ? undefined : values.swatch}
          swatchLine={values.swatchLine}
          interactiveLegend={values.interactiveLegend}
        >
          <SessionsPlot data={data} xKey={values.xKey} />
        </ChartContainer>
      }
      code={chartCode(values)}
      rows={rows}
      note={
        <>
          <Code>SessionsPlot</Code>’s source is in the Overview, under Composing a chart.{' '}
          <Code>formatX</Code> and <Code>formatY</Code> set how values read in the hidden table,{' '}
          <Code>table</Code> replaces it, <Code>overlay</Code> lays content over the plot,{' '}
          <Code>responsive={'{false}'}</Code> takes a plot drawn in the DOM rather than SVG,{' '}
          <Code>onRowActivate</Code> and <Code>keyboard</Code> wire a click on a mark, and{' '}
          <Code>className</Code> goes on the wrapper. <Code>ChartLegend</Code>’s own props are{' '}
          <Code>type</Code>, <Code>series</Code>, <Code>max</Code>, <Code>scale</Code>,{' '}
          <Code>startLabel</Code> and <Code>endLabel</Code>; <Code>ChartTooltip</Code> and{' '}
          <Code>ChartSwatch</Code> are shown in the Examples.
        </>
      }
    />
  )
}
