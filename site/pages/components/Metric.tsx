import { Code } from '../../../src/components/Code'
import { ContentBlock } from '../../../src/components/ContentBlock'
import { sentiment } from '../../../src/components/Chart'
import { Metric, MetricCard, MetricGrid, TrendBadge } from '../../../src/components/Metric'
import { Spark } from '../../../src/components/Spark'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { MetricPlayground } from './MetricPlayground'
import { GRID_CODE, LAST_14, METRIC_DEFAULTS, TREND_CODE, metricCode } from './metricCode'

const heroCode = metricCode(METRIC_DEFAULTS)
const cardCode = metricCode(METRIC_DEFAULTS, 'MetricCard')
const sparkCode = `import { sentiment } from "@/components/Chart"

<MetricGrid columns={3}>
  <MetricCard
    label="Total sessions"
    value="12,480"
    trend={8}
    spark={<Spark data={last14} dataKey="sessions" type="line" height={36} decorative />}
  />
  <MetricCard
    label="Signups"
    value="3,204"
    trend={-3}
    spark={
      <Spark
        data={last14}
        dataKey="signups"
        type="line"
        color={sentiment.negative}
        height={36}
        decorative
      />
    }
  />
  <MetricCard
    label="Conversions"
    value="862"
    trend={1}
    spark={<Spark data={last14} dataKey="conversions" type="bar" height={36} decorative />}
  />
</MetricGrid>`

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          previewPadding={8}
          storybook="data-viz-metric--playground"
          code={heroCode}
          description="A labeled number and what it did: the label, the value in mono, and a trend badge."
          preview={
            <div className="w-66">
              <Metric label="Total sessions" value="1,234" trend={8} />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Metric" registry="metric">
          Metric is a labeled number and what it did, the top row of a dashboard. The folder holds
          four parts: Metric itself, with no surface of its own; MetricCard, the same on a subtle
          Card; MetricGrid, the row they sit in; and TrendBadge, the arrow and change on its own.
          Put a bare Metric where something else is the surface, such as the hole of a Donut or
          under a Gauge. For the shape of a number over time beside it, add a Spark.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            <Code>value</Code> is shown as given, so format it first: <Code>"12,480"</Code>,{' '}
            <Code>"4.2%"</Code>. <Code>trend</Code> is the change as a number. Its sign picks the
            arrow: above zero is up, below is down, zero is flat. Which of those is good news is a
            separate question, answered by <Code>goodDirection</Code>, because churn, cost and load
            time going up is bad.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Each part, with the code behind it.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-card" title="MetricCard" subtitle="A metric on a subtle surface">
              <ExampleCard
                surface="primary"
                storybook="data-viz-metric--card"
                code={cardCode}
                description={
                  <>
                    A subtle Card with 12px of padding around the same Metric. It is the color of
                    the canvas, so put it on a primary surface, such as a ContentBlock. It fills its
                    row’s height, so cards in a row end level.
                  </>
                }
                preview={
                  <div className="w-74">
                    <MetricCard label="Total sessions" value="1,234" trend={8} />
                  </div>
                }
              />
            </Example>
            <Example id="example-grid" title="MetricGrid" subtitle="The row a dashboard opens with">
              <ExampleCard
                surface="subtle"
                storybook="data-viz-metric--grid"
                code={GRID_CODE}
                description={
                  <>
                    Four columns from <Code>md</Code> up, set by <Code>columns</Code>. Below that it
                    is always two, not one: four numbers stay legible two-up.
                  </>
                }
                preview={
                  <ContentBlock className="w-full">
                    <ContentBlock.Header>Overview</ContentBlock.Header>
                    <ContentBlock.Content>
                      <MetricGrid>
                        <MetricCard label="Total sessions" value="12,480" trend={8} />
                        <MetricCard label="Signups" value="3,204" trend={12} />
                        <MetricCard label="Conversion" value="4.2%" trend={-3} />
                        <MetricCard label="Churn" value="1.8%" trend={-6} goodDirection="down" />
                      </MetricGrid>
                    </ContentBlock.Content>
                  </ContentBlock>
                }
              />
            </Example>
            <Example
              id="example-trend"
              title="TrendBadge"
              subtitle="Direction and sentiment, apart"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-metric--trend"
                code={TREND_CODE}
                description={
                  <>
                    The arrow reports what the number did; the color says how to feel about it. With{' '}
                    <Code>goodDirection="down"</Code>, churn falling is green and still points down.
                  </>
                }
                preview={
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <TrendBadge trend={8} />
                      <TrendBadge trend={0} />
                      <TrendBadge trend={-3} />
                    </div>
                    <div className="flex items-center gap-3">
                      <TrendBadge trend={8} goodDirection="down" />
                      <TrendBadge trend={0} goodDirection="down" />
                      <TrendBadge trend={-3} goodDirection="down" />
                    </div>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-spark"
              title="Metric — Spark"
              subtitle="The shape beside the number"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-metric--with-spark"
                code={sparkCode}
                description={
                  <>
                    <Code>spark</Code> takes a decorative Spark, 24px to the right, its bottom on
                    the value’s baseline. Use a line rather than an area: beside a number, a fill
                    competes with it for the eye.
                  </>
                }
                preview={
                  <MetricGrid columns={3} className="w-full">
                    <MetricCard
                      label="Total sessions"
                      value="12,480"
                      trend={8}
                      spark={
                        <Spark
                          data={LAST_14}
                          dataKey="sessions"
                          type="line"
                          height={36}
                          decorative
                        />
                      }
                    />
                    <MetricCard
                      label="Signups"
                      value="3,204"
                      trend={-3}
                      spark={
                        <Spark
                          data={LAST_14}
                          dataKey="signups"
                          type="line"
                          color={sentiment.negative}
                          height={36}
                          decorative
                        />
                      }
                    />
                    <MetricCard
                      label="Conversions"
                      value="862"
                      trend={1}
                      spark={
                        <Spark
                          data={LAST_14}
                          dataKey="conversions"
                          type="bar"
                          height={36}
                          decorative
                        />
                      }
                    />
                  </MetricGrid>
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
              ['Label', 'Sans in Content/Subtle, cut to one line.'],
              [
                'Value',
                'Mono bold, text-xl, in Content/Emphasized, with tabular figures so a row of metrics aligns.',
              ],
              [
                'Trend badge',
                'A Badge: an arrow for the direction and the change. Green for good news, red for bad, neutral for none.',
              ],
              [
                'Spark',
                <>
                  An optional slot to the right, 24px away, through <Code>spark</Code>.
                </>,
              ],
              ['Card', 'MetricCard only: a subtle Card, 12px of padding, with no border.'],
            ]}
          />
        </DocSection>,
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Format the value before you pass it. The component prints what it is given.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Set <Code>goodDirection="down"</Code> when a rise is bad news: churn, cost, load
                  time. The color changes sides, and the arrow still says what the number did.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Put metric cards on a primary surface, such as inside a Content Block. A card is the same color as the canvas, so there it disappears.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Lay a row of cards out in a <Code>MetricGrid</Code>. On a phone it keeps two
                  across, where a Bento Grid would stack them.
                </>
              ),
            },
            {
              kind: 'dont',
              text: (
                <>
                  Don’t put a <Code>MetricCard</Code> in the middle of a Donut or a Gauge. Use{' '}
                  <Code>Metric</Code>, which has no surface of its own.
                </>
              ),
            },
            {
              kind: 'dont',
              text: (
                <>
                  Don’t put an <Code>area</Code> spark beside the number. The fill is louder than
                  the value; use a line.
                </>
              ),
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
            Nothing here takes focus: a metric is text. A Spark in the slot isn’t a tab stop either.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>Everything is plain text, read in order: the label, the value, the change.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              ['Label and value', 'Read as text. There is no role or ARIA added.'],
              [
                'Trend badge',
                <>
                  Its text, led by the direction in words: “Up 8%”, “Down 3%”, “No change 0%”. The
                  arrow is hidden from assistive technology and the color is not announced, so the
                  word, visually hidden, is what says which way it went.
                </>,
              ],
              [
                'Spark',
                <>
                  Pass it <Code>decorative</Code>: it is hidden, since the value and the change are
                  already read out beside it.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens each part paints with, in both themes. Text needs 4.5:1
            (WCAG 2.2 AA, 1.4.3). The badge’s arrow takes the badge’s text color, so its pair is the
            same.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Label',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'A bare Metric on a primary surface.',
              },
              {
                part: 'Value',
                foreground: 'content-emphasized',
                background: 'surface-background-primary',
                against: 'A bare Metric on a primary surface.',
              },
              {
                part: 'Card label',
                foreground: 'content-subtle',
                background: 'surface-background-subtle',
                against: 'MetricCard’s fill.',
              },
              {
                part: 'Card value',
                foreground: 'content-emphasized',
                background: 'surface-background-subtle',
                against: 'MetricCard’s fill.',
              },
              {
                part: 'Good news',
                foreground: 'decorative-green-foreground',
                background: 'decorative-green-background',
                against: 'The green badge’s text and arrow on its fill.',
              },
              {
                part: 'No change',
                foreground: 'decorative-neutral-foreground',
                background: 'decorative-neutral-background',
                against: 'The neutral badge’s text and arrow on its fill.',
              },
              {
                part: 'Bad news',
                foreground: 'decorative-red-foreground',
                background: 'decorative-red-background',
                against: 'The red badge’s text and arrow on its fill.',
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Metric`, written from the Radial page's template and Metric's record. */
export function MetricPage() {
  return (
    <ComponentPage
      title="Metric"
      source="src/components/Metric"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <MetricPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
