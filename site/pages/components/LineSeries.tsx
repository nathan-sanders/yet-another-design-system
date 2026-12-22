import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { LineSeries } from '../../../src/components/LineSeries'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { LineSeriesPlayground } from './LineSeriesPlayground'
import {
  DAILY_CODE,
  DATASETS,
  LINE_SERIES_DEFAULTS,
  SERIES,
  SERIES_CODE,
  WITH_TARGET,
  lineSeriesCode,
  seriesCode,
} from './lineSeriesCode'

const heroCode = lineSeriesCode(LINE_SERIES_DEFAULTS)

const benchmarkCode = `${seriesCode('withTarget', WITH_TARGET)}

<LineSeries
  data={fortnight}
  xKey="date"
  series={withTarget}
  label="Sessions and signups against target, over 14 days"
/>`

const linearCode = lineSeriesCode({
  ...LINE_SERIES_DEFAULTS,
  data: 'fortnight',
  label: 'Sessions, signups and conversions over 14 days',
  interpolation: 'linear',
})

const denseCode = lineSeriesCode({
  ...LINE_SERIES_DEFAULTS,
  data: 'quarter',
  label: 'Sessions, signups and conversions over 90 days',
  showPoints: false,
})

const clickCode = `/** "Jan 5", in UTC like the axis. */
const day = (row) =>
  new Date(row.date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })

const [opened, setOpened] = useState<string>()

<LineSeries
  data={daily}
  xKey="date"
  series={series}
  label="Sessions, signups and conversions over 31 days"
  onPointClick={({ row, index, series }) =>
    setOpened(\`\${day(row)} · \${series?.label ?? "every series"} (row \${index})\`)
  }
/>
<Text role="status" size="sm" color="subtle">
  {opened ? \`Opened \${opened}\` : "Click a day"}
</Text>`

/** "Jan 5", in UTC like the axis. */
const day = (row: Record<string, unknown>) =>
  new Date(String(row.date)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })

