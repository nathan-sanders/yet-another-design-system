import { placeholder, sentiment } from '../../../src/components/Chart'
import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { StackedBar } from '../../../src/components/StackedBar'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { StackedBarPlayground } from './StackedBarPlayground'
import {
  BUDGET,
  BUDGET_CODE,
  EMPTY_BUDGET,
  HEALTH,
  HEALTH_CODE,
  STACKED_BAR_DEFAULTS,
  stackedBarCode,
} from './stackedBarCode'

const heroCode = stackedBarCode(STACKED_BAR_DEFAULTS)

const sizesCode = `<StackedBar segments={budget} label="Default size" />
<StackedBar segments={budget} label="Small size" size="small" />`

const statusCode = `${HEALTH_CODE}

<StackedBar
  label="Portfolio health"
  segments={health}
  formatValue={(value) => \`\${value} projects\`}
/>`

const emptyCode = `const budget = [
  { label: "Paid", value: 0 },
  { label: "Allocated", value: 0 },
]

<StackedBar label="Campaign budget" segments={budget} />`

/** `InARow`'s three projects: a decorative bar between a name and its count. */
const PROJECTS = [
  { name: 'Store expansion', parts: [1, 2, 1] },
  { name: 'Menu', parts: [0, 2, 1] },
  { name: 'Digital', parts: [1, 1, 0] },
]

const rowCode = `{projects.map(({ name, parts }) => (
  <div key={name} className="flex items-center gap-3">
    <Text render={<span />} className="w-36 shrink-0">{name}</Text>
    <StackedBar
      decorative
      size="small"
      segments={[
        { label: "Off track", value: parts[0], color: sentiment.negative },
        { label: "On track", value: parts[1], color: sentiment.positive },
        { label: "Not started", value: parts[2], color: placeholder },
      ]}
    />
    <Text render={<span />} color="subtle" className="shrink-0">
      {parts.reduce((a, b) => a + b, 0)} projects
    </Text>
  </div>
))}`

