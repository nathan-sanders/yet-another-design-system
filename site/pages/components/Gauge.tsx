import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Gauge } from '../../../src/components/Gauge'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { GaugePlayground, TargetFigure } from './GaugePlayground'
import {
  DATASET_KEYS,
  GAUGE_DEFAULTS,
  SENTIMENT,
  SENTIMENT_CODE,
  STAGES,
  STAGES_CODE,
  gaugeCode,
} from './gaugeCode'

const heroCode = gaugeCode(GAUGE_DEFAULTS)
const metricCode = gaugeCode({ ...GAUGE_DEFAULTS, center: true })
const sentimentCode = `${SENTIMENT_CODE}

${gaugeCode({ ...GAUGE_DEFAULTS, data: 'sentiment', ...DATASET_KEYS.sentiment })}`
const clickCode = `const [opened, setOpened] = useState<string>()

<Gauge
  data={stages}
  nameKey="stage"
  valueKey="amount"
  label="Quarterly target by stage"
  onSliceClick={({ name, index }) => setOpened(\`\${name} (row \${index})\`)}
/>
<Text role="status" size="sm" color="subtle">
  {opened ? \`Opened \${opened}\` : "Click a slice"}
</Text>`

/** The stories' three stages, at the 400px the stories draw them. */
function Stages(props: Partial<Parameters<typeof Gauge>[0]>) {
  return (
    <Gauge
      className="w-full max-w-100"
      data={STAGES}
      nameKey="stage"
      valueKey="amount"
      label="Quarterly target by stage"
      {...props}
    />
  )
}

/** The Slice click story: a status line says which slice opened. */
function SliceClick() {
  const [opened, setOpened] = useState<string>()
  return (
    <div className="flex w-full max-w-100 flex-col gap-4">
      <Stages onSliceClick={({ name, index }) => setOpened(`${name} (row ${index})`)} />
      <Text role="status" size="sm" color="subtle">
        {opened ? `Opened ${opened}` : 'Click a slice'}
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
          storybook="data-viz-gauge--playground"
          code={heroCode}
          description="A quarter’s target by stage, as a half circle from left to right."
          preview={<Stages />}
        />,
        <ComponentUsage key="usage" name="Gauge" registry="gauge">
          Gauge shows how far along one thing is: a budget spent, a quota filled, a score out of a
          maximum. It is a donut folded in half, so it reads weakest of the polar charts at
          comparison: every slice gets half the arc a donut would give it. Reach for it when the
          story is “how far along”, and for Donut when it is “of what”.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            The same shape as Donut’s: one row per slice. <Code>nameKey</Code> names the slice and{' '}
            <Code>valueKey</Code> holds its value. The arc runs left to right in the order the rows
            arrive, so put what is done first and what remains last.
          </Text>
          <CodeBlock code={STAGES_CODE} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-metric"
              title="Gauge — Metric"
              subtitle="A figure on the shelf under the arch"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-gauge--with-metric"
                code={metricCode}
                description={
                  <>
                    Pass <Code>center</Code> a figure. A gauge’s arc is centered on its bottom edge,
                    so the content sits under the arch rather than in the middle of the box, and a
                    screen reader can reach it.
                  </>
                }
                preview={<Stages center={<TargetFigure />} />}
              />
            </Example>
            <Example
              id="example-sentiment"
              title="Gauge — Own colors"
              subtitle="Categories that carry a color of their own"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-gauge--sentiment"
                code={sentimentCode}
                description={
                  <>
                    <Code>colorKey</Code> names the property holding each slice’s color, for
                    categories that are a scale of their own, such as sentiment. The legend follows.
                  </>
                }
                preview={
                  <Gauge
                    className="w-full max-w-100"
                    data={SENTIMENT}
                    nameKey="tone"
                    valueKey="mentions"
                    colorKey="color"
                    label="Brand sentiment this week"
                  />
                }
              />
            </Example>
            <Example
              id="example-slice-click"
              title="Gauge — Slice click"
              subtitle="A slice that opens something"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-gauge--slice-click"
                code={clickCode}
                description={
                  <>
                    <Code>onSliceClick</Code> gets the row, its index in <Code>data</Code> and its
                    name. It fires on a click, on Enter or Space with the chart focused, and from
                    each slice’s button in the hidden table.
                  </>
                }
                preview={<SliceClick />}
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
                'Slice',
                'One per row of data, left to right over the top half. Its arc length is its share of the total.',
              ],
              ['Separator', 'A stroke in Surface/Background Primary between slices, as on Donut.'],
              [
                'Band',
                'Its inner radius is 80% of the outer, thinner than Donut’s 72%, so the arch doesn’t crowd the figure under it.',
              ],
              [
                'Shelf',
                <>
                  The space under the arch. Holds a figure through <Code>center</Code>.
                </>,
              ],
              [
                'Halo',
                'A thin arc of the slice’s color just outside the band, on hover. The slice itself does not grow.',
              ],
              [
                'Legend',
                <>
                  Names each slice by its color. Set <Code>legend</Code> to vertical for a long
                  list, or false to hide it.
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
              text: 'Use it for how far along one thing is: a budget spent, a quota filled, a score out of a maximum.',
            },
            {
              kind: 'do',
              text: 'Give what is left a row of its own. The slices always fill the arch, so without it any amount draws as full.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Put the figure in <Code>center</Code>. It sits under the arch, where the eye lands
                  first.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t use it to compare parts. Half a circle gives every slice half the arc a Donut would.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it for a task that is still running. A Progress Bar announces its value and can say that the end isn’t known.',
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
            The chart is one stop in the tab order, and the arrow keys walk the slices, as on Donut.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                <>
                  Focuses the chart and shows the first slice’s tooltip, then each legend key when{' '}
                  <Code>interactiveLegend</Code> is on.
                </>,
              ],
              [
                'Arrow keys',
                'Move the tooltip to the next or previous slice. Right and Down go forward, Left and Up back, and it wraps.',
              ],
              ['Home and End', 'Move the tooltip to the first or last slice.'],
              [
                'Enter or Space',
                <>
                  On the chart, opens the slice the tooltip is on, when <Code>onSliceClick</Code> is
                  set. On a legend key, switches its slice off or back on.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The arch is a picture to assistive technology, so the numbers travel beside it as a
            table.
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
                  A visually hidden table, captioned with the label: each slice’s name and value,
                  headed by <Code>nameKey</Code> and <Code>valueKey</Code>.
                </>,
              ],
              [
                'Slice buttons',
                <>
                  With <Code>onSliceClick</Code>, each row’s name in the table is a button that
                  opens the slice. They are out of the tab order, since the table is hidden; a
                  screen reader’s browse mode reaches them.
                </>,
              ],
              ['Center', 'Rendered outside the image, so the figure is read out too.'],
              [
                'Legend keys',
                <>
                  Real buttons with <Code>aria-pressed</Code> when <Code>interactiveLegend</Code> is
                  on.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color" id="color" title="Color">
          <Text>
            Slices take the Data Viz categorical colors in a fixed order, or their own through{' '}
            <Code>colorKey</Code>. Color is never the only label: the legend names every slice, and
            the tooltip and the hidden table carry the values.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Gauge`, written from the Radial page's template and Gauge's record. */
export function GaugePage() {
  return (
    <ComponentPage
      title="Gauge"
      source="src/components/Gauge"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <GaugePlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
