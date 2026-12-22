import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { HeatMap } from '../../../src/components/HeatMap'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { HeatMapPlayground } from './HeatMapPlayground'
import {
  DATASET_TEXT,
  HEAT_MAP_DEFAULTS,
  QUARTERS,
  QUARTERS_CODE,
  WEEK,
  heatMapCode,
} from './heatMapCode'

const heroCode = heatMapCode(HEAT_MAP_DEFAULTS)
const smallGridCode = heatMapCode({
  ...HEAT_MAP_DEFAULTS,
  data: 'quarters',
  ...DATASET_TEXT.quarters,
  cellHeight: '48',
  legend: 'quietBusy',
})
const everyFourthCode = heatMapCode({
  ...HEAT_MAP_DEFAULTS,
  label: 'Engagement by day of the week and hour of the day',
  valueLabel: 'Engagements',
  cellHeight: '34',
  columnLabelEvery: '4',
  legend: 'fewerMore',
})
const scaleCode = heatMapCode({ ...HEAT_MAP_DEFAULTS, scale: 'c', cellHeight: '24' })

/** The stories' week by hour. */
function Week(props: Partial<Parameters<typeof HeatMap>[0]>) {
  return (
    <HeatMap
      className="w-full"
      rows={WEEK.rows}
      columns={WEEK.columns}
      values={WEEK.values}
      label="Sessions by day of week and hour"
      valueLabel="Sessions"
      {...props}
    />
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
          storybook="data-viz-heatmap--playground"
          code={heroCode}
          description="Sessions by day of the week and hour, with the gradient legend above. Quiet hours have no data and are drawn as nothing."
          preview={<Week />}
        />,
        <ComponentUsage key="usage" name="HeatMap" registry="heat-map">
          HeatMap shows how much across two dimensions at once: a week by hour, quarters by region.
          Each cell’s shade is its magnitude on one sequential ramp. Use it for spotting where the
          busy and quiet stretches are, not for reading exact values, which live in the tooltip and
          the hidden table. For one dimension, use a bar chart; for change over time, a line.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            Three arrays: <Code>rows</Code> top to bottom, <Code>columns</Code> left to right, and{' '}
            <Code>values</Code> as <Code>[row][column]</Code>. Use <Code>null</Code> for a cell with
            no measurement. It is drawn as nothing, since painting it the lightest step would claim
            a measurement of “almost none”.
          </Text>
          <CodeBlock code={QUARTERS_CODE} language="tsx" languageLabel={false} />
          <Text>
            The scale runs from the smallest value in the whole grid to the largest, not per row, so
            every cell can be compared with every other. Set <Code>min</Code> and <Code>max</Code>{' '}
            to hold the scale still across two charts that have to be compared, or to pin zero at
            the bottom.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-small-grid"
              title="HeatMap — Small grid"
              subtitle="Four by four, with taller cells and the legend’s own words"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-heatmap--small-grid"
                code={smallGridCode}
                description={
                  <>
                    A small grid takes a taller <Code>cellHeight</Code>. The legend’s ends say what
                    low and high mean here. West in Q3 has no data, so it is empty.
                  </>
                }
                preview={
                  <HeatMap
                    className="w-full"
                    rows={QUARTERS.rows}
                    columns={QUARTERS.columns}
                    values={QUARTERS.values}
                    label="Revenue by quarter and region"
                    valueLabel="Revenue"
                    cellHeight={48}
                    legend={{ start: 'Quiet', end: 'Busy' }}
                  />
                }
              />
            </Example>
            <Example
              id="example-every-fourth"
              title="HeatMap — Every fourth hour"
              subtitle="24 columns in a narrow card"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-heatmap--every-fourth-hour"
                code={everyFourthCode}
                description={
                  <>
                    At about 12px a column, every label cut to its cell reads “1, 1, 1, 2…”.{' '}
                    <Code>columnLabelEvery</Code> of 4 draws 12AM, 4, 8, 12PM, 4, 8, each centered
                    on its column. The tooltip and the hidden table still name every hour.
                  </>
                }
                preview={
                  <div className="w-full max-w-96">
                    <Week
                      label="Engagement by day of the week and hour of the day"
                      valueLabel="Engagements"
                      cellHeight={34}
                      columnLabelEvery={4}
                      legend={{ start: 'Fewer', end: 'More' }}
                    />
                  </div>
                }
              />
            </Example>
            <Example id="example-scale" title="HeatMap — Scale" subtitle="Another sequential ramp">
              <ExampleCard
                surface="primary"
                storybook="data-viz-heatmap--scales"
                code={scaleCode}
                description={
                  <>
                    <Code>scale</Code> picks one of three sequential ramps, a, b or c. Each is one
                    hue getting stronger, because a cell shows more or less of the same thing, not a
                    different kind of thing.
                  </>
                }
                preview={<Week scale="c" cellHeight={24} />}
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
                'Cell',
                'One per row and column, 4px corners and 2px apart. Its shade is its value’s step on the ramp. A cell with no data is empty.',
              ],
              ['Row labels', 'Right-aligned beside the grid, in mono.'],
              [
                'Column labels',
                <>
                  Under the grid, in mono: every column, or every nth with{' '}
                  <Code>columnLabelEvery</Code>.
                </>,
              ],
              ['Baseline', 'A 1px rule in Surface/Border Emphasized, 1px under the last row.'],
              [
                'Legend',
                <>
                  A gradient from the ramp’s first step to its last, its ends named by{' '}
                  <Code>legend</Code>.
                </>,
              ],
              ['Tooltip', 'One for the whole grid, on hover or focus: the row and column, and the value.'],
            ]}
          />
        </DocSection>,
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for how much across two dimensions at once, such as day by hour.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Pass <Code>null</Code> for a cell with no measurement. It is drawn as a gap, where
                  a zero would claim that something was measured.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Set the same <Code>min</Code> and <Code>max</Code> on two heat maps that will be
                  compared. Each one otherwise scales its color to its own data.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>columnLabelEvery</Code> when the columns are narrow. The tooltip and the
                  hidden table keep every name.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t use it for kinds of thing. Color here is one hue getting stronger, which says more or less and never which.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it when exact values are the point. Color gives the pattern, and the number is only in the tooltip and the hidden table.',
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
            The grid is one stop in the tab order, and the arrow keys move between cells. The
            focused cell wears the focus ring and shows the same tooltip a pointer does; an empty
            cell takes focus too, and shows no tooltip.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Focuses a cell: the first one, or the one you were last on. Tab again leaves the grid.',
              ],
              ['Arrow keys', 'Move to the next cell in that direction, stopping at the edge.'],
              ['Home and End', 'Move to the first or last cell in the row.'],
              [
                'Ctrl + Home and Ctrl + End',
                'Move to the first cell of the first row, or the last cell of the last row. ⌘ on a Mac.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The grid is a picture to assistive technology, so the numbers travel beside it as a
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
                  A visually hidden table, captioned with the label: a row per row, a column per
                  column, every column named even when its label is not drawn. An empty cell reads
                  “No data”.
                </>,
              ],
              [
                'Labels',
                'The drawn row and column labels are hidden from assistive technology, since the table already names them.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color" id="color" title="Color">
          <Text>
            Cells take one of the Data Viz mono ramps, never the categorical colors. The ramp
            inverts in dark mode, so a higher value is the more prominent cell in both themes, and
            the gradient legend inverts with it. Shade alone can’t give an exact value; the tooltip
            and the hidden table carry it.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / HeatMap`, written from the Radial page's template and HeatMap's record. */
export function HeatMapPage() {
  return (
    <ComponentPage
      title="HeatMap"
      source="src/components/HeatMap"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <HeatMapPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