/** The `PointClick` story: a day that opens something, reported under the chart. */
function PointClick() {
  const [opened, setOpened] = useState<string>()
  return (
    <div className="flex w-full flex-col gap-4">
      <LineSeries
        data={DATASETS.daily}
        xKey="date"
        series={SERIES}
        label="Sessions, signups and conversions over 31 days"
        onPointClick={({ row, index, series }) =>
          setOpened(`${day(row)} · ${series?.label ?? 'every series'} (row ${index})`)
        }
      />
      <Text role="status" size="sm" color="subtle">
        {opened ? `Opened ${opened}` : 'Click a day'}
      </Text>
    </div>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          previewPadding={8}
          storybook="data-viz-lineseries--playground"
          code={heroCode}
          description="Thirty-one days of three series, a marker at every point, over five gridlines."
          preview={
            <LineSeries
              data={DATASETS.daily}
              xKey="date"
              series={SERIES}
              label="Sessions, signups and conversions over 31 days"
            />
          }
        />,
        <ComponentUsage key="usage" name="LineSeries" registry="line-series">
          LineSeries shows change over time, for up to twelve series. Use it when the reader wants
          the level of each series and how it moved. For how much, as a filled shape, use
          AreaSeries; for amounts per category, use VerticalBar; for two measures against each
          other, use Scatter.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One row per x value, with a column per series. <Code>xKey</Code> names the x column, and
            dates can be <Code>Date</Code>s, ISO strings or timestamps. The axis works out from the
            span whether to label hours, days or months, and writes the month only where it changes.
          </Text>
          <CodeBlock code={DAILY_CODE} language="tsx" languageLabel={false} />
          <Text>
            Each series names its column with <Code>key</Code> and its legend entry with{' '}
            <Code>label</Code>. Color and marker come from its position in the array, so keep the
            order the same on every chart that shows the same series.
          </Text>
          <CodeBlock code={SERIES_CODE} language="tsx" languageLabel={false} />
          <Text>
            A row with no value for a series breaks its line there and draws no marker, so a line
            can stop at today while another runs on.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-benchmark"
              title="LineSeries — Benchmark"
              subtitle="A target the series are measured against"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-lineseries--with-benchmark"
                code={benchmarkCode}
                description={
                  <>
                    <Code>benchmark: true</Code> draws a series in the neutral benchmark gray and
                    dashed. It takes no categorical slot, so the real series keep their colors.
                  </>
                }
                preview={
                  <LineSeries
                    data={DATASETS.fortnight}
                    xKey="date"
                    series={WITH_TARGET}
                    label="Sessions and signups against target, over 14 days"
                  />
                }
              />
            </Example>
            <Example
              id="example-linear"
              title="LineSeries — Linear"
              subtitle="Straight segments between points"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-lineseries--interpolation"
                code={linearCode}
                description={
                  <>
                    The default <Code>curve</Code> is monotone, so it never draws a peak higher than
                    a measured point. <Code>linear</Code> joins the points with straight lines. A
                    series can override either with its own <Code>curve</Code>.
                  </>
                }
                preview={
                  <LineSeries
                    data={DATASETS.fortnight}
                    xKey="date"
                    series={SERIES}
                    label="Sessions, signups and conversions over 14 days"
                    interpolation="linear"
                  />
                }
              />
            </Example>
            <Example
              id="example-dense"
              title="LineSeries — Dense"
              subtitle="Ninety days, no markers"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-lineseries--dense"
                code={denseCode}
                description={
                  <>
                    Past about forty points per series the markers merge into a band along the line.
                    Set <Code>showPoints</Code> to false and let the line’s shape do the work.
                  </>
                }
                preview={
                  <LineSeries
                    data={DATASETS.quarter}
                    xKey="date"
                    series={SERIES}
                    label="Sessions, signups and conversions over 90 days"
                    showPoints={false}
                  />
                }
              />
            </Example>
            <Example
              id="example-point-click"
              title="LineSeries — Point click"
              subtitle="A day that opens something"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-lineseries--point-click"
                code={clickCode}
                description={
                  <>
                    <Code>onPointClick</Code> takes a click anywhere in a day’s column, the column
                    the tooltip is showing. A click on a marker also says which series. From the
                    keyboard, arrow to a day and press Enter.
                  </>
                }
                preview={<PointClick />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Legend',
                <>
                  A swatch and a name per series: the line with its marker on it. Above the plot by
                  default; <Code>legend</Code> moves it or turns it off.
                </>,
              ],
              [
                'Line',
                'One per series, 1.5px with round ends. A dashed line is a benchmark or a projection.',
              ],
              [
                'Plot point',
                'An 8px marker at each value, its shape from the series’ position. Hollow shapes are filled with the surface so the line does not show through.',
              ],
              [
                'Gridlines',
                <>
                  Solid horizontal rules at each y tick, five by default (<Code>yLines</Code>).
                  Never dashed, so a dashed line always means a series.
                </>,
              ],
              [
                'Axes',
                'Mono labels in Content/Subtle. The y axis rounds its top so every tick is round; the x axis labels as many points as fit, fewer below 600px of width.',
              ],
              [
                'Tooltip',
                'Every series’ value at the x under the pointer, in legend order, over a rule that tracks the pointer.',
              ],
            ]}
          />
        </DocSection>,
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for a level that moves over time. When the amount itself is the story, Area Series says how much.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Mark a target or a prior period with <Code>benchmark</Code>. It takes the neutral
                  gray and a dashed line, and every real series keeps its color.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Turn <Code>showPoints</Code> off past about forty points a series. The markers
                  merge into a band, and the line’s shape still does the work.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Leave a missing reading out of its row. The line breaks at the gap, where a zero would draw a drop that never happened.',
            },
            {
              kind: 'dont',
              text: 'Don’t join categories that have no order. A line between two products claims there is something in between; use a Vertical Bar.',
            },
            {
              kind: 'dont',
              text: 'Don’t dash a series that was measured. A dash says projection or benchmark, and it has to keep meaning that.',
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
            The plot is one stop in the tab order, and the arrow keys walk it from inside.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                <>
                  Focuses each legend key when <Code>interactiveLegend</Code> is on, then the plot.
                  The legend sits above the plot, so it comes first.
                </>,
              ],
              [
                'Left and right arrows',
                'Move the tooltip from point to point. They stop at the first and last.',
              ],
              [
                'Enter',
                <>
                  Shows or hides the tooltip. With <Code>onPointClick</Code>, opens the point
                  instead, and so does Space.
                </>,
              ],
              ['Enter or Space', 'On a legend key, switches its series off or back on.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            A label alone gives a screen reader user one sentence where everyone else sees every
            value, so the chart ships both.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Chart',
                <>
                  <Code>role="img"</Code>, named by the <Code>label</Code> prop.
                </>,
              ],
              [
                'Data',
                <>
                  A visually hidden table beside the chart, captioned by <Code>label</Code>: a row
                  per x value, a column per series.
                </>,
              ],
              [
                'Points',
                <>
                  With <Code>onPointClick</Code>, each row of the table is a button named after its
                  date, out of the tab order but reachable in browse mode.
                </>,
              ],
              [
                'Legend keys',
                <>
                  A list. Real buttons with <Code>aria-pressed</Code> when{' '}
                  <Code>interactiveLegend</Code> is on.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color" id="color" title="Color">
          <Text>
            Lines take the Data Viz categorical colors in a fixed order, and markers cycle through
            eleven shapes, so two series stay apart without color. A benchmark takes the neutral
            benchmark gray and a dash. Text never wears a series color: the legend, the tooltip and
            the hidden table name every series and carry the values.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / LineSeries`, written in code from the Radial page's template. */
export function LineSeriesPage() {
  return (
    <ComponentPage
      title="LineSeries"
      source="src/components/LineSeries"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <LineSeriesPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
