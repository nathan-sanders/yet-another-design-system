import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Text } from '../../../src/components/Text'
import { VerticalBar } from '../../../src/components/VerticalBar'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { VerticalBarPlayground } from './VerticalBarPlayground'
import {
  DAILY_CODE,
  DATASETS,
  SERIES,
  SERIES_CODE,
  SESSIONS,
  VERTICAL_BAR_DEFAULTS,
  verticalBarCode,
} from './verticalBarCode'

const heroCode = verticalBarCode(VERTICAL_BAR_DEFAULTS)

const groupedCode = verticalBarCode({
  ...VERTICAL_BAR_DEFAULTS,
  data: 'fortnight',
  label: 'Sessions, signups and conversions over 14 days',
  stacked: false,
})

const singleCode = verticalBarCode({
  ...VERTICAL_BAR_DEFAULTS,
  data: 'monthly',
  series: 'sessions',
  label: 'Sessions over 12 months',
  stacked: false,
})

/** `AccessibilityBorder`'s chart: five series, the fourth the yellow that is hard to find. */
const OVERLAY_SERIES = Array.from({ length: 5 }, (_, i) => ({
  key: `s${i}`,
  label: `Dataset ${i + 1}`,
}))
const OVERLAY_DATA = Array.from({ length: 8 }, (_, row) => {
  const entry: Record<string, unknown> = { name: `Cat ${row + 1}` }
  for (let i = 0; i < 5; i++) entry[`s${i}`] = 40 + ((row * 11 + i * 17) % 70)
  return entry
})

const overlayCode = `const series = Array.from({ length: 5 }, (_, i) => ({ key: \`s\${i}\`, label: \`Dataset \${i + 1}\` }))
const data = Array.from({ length: 8 }, (_, row) => {
  const entry = { name: \`Cat \${row + 1}\` }
  for (let i = 0; i < 5; i++) entry[\`s\${i}\`] = 40 + ((row * 11 + i * 17) % 70)
  return entry
})

<VerticalBar
  data={data}
  xKey="name"
  series={series}
  label="With border"
  stacked
  accessibilityOverlay
/>`

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          previewPadding={8}
          storybook="data-viz-verticalbar--playground"
          code={heroCode}
          description="Thirty-one days of three series, stacked, because together they make one figure."
          preview={
            <VerticalBar
              data={DATASETS.daily}
              xKey="date"
              series={SERIES}
              label="Sessions, signups and conversions over 31 days"
              stacked
            />
          }
        />,
        <ComponentUsage key="usage" name="VerticalBar" registry="vertical-bar">
          VerticalBar shows how much per category, as columns: per day, per month, per item. Stack
          the series only when they sum to a meaningful whole. When the category names are long, use
          HorizontalBar. For one breakdown with no axis, in a table cell or a card, use StackedBar.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One row per category, with a column per series. <Code>xKey</Code> names the category
            column. Dates can be <Code>Date</Code>s, ISO strings or timestamps, and the axis labels
            them as hours, days or months; anything else is labeled as it is.
          </Text>
          <CodeBlock code={DAILY_CODE} language="tsx" languageLabel={false} />
          <Text>
            Color comes from each series’ position in the array. In a stack the first series sits at
            the bottom.
          </Text>
          <CodeBlock code={SERIES_CODE} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-grouped"
              title="VerticalBar — Grouped"
              subtitle="Bars side by side, no total claimed"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-verticalbar--stacked-and-grouped"
                code={groupedCode}
                description={
                  <>
                    Grouped is the default, because it makes no claim that the series add up. Single
                    and grouped are the same drawing: the number of series decides it.
                  </>
                }
                preview={
                  <VerticalBar
                    data={DATASETS.fortnight}
                    xKey="date"
                    series={SERIES}
                    label="Sessions, signups and conversions over 14 days"
                  />
                }
              />
            </Example>
            <Example
              id="example-single-series"
              title="VerticalBar — Single series"
              subtitle="One measure over twelve months"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-verticalbar--single-series"
                code={singleCode}
                description="Bars cap at 24px wide. Past that a bar reads as a block of color rather than a length, so the rest of the band is air."
                preview={
                  <VerticalBar
                    data={DATASETS.monthly}
                    xKey="date"
                    series={SESSIONS}
                    label="Sessions over 12 months"
                  />
                }
              />
            </Example>
            <Example
              id="example-accessibility-overlay"
              title="VerticalBar — Accessibility overlay"
              subtitle="An outline for colors that are hard to find"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-verticalbar--accessibility-border"
                code={overlayCode}
                description={
                  <>
                    <Code>accessibilityOverlay</Code> outlines every segment. Use it when a series
                    takes one of the three categorical colors that fall short of 3:1 on the light
                    canvas, such as the fourth, yellow.
                  </>
                }
                preview={
                  <VerticalBar
                    data={OVERLAY_DATA}
                    xKey="name"
                    series={OVERLAY_SERIES}
                    label="With border"
                    stacked
                    accessibilityOverlay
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
                  A color swatch and a name per series. <Code>legend</Code> moves it or turns it
                  off.
                </>,
              ],
              ['Bar', 'One per series per category, up to 24px wide, with rounded corners.'],
              [
                'Segment',
                'In a stack, each series’ part of the column. A 1px gap of surface separates each from the one above.',
              ],
              [
                'Gridlines',
                <>
                  Solid horizontal rules at each y tick, five by default (<Code>yLines</Code>).
                </>,
              ],
              [
                'Axes',
                'Mono labels in Content/Subtle. The y axis rounds its top so every tick is round; the x axis labels as many categories as fit, fewer below 600px of width.',
              ],
              [
                'Tooltip',
                <>
                  Every series’ value for the category under the pointer, over a band the width of
                  the category. A Total row when <Code>showTotal</Code> is on.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for an amount per period, or per category with a short name. A name that needs room wants a Horizontal Bar.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Set <Code>stacked</Code> only when the parts add up to a real total. The tooltip
                  gains a Total row with it.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Turn on <Code>accessibilityOverlay</Code> when a series is yellow, or another
                  color that is hard to find on the page. It outlines every bar.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t stack to save width. Stacking invents a total, and the reader will try to read it.',
            },
            {
              kind: 'dont',
              text: 'Don’t group more than a few series. They all share one category’s width, so every series added makes every bar thinner.',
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
                'Move the tooltip from category to category. They stop at the first and last.',
              ],
              ['Enter', 'Shows or hides the tooltip.'],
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
                  per category, a column per series.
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
            Bars take the Data Viz categorical colors in a fixed order. Three of the twelve fall
            short of 3:1 on the light canvas, yellow most of all; where a chart uses one, turn on{' '}
            <Code>accessibilityOverlay</Code>. Text never wears a series color: the legend, the
            tooltip and the hidden table name every series and carry the values.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / VerticalBar`, written in code from the Radial page's template. */
export function VerticalBarPage() {
  return (
    <ComponentPage
      title="VerticalBar"
      source="src/components/VerticalBar"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <VerticalBarPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
