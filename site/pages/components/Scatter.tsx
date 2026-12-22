import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Scatter } from '../../../src/components/Scatter'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ScatterPlayground } from './ScatterPlayground'
import {
  CAMPAIGNS_CODE,
  QUADRANT_LABELS_CODE,
  QUADRANT_OPTIONS,
  SCATTER_DEFAULTS,
  SERIES_SETS,
  scatterCode,
} from './scatterCode'

const heroCode = scatterCode(SCATTER_DEFAULTS)

const quadrantCode = `${QUADRANT_LABELS_CODE}

${scatterCode({
  ...SCATTER_DEFAULTS,
  label: 'Signups against spend, by campaign, split down the middle of each axis',
  quadrant: 'center',
})}`

const thresholdsCode = `${QUADRANT_LABELS_CODE}

${scatterCode({
  ...SCATTER_DEFAULTS,
  label: 'Signups against spend, by campaign, split at 1,000 spend and 300 signups',
  quadrant: 'thresholds',
})}`

const labeledCode = scatterCode({
  ...SCATTER_DEFAULTS,
  series: 'emailAndSearch',
  label: 'Signups against spend, email by region against search',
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
          storybook="data-viz-scatter--playground"
          code={heroCode}
          description="Three campaigns, each a cloud of points: spend across, signups up. Each converts at its own slope."
          preview={
            <Scatter
              series={SERIES_SETS.campaigns}
              label="Signups against spend, by campaign"
              xLabel="Spend"
              yLabel="Signups"
            />
          }
        />,
        <ComponentUsage key="usage" name="Scatter" registry="scatter">
          Scatter plots two measures against each other, one mark per observation. Use it to show
          whether they move together, and which series sits where. A third measure does not fit: the
          mark has no size. When every point shares the same x, such as the same dates, use
          LineSeries with its points on.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            There is no shared x, so each series carries its own <Code>points</Code>, each an{' '}
            <Code>x</Code> and a <Code>y</Code>. A point can have a <Code>label</Code>, which heads
            its tooltip and names its row in the hidden table.
          </Text>
          <CodeBlock code={CAMPAIGNS_CODE} language="tsx" languageLabel={false} />
          <Text>
            <Code>xLabel</Code> and <Code>yLabel</Code> say what the two axes measure. Color and
            marker come from each series’ position in the array.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-quadrant"
              title="Scatter — Quadrant"
              subtitle="Four boxes, split down the middle"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-scatter--quadrant"
                code={quadrantCode}
                description={
                  <>
                    <Code>quadrant</Code> swaps the grid and the tick labels for a crosshair, with a
                    label at each end. The hidden table adds a column saying which box each point is
                    in.
                  </>
                }
                preview={
                  <Scatter
                    series={SERIES_SETS.campaigns}
                    label="Signups against spend, by campaign, split down the middle of each axis"
                    xLabel="Spend"
                    yLabel="Signups"
                    quadrant={QUADRANT_OPTIONS.center}
                  />
                }
              />
            </Example>
            <Example
              id="example-quadrant-thresholds"
              title="Scatter — Quadrant thresholds"
              subtitle="A crosshair at values you choose"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-scatter--quadrant-thresholds"
                code={thresholdsCode}
                description={
                  <>
                    Set <Code>x</Code> and <Code>y</Code> to put the lines at real thresholds. A
                    point on a line counts as having reached it: up and to the right.
                  </>
                }
                preview={
                  <Scatter
                    series={SERIES_SETS.campaigns}
                    label="Signups against spend, by campaign, split at 1,000 spend and 300 signups"
                    xLabel="Spend"
                    yLabel="Signups"
                    quadrant={QUADRANT_OPTIONS.thresholds}
                  />
                }
              />
            </Example>
            <Example
              id="example-labeled-points"
              title="Scatter — Labeled points"
              subtitle="Points with their own names"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-scatter--labeled-points"
                code={labeledCode}
                description="The email series names each point by region. Its tooltip heads with that name and adds a row for the series."
                preview={
                  <Scatter
                    series={SERIES_SETS.emailAndSearch}
                    label="Signups against spend, email by region against search"
                    xLabel="Spend"
                    yLabel="Signups"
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
                'A marker and a name per series. The marker sits on no line, because the points do not.',
              ],
              [
                'Point',
                'An 8px marker per observation, its shape and color from the series’ position. A hovered point grows to 12px.',
              ],
              [
                'Gridlines',
                <>
                  Solid horizontal rules at each y tick, five by default (<Code>yLines</Code>).
                </>,
              ],
              [
                'Axes',
                'Mono labels in Content/Subtle. The x axis has five ticks, three below 600px of width.',
              ],
              [
                'Crosshair',
                <>
                  In the quadrant form, two 1px lines in Surface/Border Emphasized, with a label on
                  a surface plate at each end. Its position does not move when a series is switched
                  off.
                </>,
              ],
              [
                'Tooltip',
                <>
                  The point’s label or its series, then its two measures, named by{' '}
                  <Code>xLabel</Code> and <Code>yLabel</Code>.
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
              text: 'Use it to ask whether two measures move together, one mark per observation.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Say what the axes measure in the title around it. <Code>xLabel</Code> and{' '}
                  <Code>yLabel</Code> reach the tooltip and the hidden table, and only the quadrant
                  form draws them on the plot.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Give a point a <Code>label</Code> when it has a name. It becomes the tooltip’s
                  heading.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>quadrant</Code> when the question is which side of a threshold something
                  falls on. Set its <Code>x</Code> and <Code>y</Code> when the threshold isn’t the
                  middle.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t use it when every point shares the same dates. That is a Line Series with its points on.',
            },
            {
              kind: 'dont',
              text: 'Don’t try to show a third measure. Every mark is the same size, and size is not something this chart encodes.',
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
            The plot is one stop in the tab order, and the arrow keys walk every point of every
            series shown, one series after the next.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                <>
                  Focuses each legend key when <Code>interactiveLegend</Code> is on, then the plot,
                  which shows the first point’s tooltip. The legend sits above the plot, so it comes
                  first.
                </>,
              ],
              [
                'Arrow keys',
                'Move the tooltip to the next or previous point. Right and Down go forward, Left and Up back, and it wraps.',
              ],
              ['Home and End', 'Move the tooltip to the first or last point.'],
              ['Enter or Space', 'On a legend key, switches its series off or back on.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            A label alone gives a screen reader user one sentence where everyone else sees every
            point, so the chart ships both.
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
                  per point, headed by its series and label, with a column for each measure.
                </>,
              ],
              [
                'Quadrant',
                'In the quadrant form, a column naming each point’s box in the end labels’ words: “High impact · Low effort”.',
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
            Points take the Data Viz categorical colors in a fixed order, and their markers cycle
            through solid and hollow shapes, so two series stay apart without color. A hollow point
            is filled with the surface, so it hides what is under it. The quadrant labels are text
            on a plate of the surface, measured here.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Quadrant label',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'Label on its plate.',
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Scatter`, written in code from the Radial page's template. */
export function ScatterPage() {
  return (
    <ComponentPage
      title="Scatter"
      source="src/components/Scatter"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ScatterPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
