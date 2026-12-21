import { Ellipsis } from 'lucide-react'

import { BentoGrid } from '../../../src/components/BentoGrid'
import { Button } from '../../../src/components/Button'
import {
  ChartLegend,
  ChartSwatch,
  ChartTooltip,
  categorical,
  categoricalScale,
  chartMarkers,
  formatFullNumber,
  type ChartSwatchShape,
} from '../../../src/components/Chart'
import { dailyData, radarData, sliceData } from '../../../src/components/Chart/sample-data'
import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { ContentBlock } from '../../../src/components/ContentBlock'
import { Donut } from '../../../src/components/Donut'
import { LineSeries } from '../../../src/components/LineSeries'
import { MetricCard, MetricGrid } from '../../../src/components/Metric'
import { Radar } from '../../../src/components/Radar'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ChartPlayground } from './ChartPlayground'
import {
  CHART_DEFAULTS,
  DASHBOARD_CODE,
  FORTNIGHT_CODE,
  PLOT_CODE,
  SERIES,
  SERIES_CODE,
  chartCode,
} from './chartCode'

const SLICES = sliceData(6)
const TOTAL = SLICES.reduce((sum, row) => sum + (row.sessions as number), 0)
const RADAR_SERIES = [
  { key: 'modelA', label: 'Model A' },
  { key: 'modelB', label: 'Model B' },
  { key: 'modelC', label: 'Model C' },
]

/** The Dashboard story's block: a Content Block owns the title and the menu, the chart the plot. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ContentBlock className="h-full">
      <ContentBlock.Header
        actions={<Button appearance="ghost" startIcon={Ellipsis} aria-label={`${title} options`} />}
      >
        {title}
      </ContentBlock.Header>
      <ContentBlock.Content>{children}</ContentBlock.Content>
    </ContentBlock>
  )
}

/** `Data Viz/Dashboard`'s `Reference`: the grid the `↪ Data Viz` Docs frame previews. */
function Dashboard() {
  return (
    <BentoGrid columns={4} className="w-full">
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
            data={dailyData(31)}
            xKey="date"
            series={SERIES}
            label="Sessions, signups and conversions over 31 days"
            height={260}
          />
        </Block>
      </BentoGrid.Cell>
      <BentoGrid.Cell colSpan={2}>
        <Block title="Donut chart">
          <Donut
            data={SLICES}
            nameKey="browser"
            valueKey="sessions"
            label="Sessions by browser"
            height={260}
            interactiveLegend
            center={
              <>
                <Text render={<span />} size="sm" color="subtle">
                  Total
                </Text>
                <Text render={<span />} size="2xl" weight="semibold" color="emphasized">
                  {formatFullNumber(TOTAL)}
                </Text>
              </>
            }
          />
        </Block>
      </BentoGrid.Cell>
      <BentoGrid.Cell colSpan={2}>
        <Block title="Radar chart">
          <Radar
            data={radarData(5)}
            axisKey="dimension"
            series={RADAR_SERIES}
            label="Three models across five dimensions"
            height={260}
            interactiveLegend
          />
        </Block>
      </BentoGrid.Cell>
    </BentoGrid>
  )
}

/** The `Legends` story's twelve, to show the legend collapsing past `max`. */
const MANY_SERIES = Array.from({ length: 12 }, (_, i) => ({
  key: `series-${i}`,
  label: `Dataset ${i + 1}`,
}))

const legendsCode = `<ChartLegend type="horizontal" series={series} />
<ChartLegend type="vertical" series={series} />
<ChartLegend type="stepped" startLabel="Low" endLabel="High" />
<ChartLegend type="gradient" startLabel="Low" endLabel="High" />
<ChartLegend type="horizontal" max={6} series={twelveSeries} />`

const TOOLTIP_PAYLOAD = [
  { dataKey: 'sessions', value: 1943 },
  { dataKey: 'signups', value: 1544 },
  { dataKey: 'conversions', value: 312 },
]

const tooltipCode = `{/* Recharts passes active, payload and label inside a chart; here they are set by hand. */}
<ChartTooltip
  active
  series={series}
  label="Jan 17"
  payload={[
    { dataKey: "sessions", value: 1943 },
    { dataKey: "signups", value: 1544 },
    { dataKey: "conversions", value: 312 },
  ]}
/>
<ChartTooltip active showTotal series={series} label="Jan 17" payload={…} />`

const SHAPES: ChartSwatchShape[] = [...chartMarkers, 'colorSwatch', 'solidLine', 'dashedLine']

