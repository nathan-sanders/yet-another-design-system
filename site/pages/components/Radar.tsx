import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Radar } from '../../../src/components/Radar'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { RadarPlayground } from './RadarPlayground'
import { DATASETS, FIVE_AXES_CODE, RADAR_DEFAULTS, SERIES_SETS, radarCode } from './radarCode'

const heroCode = radarCode(RADAR_DEFAULTS)
const sixCode = radarCode({
  ...RADAR_DEFAULTS,
  data: 'sixAxes',
  label: 'Three models compared across six dimensions',
})
const scaleCode = radarCode({ ...RADAR_DEFAULTS, showScale: true })
const legendCode = radarCode({ ...RADAR_DEFAULTS, interactiveLegend: true })

/** The stories' three models across five dimensions, at their 400px. */
function Models(props: Partial<Parameters<typeof Radar>[0]>) {
  return (
    <Radar
      className="w-full max-w-100"
      data={DATASETS.fiveAxes}
      axisKey="dimension"
      series={SERIES_SETS.threeModels}
      label="Three models compared across five dimensions"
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
          storybook="data-viz-radar--playground"
          code={heroCode}
          description="Three models compared across five dimensions, each a translucent shape on a pentagon grid."
          preview={<Models />}
        />,
        <ComponentUsage key="usage" name="Radar" registry="radar">
          Radar compares a few series across the same handful of dimensions, where the shape of each
          is the point: one model fast but costly, another steady all round. Keep it to about four
          series and five or six dimensions; past that the shapes knot and the polygon reads as a
          circle. To compare exact values, use VerticalBar or HorizontalBar.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One row per dimension and one property per series, the shape every cartesian chart
            takes. <Code>axisKey</Code> names the property holding the dimension, and{' '}
            <Code>series</Code> lists the shapes to draw, in the order they take their colors.
          </Text>
          <CodeBlock code={FIVE_AXES_CODE} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-six" title="Radar — Six points" subtitle="One more dimension">
              <ExampleCard
                surface="primary"
                storybook="data-viz-radar--points"
                code={sixCode}
                description="The grid takes as many points as there are rows. Five or six is the honest range."
                preview={
                  <Models
                    data={DATASETS.sixAxes}
                    label="Three models compared across six dimensions"
                  />
                }
              />
            </Example>
            <Example id="example-scale" title="Radar — Scale" subtitle="Numbers on the grid">
              <ExampleCard
                surface="primary"
                storybook="data-viz-radar--with-scale"
                code={scaleCode}
                description={
                  <>
                    <Code>showScale</Code> writes the ring values between two spokes, on top of the
                    shapes. Turn it on when a reader has to read values off the chart rather than
                    compare outlines.
                  </>
                }
                preview={<Models showScale />}
              />
            </Example>
            <Example
              id="example-legend"
              title="Radar — Interactive legend"
              subtitle="Switch series off to compare two"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-radar--overlap"
                code={legendCode}
                description={
                  <>
                    With <Code>interactiveLegend</Code>, each key switches its shape off and back
                    on. The shapes stay translucent so every overlap shows; the others keep their
                    colors.
                  </>
                }
                preview={<Models interactiveLegend />}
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
                'Shape',
                'One per series: a translucent fill with a 2px outline in its categorical color. Overlaps read darker.',
              ],
              [
                'Grid',
                'Five rings and the spokes in Surface/Border. The outer ring is Surface/Border Emphasized.',
              ],
              ['Dimension labels', 'Outside the grid, at each spoke, in mono Content/Subtle.'],
              [
                'Scale',
                <>
                  With <Code>showScale</Code>, the ring values between two spokes, horizontal, with
                  a surface-colored halo so they read over the shapes.
                </>,
              ],
              [
                'Legend',
                <>
                  Names each series by its color. Set <Code>legend</Code> to vertical for a long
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
              text: 'Use it to compare the shape of a few series across the same five or six dimensions.',
            },
            {
              kind: 'do',
              text: 'Put every dimension on the same scale. They share one, so a dimension counted in thousands flattens one scored out of ten.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Leave <Code>showScale</Code> off unless the numbers matter. The shape is the
                  message, and the scale runs through the middle of it.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t go past about four series. The shapes overlap in every direction, and it turns into a knot.',
            },
            {
              kind: 'dont',
              text: 'Don’t go past about eight dimensions. The outline approaches a circle, and the dimensions stop being distinguishable.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it when exact values are the point. Use a Horizontal Bar, where every value starts from one baseline.',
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
            The chart is one stop in the tab order, and the arrow keys walk it from inside.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                <>
                  Focuses the chart, then each legend key when <Code>interactiveLegend</Code> is on.
                </>,
              ],
              [
                'Left and right arrows',
                'Move the tooltip from dimension to dimension, with every series’ value.',
              ],
              ['Enter or Space', 'On a legend key, switches its series off or back on.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The shapes are a picture to assistive technology, so the numbers travel beside them as a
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
                'A visually hidden table, captioned with the label: a row per dimension and a column per series.',
              ],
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
            Shapes take the Data Viz categorical colors in a fixed order, translucent so no shape
            hides another. Color is never the only label: the legend names every series, and the
            tooltip and the hidden table carry the values. The labels and scale are Content/Subtle,
            never a series color.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Radar`, written from the Radial page's template and Radar's record. */
export function RadarPage() {
  return (
    <ComponentPage
      title="Radar"
      source="src/components/Radar"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <RadarPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
