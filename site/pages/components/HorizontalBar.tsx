import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { HorizontalBar } from '../../../src/components/HorizontalBar'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { HorizontalBarPlayground } from './HorizontalBarPlayground'
import {
  BROWSERS_CODE,
  CHANNELS_CODE,
  CHANNEL_SERIES,
  CHANNEL_SERIES_CODE,
  DATASETS,
  HORIZONTAL_BAR_DEFAULTS,
  RESPONSES,
  SESSIONS,
  horizontalBarCode,
} from './horizontalBarCode'

const heroCode = horizontalBarCode(HORIZONTAL_BAR_DEFAULTS)

const channels = {
  ...HORIZONTAL_BAR_DEFAULTS,
  data: 'channels',
  yKey: 'channel',
  series: 'channelSeries',
  label: 'Sessions, signups and conversions by channel',
} as const

const stackedCode = horizontalBarCode({ ...channels, stacked: true })

const longLabelsCode = horizontalBarCode({
  ...HORIZONTAL_BAR_DEFAULTS,
  data: 'questions',
  yKey: 'question',
  series: 'responses',
  label: 'Help center questions by number of responses',
})

const clickCode = `const [opened, setOpened] = useState<string>()

<HorizontalBar
  data={channels}
  yKey="channel"
  series={channelSeries}
  label="Sessions, signups and conversions by channel"
  onBarClick={({ row, index, series }) =>
    setOpened(\`\${row.channel} · \${series?.label ?? "every series"} (row \${index})\`)
  }
/>
<Text role="status" size="sm" color="subtle">
  {opened ? \`Opened \${opened}\` : "Click a bar"}
</Text>`

