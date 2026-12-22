import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { categorical, sentiment } from '../../../src/components/Chart'
import { Spark } from '../../../src/components/Spark'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { SparkPlayground } from './SparkPlayground'
import { DATASETS, ROWS_CODE, SPARK_DEFAULTS, TYPES, sparkCode } from './sparkCode'

const heroCode = sparkCode(SPARK_DEFAULTS)
const typesCode = TYPES.map((type) => sparkCode({ ...SPARK_DEFAULTS, type })).join('\n')

const METRICS = [
  {
    label: 'Sessions',
    value: '12,480',
    delta: '+8%',
    color: sentiment.positive,
    key: 'sessions',
    colorCode: 'sentiment.positive',
  },
  {
    label: 'Signups',
    value: '3,204',
    delta: '−3%',
    color: sentiment.negative,
    key: 'signups',
    colorCode: 'sentiment.negative',
  },
  {
    label: 'Conversions',
    value: '862',
    delta: '+1%',
    color: categorical(0),
    key: 'conversions',
    colorCode: 'categorical(0)',
  },
]

const inMetricCode = `import { categorical, sentiment } from "@/components/Chart"

${METRICS.map(
  (m) => `<div className="flex w-60 flex-col gap-1 rounded-lg border border-surface-border p-4">
  <Text size="sm" color="subtle">${m.label}</Text>
  <Text size="2xl" weight="semibold" color="emphasized">${m.value}</Text>
  <Text size="sm" color="subtle" mono>${m.delta} vs last month</Text>
  <Spark
    data={last14}
    dataKey="${m.key}"
    type="area"
    color={${m.colorCode}}
    height={40}
    decorative
  />
</div>`,
).join('\n')}`

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          previewPadding={8}
          storybook="data-viz-spark--playground"
          code={heroCode}
          description="Fourteen days of sessions as a line at 96px, with no axes, grid or tooltip."
          preview={
            <Spark
              className="w-full max-w-68"
              data={DATASETS.last14}
              dataKey="sessions"
              label="Sessions over 14 days"
            />
          }
        />,
        <ComponentUsage key="usage" name="Spark" registry="spark">
          Spark is a shape the size of a word: which way a number has been moving, beside the number
          itself. It has no axes, grid, legend or tooltip, because it makes no claim a reader is
          meant to measure. One series, always. When values have to be read off it or two series
          compared, use LineSeries, AreaSeries or VerticalBar. Beside a Metric, it goes in the
          Metric’s <Code>spark</Code> slot.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            The rows, in order, and <Code>dataKey</Code>, the one property to plot. The x position
            is each row’s place in the array, so sort the rows first.
          </Text>
          <CodeBlock code={ROWS_CODE} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-types" title="Spark — Types" subtitle="Line, bar and area">
              <ExampleCard
                surface="primary"
                storybook="data-viz-spark--types"
                code={typesCode}
                description={
                  <>
                    <Code>type</Code> draws a line, bars rounded like a real bar chart’s, or an
                    area: the same line with a 16% wash under it.
                  </>
                }
                preview={
                  <div className="flex w-full flex-wrap justify-center gap-8">
                    {TYPES.map((type) => (
                      <figure key={type} className="flex w-full max-w-68 flex-col gap-2">
                        <Text render={<figcaption />} size="sm" color="subtle" mono>
                          {type}
                        </Text>
                        <Spark
                          data={DATASETS.last14}
                          dataKey="sessions"
                          type={type}
                          label="Sessions over 14 days"
                        />
                      </figure>
                    ))}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-in-a-metric"
              title="Spark — Beside a number"
              subtitle="Decorative, at about 40px"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-spark--in-a-metric"
                code={inMetricCode}
                description={
                  <>
                    The size it is for. The value and its change are already in text beside it, so
                    it is <Code>decorative</Code>: announcing it would give a screen reader a vaguer
                    second version of a number it has just read. Its color can follow the change.
                  </>
                }
                preview={
                  <div className="flex flex-wrap justify-center gap-6">
                    {METRICS.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex w-60 flex-col gap-1 rounded-lg border border-surface-border p-4"
                      >
                        <Text size="sm" color="subtle">
                          {metric.label}
                        </Text>
                        <Text size="2xl" weight="semibold" color="emphasized">
                          {metric.value}
                        </Text>
                        <Text size="sm" color="subtle" mono>
                          {metric.delta} vs last month
                        </Text>
                        <Spark
                          data={DATASETS.last14}
                          dataKey={metric.key}
                          type="area"
                          color={metric.color}
                          height={40}
                          decorative
                        />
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
            head={['Element', 'Description']}
            rows={[
              [
                'Mark',
                'A 2px line, bars with a 1px gap, or a line with a 16% wash, in the first categorical color unless color says otherwise.',
              ],
              ['Box', 'As wide as its container and as tall as height. Nothing else is drawn.'],
            ]}
          />
        </DocSection>,
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Set it beside the number it explains and pass <Code>decorative</Code>. The text
                  already says the trend, and announcing the shape repeats it less clearly.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Give it a <Code>label</Code> when it is the only thing carrying the trend.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>type="line"</Code> beside a number, and save <Code>area</Code> for a
                  spark that stands alone. A fill competes with the number.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t plot two series. At this size they are two lines a few pixels apart; use a chart with an axis.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it where someone needs to read a value. It has no axis, no tooltip and no hidden table.',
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
            Nothing in a spark takes focus: it has no tooltip and no points to walk, so the chart
            library’s keyboard layer is turned off.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>One of two things, and the types make you pick.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Mode', 'What is announced']}
            first={180}
            rows={[
              [
                'decorative',
                <>
                  Nothing: <Code>aria-hidden</Code>. For a spark beside the number it summarizes.
                </>,
              ],
              [
                'label',
                <>
                  <Code>role="img"</Code>, named by the label. For a spark that is the only thing
                  carrying the information. There is no hidden table.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color" id="color" title="Color">
          <Text>
            The mark takes the first Data Viz categorical color, or the token passed to{' '}
            <Code>color</Code>, such as a sentiment color that matches the change beside it. The
            shape, not the color, shows the direction.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Spark`, written from the Radial page's template and Spark's record. */
export function SparkPage() {
  return (
    <ComponentPage
      title="Spark"
      source="src/components/Spark"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <SparkPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