function InARow() {
  return (
    <div className="flex w-120 max-w-full flex-col gap-3">
      {PROJECTS.map(({ name, parts }) => (
        <div key={name} className="flex items-center gap-3">
          <Text render={<span />} className="w-36 shrink-0">
            {name}
          </Text>
          <StackedBar
            decorative
            size="small"
            segments={[
              { label: 'Off track', value: parts[0], color: sentiment.negative },
              { label: 'On track', value: parts[1], color: sentiment.positive },
              { label: 'Not started', value: parts[2], color: placeholder },
            ]}
          />
          <Text render={<span />} color="subtle" className="shrink-0">
            {parts.reduce((a, b) => a + b, 0)} projects
          </Text>
        </div>
      ))}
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
          storybook="data-viz-stacked-bar--playground"
          code={heroCode}
          description="A campaign budget in three parts. Its accessible name reads “Campaign budget: Paid 32%, Allocated 48%, Unallocated 20%”."
          preview={
            <div className="w-80">
              <StackedBar label="Campaign budget" segments={BUDGET} />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="StackedBar" registry="stacked-bar">
          StackedBar is one bar split into the parts of a whole, with no axes, read at a glance in a
          table cell, a card or a row of text, beside the numbers. To compare several rows against
          an axis, use HorizontalBar. For one task or quota moving toward done, use ProgressBar; a
          bar with two or more named parts is this one.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One segment per part, in the order they are drawn. Each has a <Code>label</Code>, which
            goes into the accessible name rather than onto the bar, and a <Code>value</Code> in any
            unit: only the proportions are drawn.
          </Text>
          <CodeBlock code={BUDGET_CODE} language="tsx" languageLabel={false} />
          <Text>
            A segment can bring its own <Code>color</Code> when the parts are themselves a scale,
            such as health or status. Plain categories keep the categorical order, so two bars on a
            page agree. Zero, negative and non-finite values are skipped without repainting the
            parts after them.
          </Text>
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-sizes" title="StackedBar — Sizes" subtitle="16px and 8px">
              <ExampleCard
                surface="primary"
                storybook="data-viz-stacked-bar--sizes"
                code={sizesCode}
                description={
                  <>
                    <Code>default</Code> is the file’s 16px bar. <Code>small</Code> is 8px, the
                    height of a ProgressBar, for a table cell or a row of text.
                  </>
                }
                preview={
                  <div className="flex w-80 flex-col gap-4">
                    <StackedBar segments={BUDGET} label="Default size" />
                    <StackedBar segments={BUDGET} label="Small size" size="small" />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-status-colors"
              title="StackedBar — Status colors"
              subtitle="Parts that are a scale bring their own color"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-stacked-bar--status-colors"
                code={statusCode}
                description={
                  <>
                    Each part takes a sentiment or the placeholder color. Off track is zero, so it
                    is skipped, and <Code>formatValue</Code> names the parts in projects rather than
                    percents.
                  </>
                }
                preview={
                  <div className="w-80">
                    <StackedBar
                      label="Portfolio health"
                      segments={HEALTH}
                      formatValue={(value) => `${value} projects`}
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-in-a-row"
              title="StackedBar — In a row"
              subtitle="Decorative, beside its figures"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-stacked-bar--in-a-row"
                code={rowCode}
                description={
                  <>
                    When the figures are already in text beside the bar, mark it{' '}
                    <Code>decorative</Code>. It is hidden from assistive technology, so the row is
                    read once.
                  </>
                }
                preview={<InARow />}
              />
            </Example>
            <Example
              id="example-nothing-to-show"
              title="StackedBar — Nothing to show"
              subtitle="No data yet, and the row keeps its shape"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-stacked-bar--nothing-to-show"
                code={emptyCode}
                description="With nothing to draw, one placeholder segment fills the bar and its name ends “no data”."
                preview={
                  <div className="w-80">
                    <StackedBar label="Campaign budget" segments={EMPTY_BUDGET} />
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
                'Bar',
                <>
                  The full width of its container, 16px tall, or 8px at <Code>size="small"</Code>.
                </>,
              ],
              [
                'Segment',
                'One per part with a value above zero, its length its share of the total. Rounded 4px at every corner.',
              ],
              ['Gap', '1px of the surface between segments, so each part reads on its own.'],
              [
                'Placeholder',
                'One segment in the placeholder gray, filling the bar when no part has a value.',
              ],
            ]}
          />
        </DocSection>,
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for one breakdown read at a glance, in a table cell, a card or a row of text.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Pass <Code>decorative</Code> when the figures are in text beside it, and a{' '}
                  <Code>label</Code> when they are not. The label is read out with every part and
                  its share.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Keep an empty part in <Code>segments</Code>. It isn’t drawn, but it holds its
                  color, so the parts after it don’t change theirs.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Save <Code>color</Code> for parts that are a scale, such as health or status.
                  Plain categories keep the default, so two bars on a page agree.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t use it for one task moving toward done. That is a Progress Bar.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it when the exact comparison between rows is the point. It has no axis; use a Horizontal Bar.',
            },
            {
              kind: 'dont',
              text: 'Don’t rely on it to give a value. It has no hover and no tooltip, so the figures have to be beside it.',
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
            None. StackedBar takes no focus and has no hover or tooltip: it sits beside its numbers,
            and a value someone needs to read off the bar belongs in a chart.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The type takes a <Code>label</Code> or <Code>decorative</Code>, never neither, so there
            is no unnamed image.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Labeled bar',
                <>
                  <Code>role="img"</Code>, named with the label and every drawn part: “Campaign
                  budget: Paid 32%, Allocated 48%, Unallocated 20%”.
                </>,
              ],
              [
                'Values',
                <>
                  Each part’s share of the total as a percent, or whatever <Code>formatValue</Code>{' '}
                  writes.
                </>,
              ],
              ['Empty bar', '“Campaign budget: no data”.'],
              [
                'Decorative bar',
                <>
                  <Code>aria-hidden</Code>: nothing is announced. Use it only when the figures are
                  in text beside it.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color" id="color" title="Color">
          <Text>
            Segments take the Data Viz categorical colors in order, assigned over the full list
            before empty parts are dropped, so a part reaching zero never repaints the others. Color
            is never the only label: a labeled bar names every part, and a decorative one sits
            beside text that does.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / Stacked Bar`, written in code from the Radial page's template. */
export function StackedBarPage() {
  return (
    <ComponentPage
      title="StackedBar"
      source="src/components/StackedBar"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <StackedBarPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
