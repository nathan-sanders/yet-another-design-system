import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Donut } from '../../../src/components/Donut'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { DonutPlayground, TotalFigure } from './DonutPlayground'
import {
  BROWSERS,
  BROWSERS_CODE,
  DONUT_DEFAULTS,
  SENTIMENT,
  SENTIMENT_CODE,
  DATASET_KEYS,
  donutCode,
} from './donutCode'

const heroCode = donutCode(DONUT_DEFAULTS)
const totalCode = donutCode({ ...DONUT_DEFAULTS, center: true })
const sentimentCode = `${SENTIMENT_CODE}

${donutCode({ ...DONUT_DEFAULTS, data: 'sentiment', ...DATASET_KEYS.sentiment })}`
const legendCode = donutCode({ ...DONUT_DEFAULTS, legend: 'vertical', interactiveLegend: true })
const clickCode = `const [opened, setOpened] = useState<string>()

<Donut
  data={browsers}
  nameKey="browser"
  valueKey="sessions"
  label="Sessions by browser"
  onSliceClick={({ name, index }) => setOpened(\`\${name} (row \${index})\`)}
/>
<Text role="status" size="sm" color="subtle">
  {opened ? \`Opened \${opened}\` : "Click a slice"}
</Text>`

/** The stories' six browsers. */
function Browsers(props: Partial<Parameters<typeof Donut>[0]>) {
  return (
    <Donut
      className="w-full"
      data={BROWSERS}
      nameKey="browser"
      valueKey="sessions"
      label="Sessions by browser"
      {...props}
    />
  )
}

/** The Slice click story: a status line says which slice opened. */
function SliceClick() {
  const [opened, setOpened] = useState<string>()
  return (
    <div className="flex w-full flex-col gap-4">
      <Browsers onSliceClick={({ name, index }) => setOpened(`${name} (row ${index})`)} />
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
          storybook="data-viz-donut--playground"
          code={heroCode}
          description="Sessions by browser, six slices clockwise from twelve o’clock, separated by a surface-colored stroke."
          preview={<Browsers />}
        />,
        <ComponentUsage key="usage" name="Donut" registry="donut">
          Donut shows the parts of one whole. Use it for a few categories that add up to something,
          such as sessions by browser or mentions by sentiment. Past about six slices the small ones
          become arcs of a few degrees: group the tail into “Other”, or use HorizontalBar, which
          labels every row. For progress toward one thing, use Gauge. For values measured against a
          shared target rather than adding up, use Radial.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One row per slice: the row is the category. <Code>nameKey</Code> names the slice and{' '}
            <Code>valueKey</Code> holds its value. Slices keep the order the rows arrive in, and
            take the categorical colors in that order.
          </Text>
          <CodeBlock code={BROWSERS_CODE} language="tsx" languageLabel={false} />
          <Text>
            When the categories have colors of their own, put each color on its row and name the
            property with <Code>colorKey</Code>. Rows without one keep their color by position.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-total" title="Donut — Total" subtitle="The sum in the hole">
              <ExampleCard
                surface="primary"
                storybook="data-viz-donut--with-total"
                code={totalCode}
                description={
                  <>
                    Pass <Code>center</Code> the total or a headline figure. It renders beside the
                    chart rather than inside the SVG, so a screen reader can reach it, and it lets
                    the pointer through to the slices behind it.
                  </>
                }
                preview={<Browsers center={<TotalFigure />} />}
              />
            </Example>
            <Example
              id="example-legend"
              title="Donut — Interactive legend"
              subtitle="Switch slices off, with the legend beside the ring"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-donut--vertical-legend"
                code={legendCode}
                description={
                  <>
                    With <Code>interactiveLegend</Code>, each key switches its slice off and back
                    on. The slices that stay keep their colors. A vertical legend suits a long list.
                  </>
                }
                preview={<Browsers legend="vertical" interactiveLegend />}
              />
            </Example>
            <Example
              id="example-sentiment"
              title="Donut — Own colors"
              subtitle="Categories that carry a color of their own"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-donut--sentiment"
                code={sentimentCode}
                description={
                  <>
                    Positive is green because it is positive, not because it came first.{' '}
                    <Code>colorKey</Code> names the property holding each slice’s color, and the
                    legend follows.
                  </>
                }
                preview={
                  <Donut
                    className="w-full"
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
              title="Donut — Slice click"
              subtitle="A slice that opens something"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-donut--slice-click"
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
                'One per row of data, clockwise from twelve o’clock. Its arc length is its share of the total.',
              ],
              [
                'Separator',
                'A stroke in Surface/Background Primary between slices, rather than a gap in the geometry.',
              ],
              [
                'Hole',
                <>
                  Inside the ring, whose inner radius is 72% of the outer. Holds the total through{' '}
                  <Code>center</Code>.
                </>,
              ],
              [
                'Halo',
                'A thin arc of the slice’s color just outside the ring, on hover. The slice itself does not grow.',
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
              text: 'Use it for parts of one whole, up to about six slices. Past that, group the small ones into Other, or use a Horizontal Bar.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Put the total in <Code>center</Code>, usually as a Metric. It is the one figure
                  the slices can’t show.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Save <Code>colorKey</Code> for slices that are a scale of their own, such as
                  sentiment. Otherwise color comes from position, so two charts agree.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t use it when two close values have to be told apart. Arcs are harder to compare than bars on one baseline.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it for values that don’t add up to one whole. The ring always closes, so it shows shares either way.',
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
          <Text>The chart is one stop in the tab order, and the arrow keys walk the slices.</Text>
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
            The ring is a picture to assistive technology, so the numbers travel beside it as a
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
              ['Center', 'Rendered outside the image, so the total is read out too.'],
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
            the tooltip and the hidden table carry the values. The separator is Surface/Background
            Primary, so it follows the theme.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Donut`, written from the Radial page's template and Donut's record. */
export function DonutPage() {
  return (
    <ComponentPage
      title="Donut"
      source="src/components/Donut"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <DonutPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
