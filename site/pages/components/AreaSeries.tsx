import { AreaSeries } from '../../../src/components/AreaSeries'
import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { AreaSeriesPlayground } from './AreaSeriesPlayground'
import {
  AREA_SERIES_DEFAULTS,
  DAILY_CODE,
  DATASETS,
  SERIES,
  SERIES_CODE,
  SESSIONS,
  SMALLEST_FIRST,
  areaSeriesCode,
} from './areaSeriesCode'

const heroCode = areaSeriesCode(AREA_SERIES_DEFAULTS)

const gradientCode = areaSeriesCode({
  ...AREA_SERIES_DEFAULTS,
  data: 'fortnight',
  label: 'Sessions and signups over 14 days',
  fill: 'gradient',
})

const paintOrderCode = `{/* Largest first: correct. */}
${areaSeriesCode({
  ...AREA_SERIES_DEFAULTS,
  data: 'fortnight',
  label: 'Sessions and signups over 14 days',
  height: '200',
})}

{/* Smallest first: the larger series is buried. */}
${areaSeriesCode({
  ...AREA_SERIES_DEFAULTS,
  data: 'fortnight',
  series: 'smallestFirst',
  height: '200',
  label: 'Sessions and signups over 14 days, smallest first',
})}`

const singleCode = areaSeriesCode({
  ...AREA_SERIES_DEFAULTS,
  data: 'monthly',
  series: 'sessions',
  label: 'Sessions over 12 months',
  fill: 'gradient',
})

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          previewPadding={8}
          storybook="data-viz-areaseries--playground"
          code={heroCode}
          description="Thirty-one days of two series as solid areas, the larger one painted first."
          preview={
            <AreaSeries
              data={DATASETS.daily}
              xKey="date"
              series={SERIES}
              label="Sessions and signups over 31 days"
            />
          }
        />,
        <ComponentUsage key="usage" name="AreaSeries" registry="area-series">
          AreaSeries shows how much over time, as a filled shape. The fill makes the amount the
          message, so the same data reads as bigger than it does as a line. When series cross and no
          paint order keeps them readable, use LineSeries. When the parts sum to a whole, use
          VerticalBar with <Code>stacked</Code>: there is no stacked area.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One row per x value, with a column per series. <Code>xKey</Code> names the x column, and
            dates can be <Code>Date</Code>s, ISO strings or timestamps.
          </Text>
          <CodeBlock code={DAILY_CODE} language="tsx" languageLabel={false} />
          <Text>
            The <Code>series</Code> array is the paint order, back to front. A solid area hides
            whatever is behind it, so put the largest first.
          </Text>
          <CodeBlock code={SERIES_CODE} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-gradient"
              title="AreaSeries — Gradient"
              subtitle="A wash that fades downward"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-areaseries--fills"
                code={gradientCode}
                description={
                  <>
                    <Code>fill="gradient"</Code> fades each series from its color to transparent,
                    and draws the edge in the series color, since there the line is the mark.
                  </>
                }
                preview={
                  <AreaSeries
                    data={DATASETS.fortnight}
                    xKey="date"
                    series={SERIES}
                    label="Sessions and signups over 14 days"
                    fill="gradient"
                  />
                }
              />
            </Example>
            <Example
              id="example-paint-order"
              title="AreaSeries — Paint order"
              subtitle="Largest first, and what happens otherwise"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-areaseries--paint-order"
                code={paintOrderCode}
                description="Solid areas are opaque and paint in array order. Put the smaller series first and the larger one covers it."
                preview={
                  <div className="flex w-full flex-col gap-8">
                    <AreaSeries
                      data={DATASETS.fortnight}
                      xKey="date"
                      series={SERIES}
                      label="Sessions and signups over 14 days"
                      height={200}
                    />
                    <AreaSeries
                      data={DATASETS.fortnight}
                      xKey="date"
                      series={SMALLEST_FIRST}
                      label="Sessions and signups over 14 days, smallest first"
                      height={200}
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-single-series"
              title="AreaSeries — Single series"
              subtitle="One measure over twelve months"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-areaseries--single-series"
                code={singleCode}
                description="One series still keeps its legend: the swatch says which color is the thing the label names."
                preview={
                  <AreaSeries
                    data={DATASETS.monthly}
                    xKey="date"
                    series={SESSIONS}
                    label="Sessions over 12 months"
                    fill="gradient"
                  />
                }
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
                  A color swatch and a name per series. An area has no plot point, so its key is the
                  plain square. <Code>legend</Code> moves it or turns it off.
                </>,
              ],
              [
                'Area',
                'One per series, filled to the baseline. Solid at full opacity, or a gradient to transparent.',
              ],
              [
                'Edge',
                'The top line, 1px. Surface-colored on a solid area, to separate it from the one behind; series-colored on a gradient.',
              ],
              [
                'Gridlines',
                <>
                  Solid horizontal rules at each y tick, five by default (<Code>yLines</Code>).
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
              text: 'Use it for an amount over time. The fill says how much, where a line says what level.',
            },
            {
              kind: 'do',
              text: 'Order the series largest first when the fill is solid. The array is the paint order, back to front, and a solid area hides whatever is behind it.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>fill="gradient"</Code> when no area should hide another. The fill fades
                  out, and the edge carries the series color.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t use solid areas for series that cross. No order keeps both in view, and two lines can cross and stay readable.',
            },
            {
              kind: 'dont',
              text: 'Don’t expect the areas to add up. They sit in front of each other, not on top; for parts of a real total, stack a Vertical Bar.',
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
            Areas take the Data Viz categorical colors in a fixed order. On a solid chart the
            surface color does the separating: each edge is drawn in it, so two areas never meet
            without a gap. Text never wears a series color: the legend, the tooltip and the hidden
            table name every series and carry the values.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / AreaSeries`, written in code from the Radial page's template. */
export function AreaSeriesPage() {
  return (
    <ComponentPage
      title="AreaSeries"
      source="src/components/AreaSeries"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <AreaSeriesPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
