import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Radial } from '../../../src/components/Radial'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { AverageFigure, RadialPlayground } from './RadialPlayground'
import { RADIAL_DEFAULTS, ROLLOUT, ROLLOUT_CODE, radialCode } from './radialCode'

const heroCode = radialCode(RADIAL_DEFAULTS)
const centerCode = radialCode({ ...RADIAL_DEFAULTS, center: true })

/** The frame's chart: five teams' rollout against a target of 100. */
function Rollout({ center = false }: { center?: boolean }) {
  return (
    <Radial
      className="w-full"
      data={ROLLOUT}
      nameKey="team"
      valueKey="complete"
      max={100}
      label="Rollout completion by team"
      center={center ? <AverageFigure /> : undefined}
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
          storybook="data-viz-radial--playground"
          code={heroCode}
          description="Five teams’ rollout against a shared target of 100, one ring each, over a full-sweep track."
          preview={<Rollout />}
        />,
        <ComponentUsage key="usage" name="Radial" registry="radial">
          Radial measures one value per category against a shared scale, one ring per category. Use
          it for progress toward the same target across a few teams, channels or goals. For parts of
          a whole, use Donut.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One row per ring. <Code>nameKey</Code> names the ring, <Code>valueKey</Code> holds its
            value, and <Code>max</Code> sets the full sweep. Leave <Code>max</Code> out and the
            largest value fills the outer ring, which only makes sense when there is no external
            target.
          </Text>
          <CodeBlock code={ROLLOUT_CODE} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-center"
              title="Radial — Center figure"
              subtitle="A headline number in the hole"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-radial--with-center"
                code={centerCode}
                description={
                  <>
                    Pass <Code>center</Code> a total or a headline figure. It renders beside the
                    chart rather than inside the SVG, so a screen reader can reach it.
                  </>
                }
                preview={<Rollout center />}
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
                'Ring',
                'One per row of data, clockwise from twelve o’clock. The rings share the space between the hole and the edge, with a 4px gap between each.',
              ],
              [
                'Track',
                'A full-sweep track in Data Viz/Categorical/Placeholder behind every ring. Without it, an inner ring reads as smaller than an outer ring holding the same value.',
              ],
              [
                'Hole',
                <>
                  The inner quarter of the radius. Holds a headline figure through{' '}
                  <Code>center</Code>.
                </>,
              ],
              [
                'Legend',
                <>
                  Names each ring by its color. Set <Code>legend</Code> to vertical for a long list,
                  or false to hide it.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // The Figma page's own four. Radial's record has no Best practices of
        // its own yet; its stories carry the data-viz family's (FINDINGS 25).
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Keep the full-sweep track behind every ring, so values stay comparable from the inner ring to the outer one.',
            },
            {
              kind: 'do',
              text: 'Write label as a sentence. It becomes the chart’s accessible name.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it for parts of a whole. The rings don’t add up to anything, so use Donut.',
            },
            {
              kind: 'dont',
              text: 'Don’t leave max out when there is a real target. The outer ring then fills by definition and reads as done.',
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
                  Reaches each legend key first when <Code>interactiveLegend</Code> is on, since the
                  legend sits above the plot, then the chart.
                </>,
              ],
              ['Left and right arrows', 'Move the tooltip from ring to ring.'],
              ['Enter or Space', 'On a legend key, switches its ring off or back on.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            A label alone leaves a screen reader user with one sentence where everyone else sees
            five values, so the chart ships both.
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
                'A visually hidden table beside the chart, with every ring’s name and value.',
              ],
              ['Center', 'Rendered outside the image, so the headline figure is read out too.'],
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
            Rings take the Data Viz categorical colors in a fixed order. Color is never the only
            label: the legend names every ring, and the tooltip and the hidden table carry the
            values.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Radial` and its Properties and Accessibility frames (`40006700:17763`). */
export function RadialPage() {
  return (
    <ComponentPage
      title="Radial"
      source="src/components/Radial"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <RadialPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
