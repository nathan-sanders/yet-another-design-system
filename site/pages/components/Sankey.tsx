import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Sankey } from '../../../src/components/Sankey'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { SankeyPlayground } from './SankeyPlayground'
import { FUNNEL, FUNNEL_CODE, SANKEY_DEFAULTS, SPLIT, sankeyCode } from './sankeyCode'
import { PlateContrast } from './TreeMap'

const heroCode = sankeyCode(SANKEY_DEFAULTS)
const noLegendCode = sankeyCode({ ...SANKEY_DEFAULTS, legend: 'false' })
const narrowCode = sankeyCode({ ...SANKEY_DEFAULTS, legend: 'vertical' })
const splitCode = sankeyCode({
  ...SANKEY_DEFAULTS,
  data: 'split',
  label: 'Signups by acquisition path, split too far',
  height: '440',
})

/** The stories' funnel. */
function Funnel(props: Partial<Parameters<typeof Sankey>[0]>) {
  return (
    <Sankey
      className="w-full"
      nodes={FUNNEL.nodes}
      flows={FUNNEL.flows}
      label="Signups by acquisition path"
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
          storybook="data-viz-sankey--playground"
          code={heroCode}
          description="Signups by acquisition path. Each ribbon takes the color of the node it left, so Trial’s mix of Search and Social stays visible."
          preview={<Funnel />}
        />,
        <ComponentUsage key="usage" name="Sankey" registry="sankey">
          Sankey shows where a quantity went, from one stage to the next: signups by acquisition
          path, a budget by department and team. Each ribbon’s thickness is its share. Keep it to a
          few stages and at most twelve nodes; past that the ribbons knot and the colors run out.
          For the parts of a single whole, use Donut; for one stage’s parts, a bar chart.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            Two arrays. <Code>nodes</Code> lists every node in a fixed order, which picks its color
            and its place in the legend. <Code>flows</Code> joins them by <Code>key</Code>, never by
            position, so inserting a node can’t quietly reroute a flow.
          </Text>
          <CodeBlock code={FUNNEL_CODE} language="tsx" languageLabel={false} />
          <Text>
            A flow naming a node that doesn’t exist, or running from a node to itself, is dropped
            with a console warning rather than drawn. Where a node sits vertically is the layout’s
            choice, made to reduce crossings; it says nothing.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-no-legend"
              title="Sankey — No legend"
              subtitle="When the labels name every node"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-sankey--no-legend"
                code={noLegendCode}
                description={
                  <>
                    The node labels already name what the colors mean, so this is the one chart
                    where <Code>legend={'{false}'}</Code> is the expected call. Keep it when the
                    diagram may be narrow enough to drop labels.
                  </>
                }
                preview={<Funnel legend={false} />}
              />
            </Example>
            <Example id="example-narrow" title="Sankey — Narrow" subtitle="Where labels drop">
              <ExampleCard
                surface="primary"
                storybook="data-viz-sankey--narrow"
                code={narrowCode}
                description="A label with room on neither side is dropped, not clipped. Every name is still in the legend and the hidden table, which is why the legend stays on by default."
                preview={
                  <div className="w-full max-w-96">
                    <Funnel legend="vertical" />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-split"
              title="Sankey — Too many nodes"
              subtitle="Where it stops working"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-sankey--too-many-nodes"
                code={splitCode}
                description="Thirteen nodes: the twelve categorical colors run out and the thirteenth is the placeholder gray, and the ribbons start to knot. Group the small paths into an “Other” node instead."
                preview={
                  <Sankey
                    className="w-full"
                    nodes={SPLIT.nodes}
                    flows={SPLIT.flows}
                    label="Signups by acquisition path, split too far"
                    height={440}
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
                'Node',
                'A thin bar per node, in its categorical color, as tall as what passes through it.',
              ],
              [
                'Ribbon',
                'One per flow, as thick as its value, in the color of the node it left, at 0.4 opacity so crossings read darker.',
              ],
              [
                'Label',
                'The node’s name in mono Content/Inverse on a plate in Data Viz/Utility/Accessibility Overlay, beside the node, over a ribbon. A label that fits neither side is dropped.',
              ],
              [
                'Legend',
                <>
                  Names each node by its color. Set <Code>legend</Code> to vertical for a long list,
                  or false to hide it.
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
              text: 'Use it for where a quantity went, from one stage to the next, such as a signup funnel.',
            },
            {
              kind: 'do',
              text: 'List the nodes in the order the colors and the legend should follow. The chart sets their vertical order itself, to keep crossings few.',
            },
            {
              kind: 'do',
              text: 'Keep the legend on where the chart can get narrow. A node’s name is dropped when it has no room, and the legend still has it.',
            },
            {
              kind: 'dont',
              text: 'Don’t go past twelve nodes. Color runs out and the rest turn gray; group the small paths into Other first.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Don’t send a flow to its own node, or to one that isn’t in <Code>nodes</Code>.
                  Neither is drawn.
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
            The diagram is one stop in the tab order, and the arrow keys walk every flow, then every
            node.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Focuses the diagram and shows the first flow’s tooltip.'],
              [
                'Arrow keys',
                'Move the tooltip to the next or previous flow or node. Right and Down go forward, Left and Up back, and it wraps.',
              ],
              ['Home and End', 'Move the tooltip to the first or last flow or node.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The diagram is a picture to assistive technology, so the numbers travel beside it as a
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
                'A visually hidden table, captioned with the label: a row per flow, with where it came from, where it went and its value.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color" id="color" title="Color">
          <Text>
            Nodes take the Data Viz categorical colors in the order of <Code>nodes</Code>, and a
            ribbon takes its source’s. Color is never the only label: the node labels and the legend
            name every node, and the tooltip and the hidden table carry the values. Past twelve
            nodes the thirteenth is the placeholder gray, on purpose.
          </Text>
          <Text>
            Labels sit over ribbons, so they take a plate. Measured live from the tokens, in both
            themes: Content/Inverse on the plate, laid over one ribbon of each of the twelve
            categorical colors at 0.4 on Surface/Background Primary. Each cell is the lowest of the
            twelve, with the color that gave it. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3). Where
            ribbons cross, the ground under a plate mixes more than one.
          </Text>
          <PlateContrast
            rows={[
              {
                part: 'Node label',
                ground: 'ribbon',
                against: 'The name on the plate over one ribbon.',
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Sankey`, written from the Radial page's template and Sankey's record. */
export function SankeyPage() {
  return (
    <ComponentPage
      title="Sankey"
      source="src/components/Sankey"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <SankeyPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
