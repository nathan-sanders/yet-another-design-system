import { Code } from '../../../src/components/Code'
import { Divider } from '../../../src/components/Divider'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { DividerPlayground } from './DividerPlayground'

const heroCode = `<Divider />
<Divider lineStyle="dashed" />
<Divider emphasis="emphasized" />
<Divider lineStyle="dashed" emphasis="emphasized" />`

const summaryCode = `<div className="flex items-baseline justify-between">
  <Text render={<span />} weight="semibold">Order summary</Text>
  <Text render={<span />} size="sm" color="subtle">3 items</Text>
</div>
<Divider />
<div className="flex justify-between">
  <Text render={<span />}>Subtotal</Text>
  <Text render={<span />}>$127.00</Text>
</div>
<Divider emphasis="emphasized" />
<div className="flex justify-between">
  <Text render={<span />} weight="semibold">Total</Text>
  <Text render={<span />} weight="semibold">$145.15</Text>
</div>`

const verticalCode = `<div className="flex items-center gap-6">
  <div className="flex flex-col gap-1">
    <Text render={<span />} size="sm" color="subtle">Revenue</Text>
    <Text render={<span />} size="xl" weight="semibold">$24,500</Text>
  </div>
  <Divider orientation="vertical" />
  <div className="flex flex-col gap-1">
    <Text render={<span />} size="sm" color="subtle">Users</Text>
    <Text render={<span />} size="xl" weight="semibold">1,240</Text>
  </div>
  <Divider orientation="vertical" />
  <div className="flex flex-col gap-1">
    <Text render={<span />} size="sm" color="subtle">Conversion</Text>
    <Text render={<span />} size="xl" weight="semibold">3.2%</Text>
  </div>
</div>`

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <Text render={<span />} size="sm" color="subtle">
        {label}
      </Text>
      <Text render={<span />} size="xl" weight="semibold">
        {value}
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
          storybook="components-divider--variants"
          code={heroCode}
          description="Solid and dashed, at the default weight and emphasized. Every line is 1px."
          preview={
            <div className="flex w-full max-w-md flex-col gap-6">
              <Divider />
              <Divider lineStyle="dashed" />
              <Divider emphasis="emphasized" />
              <Divider lineStyle="dashed" emphasis="emphasized" />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Divider" registry="divider">
          Divider draws a line between two groups of content once whitespace alone has stopped
          separating them. It is a real separator in the markup, not a drawn line, so keep it out of
          places that cannot hold one, such as a tab strip.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-emphasis"
              title="Divider — Emphasis"
              subtitle="Default for most seams, emphasized for the one that matters"
            >
              <ExampleCard
                storybook="components-divider--in-context"
                code={summaryCode}
                description="The line items are split by the default weight; the total, a real structural break, by the emphasized one."
                preview={
                  <div className="flex w-full max-w-md flex-col gap-4 rounded-container-outer border border-surface-border bg-surface-background-primary p-4">
                    <div className="flex items-baseline justify-between">
                      <Text render={<span />} weight="semibold">
                        Order summary
                      </Text>
                      <Text render={<span />} size="sm" color="subtle">
                        3 items
                      </Text>
                    </div>
                    <Divider />
                    <div className="flex justify-between">
                      <Text render={<span />}>Subtotal</Text>
                      <Text render={<span />}>$127.00</Text>
                    </div>
                    <Divider emphasis="emphasized" />
                    <div className="flex justify-between">
                      <Text render={<span />} weight="semibold">
                        Total
                      </Text>
                      <Text render={<span />} weight="semibold">
                        $145.15
                      </Text>
                    </div>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-vertical"
              title="Divider — Vertical"
              subtitle="Between items in a row"
            >
              <ExampleCard
                storybook="components-divider--in-context"
                code={verticalCode}
                description={
                  <>
                    A vertical divider stretches to the height of the flex row it sits in. Outside a
                    flex row it holds a 20px minimum, so it never disappears.
                  </>
                }
                preview={
                  <div className="flex items-center gap-6">
                    <Stat label="Revenue" value="$24,500" />
                    <Divider orientation="vertical" />
                    <Stat label="Users" value="1,240" />
                    <Divider orientation="vertical" />
                    <Stat label="Conversion" value="3.2%" />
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
                'Line',
                <>
                  One 1px line in Surface/Border, or Surface/Border Emphasized when{' '}
                  <Code>emphasis</Code> is emphasized. Dashed draws 4px on and 4px off.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Divider/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Reach for one when whitespace has stopped doing the work and two groups still read as one.',
            },
            {
              kind: 'do',
              text: 'Keep a vertical divider inside a flex row so it stretches to the height of the row beside it.',
            },
            {
              kind: 'do',
              text: 'Save Emphasized for a seam that is a real structural break, and leave everything else on the default.',
            },
            {
              kind: 'dont',
              text: 'Do not put a divider between every item in a list. Spacing separates; a line is for the boundary that matters.',
            },
            {
              kind: 'dont',
              text: 'Do not put one inside a tab strip or anywhere the parent role forbids a separator. It is a real separator in the markup, not a drawn line.',
            },
            {
              kind: 'dont',
              text: 'Do not add a divider to make a layout look finished. If nothing is being separated, take it out.',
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
          <Text>None. A divider takes no focus, so Tab passes over it.</Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>Base UI’s Separator supplies the semantics; nothing is added by hand.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  <Code>role="separator"</Code>, which a screen reader can announce as it reads
                  through the page.
                </>,
              ],
              [
                'Orientation',
                <>
                  <Code>aria-orientation</Code> follows the <Code>orientation</Code> prop.
                </>,
              ],
              [
                'Parents',
                'Because it is a real separator, it is invalid inside a role that does not allow one, such as a tablist.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            No minimum applies. A divider separates content the layout already groups; it is not a
            control, and nothing is lost if a reader cannot see it. The default line is faint on
            purpose, and emphasized is there for the seam that has to read as a break.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Divider's Overview, Properties and Accessibility, on the Button and Radial template. */
export function DividerPage() {
  return (
    <ComponentPage
      title="Divider"
      source="src/components/Divider"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <DividerPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