/** The `BarClick` story: a bar that opens something, reported under the chart. */
function BarClick() {
  const [opened, setOpened] = useState<string>()
  return (
    <div className="flex w-full flex-col gap-4">
      <HorizontalBar
        data={DATASETS.channels}
        yKey="channel"
        series={CHANNEL_SERIES}
        label="Sessions, signups and conversions by channel"
        onBarClick={({ row, index, series }) =>
          setOpened(`${String(row.channel)} · ${series?.label ?? 'every series'} (row ${index})`)
        }
      />
      <Text role="status" size="sm" color="subtle">
        {opened ? `Opened ${opened}` : 'Click a bar'}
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
          storybook="data-viz-horizontalbar--playground"
          code={heroCode}
          description="Sessions for eight browsers, one labeled row each, largest first."
          preview={
            <HorizontalBar
              data={DATASETS.browsers}
              yKey="browser"
              series={SESSIONS}
              label="Sessions by browser"
            />
          }
        />,
        <ComponentUsage key="usage" name="HorizontalBar" registry="horizontal-bar">
          HorizontalBar shows how much per named category, as rows: browsers, channels, teams,
          questions. Reach for it over VerticalBar when the category names need the room. It is
          never a chart over time; time reads left to right, so use VerticalBar. For one bar with no
          axis, in a table cell or a card, use StackedBar.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One row per category, in the order you want them read, top to bottom. <Code>yKey</Code>{' '}
            names the category column, and its values are labeled as they are.
          </Text>
          <CodeBlock code={BROWSERS_CODE} language="tsx" languageLabel={false} />
          <Text>
            For several series, give each row a column per series. Color comes from each series’
            position in the array, and in a stack the first sits against the baseline.
          </Text>
          <CodeBlock
            code={`${CHANNELS_CODE}\n\n${CHANNEL_SERIES_CODE}`}
            language="tsx"
            languageLabel={false}
          />
          <Text>
            The height follows the rows: 32px a row, or enough for each bar in a group to reach
            16px, plus the axis. Every row is labeled, so more rows make a taller chart, not a
            sparser one.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-stacked"
              title="HorizontalBar — Stacked"
              subtitle="Parts of one figure, per row"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-horizontalbar--stacked-and-grouped"
                code={stackedCode}
                description={
                  <>
                    <Code>stacked</Code> puts a row’s series end to end, with a 1px gap between
                    segments and a Total row in the tooltip. Use it only when the parts sum to
                    something.
                  </>
                }
                preview={
                  <HorizontalBar
                    data={DATASETS.channels}
                    yKey="channel"
                    series={CHANNEL_SERIES}
                    label="Sessions, signups and conversions by channel"
                    stacked
                  />
                }
              />
            </Example>
            <Example
              id="example-long-labels"
              title="HorizontalBar — Long labels"
              subtitle="The case the chart exists for"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-horizontalbar--long-labels"
                code={longLabelsCode}
                description="The category axis measures its longest label and takes that width from the plot. Labels are never truncated, and there is no cap."
                preview={
                  <HorizontalBar
                    data={DATASETS.questions}
                    yKey="question"
                    series={RESPONSES}
                    label="Help center questions by number of responses"
                  />
                }
              />
            </Example>
            <Example
              id="example-bar-click"
              title="HorizontalBar — Bar click"
              subtitle="A bar that opens something"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-horizontalbar--bar-click"
                code={clickCode}
                description={
                  <>
                    <Code>onBarClick</Code> opens a bar’s row and says which series it was. From the
                    keyboard, arrow to a row and press Enter; there the series is set only when the
                    chart has one.
                  </>
                }
                preview={<BarClick />}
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
              [
                'Category axis',
                'Every row’s name on the left, in mono Content/Subtle, with the baseline the bars grow from.',
              ],
              [
                'Bar',
                'One per series per row, growing right from the baseline, with rounded corners. In a stack, a 1px gap separates each segment from the next.',
              ],
              [
                'Gridlines',
                <>
                  Solid vertical rules at each value tick, five by default (<Code>xLines</Code>).
                </>,
              ],
              [
                'Value axis',
                'Mono labels along the bottom. Its top is rounded so every tick is round.',
              ],
              [
                'Tooltip',
                <>
                  Every series’ value for the row under the pointer, over a band the height of the
                  row. A Total row when <Code>showTotal</Code> is on.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/HorizontalBar/CLAUDE.md, ## Best practices.
        // The family's rules are on the Chart page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Reach for it when the category names need the room. A column label sits under a 24px bar; a row label has the whole row.',
            },
            {
              kind: 'do',
              text: 'Give it the rows in the order you want them read. It reads top-down like a table, and a ranked list arrives sorted.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Let the height follow the rows. Set <Code>height</Code> only when something else
                  owns it, as a dashboard row does.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t use it for change over time. Time reads left to right; a bar over time is a Vertical Bar.',
            },
            {
              kind: 'dont',
              text: 'Don’t stack series that do not sum to something. The rule is the column chart’s, on its side.',
            },
            {
              kind: 'dont',
              text: 'Don’t give it a paragraph for a category name. The axis takes the room it needs from the plot, and it has no cap.',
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
            The plot is one stop in the tab order. Recharts’ own arrow keys do nothing on a chart
            this way round, so the chart walks its rows itself, and the tooltip follows.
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
                'Down or right arrow',
                'Moves to the next row, wrapping from the last to the first.',
              ],
              [
                'Up or left arrow',
                'Moves to the previous row, wrapping from the first to the last.',
              ],
              ['Home and End', 'Move to the first and the last row.'],
              [
                'Enter or Space',
                <>
                  With <Code>onBarClick</Code>, opens the row the arrows are on. On a legend key,
                  switches its series off or back on.
                </>,
              ],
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
                'Bars',
                <>
                  With <Code>onBarClick</Code>, each row of the table is a button named after its
                  category, out of the tab order but reachable in browse mode.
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
            <Code>accessibilityOverlay</Code>. Category names stay in Content/Subtle, never a series
            color: the legend, the tooltip and the hidden table name every series and carry the
            values.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / HorizontalBar`, written in code from the Radial page's template. */
export function HorizontalBarPage() {
  return (
    <ComponentPage
      title="HorizontalBar"
      source="src/components/HorizontalBar"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <HorizontalBarPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