const swatchesCode = `const shapes = [...chartMarkers, "colorSwatch", "solidLine", "dashedLine"]

{shapes.map((shape, i) => (
  <div key={shape} className="flex items-center gap-2">
    <ChartSwatch shape={shape} color={categorical(i % 12)} />
    <Text render={<span />} size="sm" color="subtle" mono>{shape}</Text>
  </div>
))}`

const scaleCode = `{categoricalScale.map((color, i) => (
  <div key={color} className="flex items-center gap-2">
    <ChartSwatch shape="colorSwatch" color={color} />
    <Text render={<span />} size="sm" color="subtle" mono className="tabular-nums">
      {String(i + 1).padStart(2, "0")}
    </Text>
  </div>
))}`

function Overview() {
  return (
    <Sections>
      {[
        // The Dashboard story is blocks on the canvas rather than a chart on a
        // surface, so its preview keeps the recessed fill that shows the blocks.
        <ExampleCard
          key="hero"
          hero
          previewPadding={8}
          storybook="data-viz-dashboard--reference"
          code={DASHBOARD_CODE}
          description="Four charts in Content Blocks on a Bento Grid: one color order, one legend, one tooltip and one set of axis rules across all of them."
          preview={<Dashboard />}
        />,
        <ComponentUsage
          key="usage"
          name="Chart"
          registry="chart"
          imports={['ChartContainer', 'ChartLegend', 'ChartTooltip']}
        >
          Chart is the chrome every chart in the library sits in: the container, the legend, the
          tooltip, the swatch, the palette and the axis rules. Nothing in it draws a chart. Use a
          chart component (LineSeries, VerticalBar, Donut and the rest), which brings all of it.
          Reach for <Code>ChartContainer</Code> yourself only to build a chart the library does not
          have, so it keeps the same legend, tooltip and accessible table as every other.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            Every chart on a cartesian axis takes the same two arrays. <Code>data</Code> is one row
            per x value, with a column per series; <Code>xKey</Code> names the x column.
          </Text>
          <CodeBlock code={FORTNIGHT_CODE} language="tsx" languageLabel={false} />
          <Text>
            <Code>series</Code> names the columns to plot, in a fixed order. Everything but{' '}
            <Code>key</Code> and <Code>label</Code> has a default.
          </Text>
          <CodeBlock code={SERIES_CODE} language="tsx" languageLabel={false} />
          <TwoColumns
            label="ChartSeries"
            head={['Field', 'What it does']}
            rows={[
              ['key', 'The property to read from each row of data.'],
              ['label', 'The name a reader sees, in the legend, the tooltip and the hidden table.'],
              [
                'color',
                'Overrides the series’ position in the categorical scale. Almost never needed.',
              ],
              [
                'marker',
                'The plot-point shape, or false for a line with no points. Defaults to the series’ position in the marker cycle.',
              ],
              ['dashed', 'Draws the line dashed: a projection, or an incomplete period.'],
              [
                'benchmark',
                'A target, a prior period or an average. Takes the benchmark gray, dashed, and no categorical slot.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="composing" id="composing" title="Composing a chart">
          <Text>
            <Code>ChartContainer</Code> takes a Recharts chart as its child. It resolves the series
            and puts them in context, measures its width, labels the plot and builds the hidden
            table. The plot reads the visible series and whether the chart is wide from{' '}
            <Code>useVisibleSeries</Code> and <Code>useChart</Code>, and takes its grid, axes and
            tooltip from the same recipes the library’s charts use.
          </Text>
          <CodeBlock code={PLOT_CODE} language="tsx" languageLabel={false} />
          <CodeBlock code={chartCode(CHART_DEFAULTS)} language="tsx" languageLabel={false} />
          <Text>
            The Properties tab draws this pair live. Turn every series’ animation off, as here:
            motion comes from the tokens, not from the chart library.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>The shared parts on their own, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-legends"
              title="ChartLegend — Types"
              subtitle="Two to name series, two to label a scale"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-chart--legends"
                code={legendsCode}
                description={
                  <>
                    <Code>horizontal</Code> and <Code>vertical</Code> name series.{' '}
                    <Code>stepped</Code> and <Code>gradient</Code> label the ends of a sequential
                    ramp; use the one that matches how the marks are colored. Past <Code>max</Code>,
                    the rest collapse into “+N more” rather than repeat a color.
                  </>
                }
                preview={
                  <div className="flex w-full flex-col gap-8">
                    <ChartLegend type="horizontal" series={SERIES} />
                    <ChartLegend type="vertical" series={SERIES} />
                    <ChartLegend type="stepped" startLabel="Low" endLabel="High" />
                    <ChartLegend type="gradient" startLabel="Low" endLabel="High" />
                    <ChartLegend type="horizontal" max={6} series={MANY_SERIES} />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-tooltip"
              title="ChartTooltip — At rest"
              subtitle="The card, outside a chart"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-chart--tooltip"
                code={tooltipCode}
                description={
                  <>
                    Names in Content/Subtle, values in mono so a column of them aligns, and a swatch
                    for identity. <Code>showTotal</Code> adds a Total row, right when the parts sum
                    to something.
                  </>
                }
                preview={
                  <div className="flex flex-wrap items-start justify-center gap-6">
                    <ChartTooltip active series={SERIES} label="Jan 17" payload={TOOLTIP_PAYLOAD} />
                    <ChartTooltip
                      active
                      showTotal
                      series={SERIES}
                      label="Jan 17"
                      payload={TOOLTIP_PAYLOAD}
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-swatches"
              title="ChartSwatch — Shapes"
              subtitle="Fourteen keys, one per kind of mark"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-chart--swatches"
                code={swatchesCode}
                description={
                  <>
                    Eleven markers on a rule, the key for a line chart. <Code>colorSwatch</Code> for
                    a chart of areas, bars or slices; the two line styles for a series without
                    points and for a benchmark.
                  </>
                }
                preview={
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
                    {SHAPES.map((shape, i) => (
                      <div key={shape} className="flex items-center gap-2">
                        <ChartSwatch shape={shape} color={categorical(i % 12)} />
                        <Text render={<span />} size="sm" color="subtle" mono>
                          {shape}
                        </Text>
                      </div>
                    ))}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-categorical-scale"
              title="Chart — Categorical scale"
              subtitle="Twelve colors, in the order a chart assigns them"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-chart--categorical-scale"
                code={scaleCode}
                description="Series take these by position, never by rank. Past twelve, the scale returns the placeholder gray rather than wrapping."
                preview={
                  <div className="flex flex-wrap justify-center gap-3">
                    {categoricalScale.map((color, i) => (
                      <div key={color} className="flex items-center gap-2">
                        <ChartSwatch shape="colorSwatch" color={color} />
                        <Text
                          render={<span />}
                          size="sm"
                          color="subtle"
                          mono
                          className="tabular-nums"
                        >
                          {String(i + 1).padStart(2, '0')}
                        </Text>
                      </div>
                    ))}
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Part', 'Description']}
            rows={[
              [
                'ChartContainer',
                'The wrapper: the header, then the plot at a fixed height, then the hidden table. It measures its own width, and below 600px the chart counts as narrow.',
              ],
              [
                'ChartLegend',
                <>
                  Goes in <Code>header</Code>. A swatch and a name per series, read from the
                  container. With <Code>interactiveLegend</Code>, each row is a button.
                </>,
              ],
              [
                'Plot',
                <>
                  The Recharts chart, inside a <Code>role="img"</Code> labeled by <Code>label</Code>
                  .
                </>,
              ],
              [
                'Overlay',
                <>
                  Content over the plot, such as a donut’s total, beside the image rather than in it
                  (<Code>overlay</Code>).
                </>,
              ],
              [
                'ChartTooltip',
                'The card for the point under the pointer: a heading, a swatch, name and value per series, and an optional Total.',
              ],
              [
                'ChartSwatch',
                'The key for one series: a marker on a rule, a color square or a line. Used by the legend and the tooltip.',
              ],
              ['Hidden table', 'Every value, visually hidden beside the plot, captioned by label.'],
            ]}
            first={160}
          />
        </DocSection>,
        // Word for word from src/components/Chart/CLAUDE.md, ## Best practices:
        // the data-viz family's rules, which every chart page shares.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Pick the chart by the question. Change over time is a line or an area, amounts per category a bar — on its side when the category names need the room — parts of one whole a donut, two measures against each other a scatter.',
            },
            {
              kind: 'do',
              text: 'Keep the legend on, even for one series. The swatch is what says which color and shape mean the thing the title names.',
            },
            {
              kind: 'do',
              text: 'Keep every series in the order the data was given. Color and marker come from position, which is what lets two charts on one dashboard agree.',
            },
            {
              kind: 'do',
              text: 'Put a chart inside a Content Block. The block owns the title and the overflow menu; the chart owns the plot.',
            },
            {
              kind: 'do',
              text: 'Give every chart a label that says what it shows, as a sentence. It is the accessible name and the hidden table’s caption.',
            },
            {
              kind: 'dont',
              text: 'Don’t put more than twelve series on one chart. Past twelve the scale returns gray on purpose; group, facet or filter instead.',
            },
            {
              kind: 'dont',
              text: 'Don’t color text in the series color. Identity comes from the swatch beside it, and three of the twelve hues are illegible as text.',
            },
            {
              kind: 'dont',
              text: 'Don’t add a target as a series. A benchmark takes the neutral gray and a dashed line, and no categorical slot.',
            },
            {
              kind: 'dont',
              text: 'Don’t dash a gridline. A dashed line means a projection or a benchmark, and it has to stay the only dashed thing on the plot.',
            },
            {
              kind: 'dont',
              text: 'Don’t animate a chart. Motion comes from the tokens, not from the chart library.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            What the arrows do depends on the plot. A cartesian chart with Recharts’{' '}
            <Code>accessibilityLayer</Code> walks its x axis; <Code>keyboard</Code> makes the
            container walk the marks itself for the shapes where Recharts’ arrows do nothing, and
            for a treemap, which has no keyboard of its own, makes the plot the tab stop too.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={200}
            rows={[
              [
                'Tab',
                <>
                  Focuses each legend key when <Code>interactiveLegend</Code> is on, then the plot.
                  The legend sits in the header, above the plot, so it comes first.
                </>,
              ],
              [
                'Left and right arrows',
                <>
                  With the default <Code>keyboard="axis"</Code>, Recharts moves the tooltip from
                  point to point, stopping at the ends.
                </>,
              ],
              [
                'Arrows, Home and End',
                <>
                  With <Code>keyboard="slices"</Code>, <Code>"rows"</Code>, <Code>"tiles"</Code> or{' '}
                  <Code>"marks"</Code>, move to the next or previous mark, or the first or last, and
                  wrap. The tooltip follows.
                </>,
              ],
              [
                'Enter or Space',
                <>
                  With <Code>onRowActivate</Code>, opens the row the tooltip is on. On a legend key,
                  switches its series off or back on.
                </>,
              ],
            ]}
          />
          <Text>
            The focused plot wears the library’s focus ring, set by the container on Recharts’ SVG,
            and a click on the plot shows none.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            A label alone gives a screen reader user one sentence where everyone else sees every
            value, so the container renders both, as siblings: inside a <Code>role="img"</Code>,
            nothing would be announced.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={160}
            rows={[
              [
                'Plot',
                <>
                  <Code>role="img"</Code>, named by <Code>label</Code>.
                </>,
              ],
              [
                'Data',
                <>
                  A visually hidden table captioned by <Code>label</Code>: a row per row of{' '}
                  <Code>data</Code>, headed by its x value through <Code>formatX</Code>, a column
                  per series through <Code>formatY</Code>. The first column’s header is the{' '}
                  <Code>xKey</Code> itself. A chart of another shape passes its own{' '}
                  <Code>table</Code>.
                </>,
              ],
              [
                'Rows',
                <>
                  With <Code>onRowActivate</Code>, each row header is a button, out of the tab order
                  but reachable in browse mode.
                </>,
              ],
              [
                'Overlay',
                'Rendered outside the image, so a total or a headline figure is read out.',
              ],
              [
                'Legend keys',
                <>
                  A list. With <Code>interactiveLegend</Code>, real buttons with{' '}
                  <Code>aria-pressed</Code>; a switched-off series keeps its row, grayed and struck
                  through.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color" id="color" title="Color">
          <Text>
            Marks take the Data Viz categorical colors by position, assigned over every series
            before any is switched off, so the survivors never repaint. Text never wears a series
            color: the legend, the axis labels and the tooltip’s names stay in Content/Subtle, with
            identity from the swatch beside them. The chrome’s text is measured here, on the primary
            surface a chart sits on.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Legend and axis labels',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'Label on the chart’s surface. Tooltip names use the same pair.',
              },
              {
                part: 'Tooltip value',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'Value on the tooltip card.',
              },
              {
                part: 'Tooltip heading',
                foreground: 'content-emphasized',
                background: 'surface-background-primary',
                against: 'Heading and Total on the tooltip card.',
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-background-primary',
                against: 'The ring around a focused legend key, on the chart’s surface.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Chart`: the shared chrome, written in code from the Radial page's template. */
export function ChartPage() {
  return (
    <ComponentPage
      title="Chart"
      source="src/components/Chart"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ChartPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
