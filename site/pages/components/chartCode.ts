import { dailyData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'
import { NONE, rowsCode, seriesCode } from './lineSeriesCode'

/**
 * The Chart playground's state and the code it writes, as plain data so
 * `chartCode.test.ts` can check it without a browser. The playground drives
 * `ChartContainer` around a small line plot of the page's own
 * (`SessionsPlot` in `ChartPlayground.tsx`, whose source is `PLOT_CODE`).
 */

export const SERIES = [
  { key: 'sessions', label: 'Sessions' },
  { key: 'signups', label: 'Signups' },
  { key: 'conversions', label: 'Conversions' },
]

/** Two series and a target, which takes the benchmark gray and no categorical slot. */
export const WITH_TARGET = [
  { key: 'sessions', label: 'Sessions' },
  { key: 'signups', label: 'Signups' },
  { key: 'conversions', label: 'Target', benchmark: true },
]

export const DATASETS = { fortnight: dailyData(14), daily: dailyData(31) } as const
export const SERIES_SETS = { series: SERIES, withTarget: WITH_TARGET } as const

export const FORTNIGHT_CODE = rowsCode('fortnight', DATASETS.fortnight)
export const SERIES_CODE = seriesCode('series', SERIES)

/** `header`'s choices: no legend, or a `ChartLegend` of either categorical type. */
export const HEADERS = [NONE, 'horizontal', 'vertical'] as const
/** `swatch`'s choices: the line chart's default, or one of the two keys a chart without points uses. */
export const SWATCHES = [NONE, 'colorSwatch', 'solidLine'] as const
export { NONE }

export interface ChartValues {
  data: keyof typeof DATASETS
  xKey: string
  series: keyof typeof SERIES_SETS
  label: string
  height: string
  header: (typeof HEADERS)[number]
  swatch: (typeof SWATCHES)[number]
  swatchLine: boolean
  interactiveLegend: boolean
}

export const CHART_DEFAULTS: ChartValues = {
  data: 'fortnight',
  xKey: 'date',
  series: 'series',
  label: 'Sessions, signups and conversions over 14 days',
  height: '280',
  header: 'horizontal',
  swatch: NONE,
  swatchLine: true,
  interactiveLegend: false,
}

/** The legend element `header` takes, as written. */
const headerAttribute = (header: ChartValues['header']) =>
  header !== NONE &&
  (header === 'horizontal'
    ? 'header={<ChartLegend />}'
    : `header={<ChartLegend type="${header}" />}`)

/**
 * The code for what the preview shows: the container, then the plot inside
 * it. `series`, `data`, `xKey` and `label` are required and always written;
 * the rest only when they differ from the default.
 */
export function chartCode(values: ChartValues) {
  const height = typedNumber(values.height)
  return jsxElement(
    'ChartContainer',
    [
      `series={${values.series}}`,
      `data={${values.data}}`,
      stringAttribute('xKey', values.xKey),
      stringAttribute('label', values.label),
      height !== undefined && height !== 280 && `height={${height}}`,
      headerAttribute(values.header),
      values.swatch !== NONE && `swatch="${values.swatch}"`,
      !values.swatchLine && 'swatchLine={false}',
      values.interactiveLegend && 'interactiveLegend',
    ],
    `<SessionsPlot data={${values.data}} xKey=${JSON.stringify(values.xKey)} />`,
  )
}

/**
 * `SessionsPlot`'s source, as a reader would write it from the package. Keep
 * it in step with the component in `ChartPlayground.tsx`.
 */
export const PLOT_CODE = `import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts"
import {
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
} from "@/components/Chart"

/** A line plot that reads its series, colors and width from the container around it. */
function SessionsPlot({ data, xKey }: { data: Record<string, unknown>[]; xKey: string }) {
  // The visible series: one switched off in the legend stops being drawn,
  // and the rest keep the colors they already had.
  const series = useVisibleSeries()
  const wide = useChart()?.wide ?? true
  const values = data.map((row) => row[xKey])
  const preset = inferXPreset(values)

  return (
    <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }} accessibilityLayer>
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
            strokeDasharray={s.dashed ? "6 4" : undefined}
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
                          key: \`\${s.key}-\${point.index}\`,
                        })
            }
          />
        )
      })}
    </LineChart>
  )
}`

/** The Dashboard story's `Reference` grid, which the Overview opens on. */
export const DASHBOARD_CODE = `function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ContentBlock className="h-full">
      <ContentBlock.Header
        actions={<Button appearance="ghost" startIcon={Ellipsis} aria-label={\`\${title} options\`} />}
      >
        {title}
      </ContentBlock.Header>
      <ContentBlock.Content>{children}</ContentBlock.Content>
    </ContentBlock>
  )
}

<BentoGrid columns={4}>
  <BentoGrid.Cell colSpan={4}>
    <Block title="Metric grid">
      <MetricGrid>
        <MetricCard label="Total sessions" value="12,480" trend={8} />
        <MetricCard label="Signups" value="3,204" trend={12} />
        <MetricCard label="Conversion" value="4.2%" trend={-3} />
        <MetricCard label="Churn" value="1.8%" trend={-6} goodDirection="down" />
      </MetricGrid>
    </Block>
  </BentoGrid.Cell>

  <BentoGrid.Cell colSpan={4}>
    <Block title="Line series">
      <LineSeries
        data={daily}
        xKey="date"
        series={series}
        label="Sessions, signups and conversions over 31 days"
        height={260}
      />
    </Block>
  </BentoGrid.Cell>

  <BentoGrid.Cell colSpan={2}>
    <Block title="Donut chart">
      <Donut
        data={browsers}
        nameKey="browser"
        valueKey="sessions"
        label="Sessions by browser"
        height={260}
        interactiveLegend
        center={
          <>
            <Text size="sm" color="subtle">Total</Text>
            <Text size="2xl" weight="semibold" color="emphasized">9,050</Text>
          </>
        }
      />
    </Block>
  </BentoGrid.Cell>

  <BentoGrid.Cell colSpan={2}>
    <Block title="Radar chart">
      <Radar
        data={models}
        axisKey="dimension"
        series={[
          { key: "modelA", label: "Model A" },
          { key: "modelB", label: "Model B" },
          { key: "modelC", label: "Model C" },
        ]}
        label="Three models across five dimensions"
        height={260}
        interactiveLegend
      />
    </Block>
  </BentoGrid.Cell>
</BentoGrid>`
