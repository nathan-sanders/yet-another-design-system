import { ArrowUpRight, Eye, ShoppingCart, TrendingUp, Users, Wallet } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { BentoGrid } from '../../../src/components/BentoGrid'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { ContentBlock } from '../../../src/components/ContentBlock'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { BentoGridPlayground, SalesGrid } from './BentoGridPlayground'
import { BENTO_DEFAULTS, bentoGridCode } from './bentoGridCode'

const dashboardCode = `<BentoGrid>
  <BentoGrid.Cell colSpan={2} rowSpan={2}>
    <ContentBlock emphasis="accent">
      <ContentBlock.Header
        icon={ShoppingCart}
        actions={
          <Button appearance="overlay" startIcon={ArrowUpRight} aria-label="Open the sales report" />
        }
      >
        Total sales
      </ContentBlock.Header>
      <ContentBlock.Content>
        <Text size="5xl" weight="semibold" color="inherit">12,847</Text>
        <Text size="sm" color="inherit" className="opacity-70">+8.2% vs. last week</Text>
      </ContentBlock.Content>
    </ContentBlock>
  </BentoGrid.Cell>

  <ContentBlock>
    <ContentBlock.Header
      icon={Users}
      titleSlot={<Badge color="green" startIcon={TrendingUp}>2.2%</Badge>}
    >
      Customers
    </ContentBlock.Header>
    <ContentBlock.Content>
      <Text size="2xl" weight="semibold" color="emphasized">5,689</Text>
      <Text size="sm" color="subtle">Active this month</Text>
    </ContentBlock.Content>
  </ContentBlock>

  {/* Revenue, Sessions and Refunds the same way */}
</BentoGrid>`

const gapCode = `<BentoGrid columns={3} gap="tight">
  <ContentBlock>…</ContentBlock>
  <ContentBlock>…</ContentBlock>
  <ContentBlock>…</ContentBlock>
</BentoGrid>`

const rowSpanCode = `<BentoGrid columns={3}>
  <BentoGrid.Cell rowSpan={2}>
    <ContentBlock>…</ContentBlock>
  </BentoGrid.Cell>
  <BentoGrid.Cell rowSpan={3}>
    <ContentBlock>…</ContentBlock>
  </BentoGrid.Cell>
  <ContentBlock>…</ContentBlock>
  <ContentBlock>…</ContentBlock>
  <ContentBlock>…</ContentBlock>
</BentoGrid>`

/** A stat tile, so the examples are about the layout. */
function Tile({ title, value, note }: { title: string; value: string; note?: string }) {
  return (
    <ContentBlock>
      <ContentBlock.Header>{title}</ContentBlock.Header>
      <ContentBlock.Content>
        <Text size="2xl" weight="semibold" color="emphasized">
          {value}
        </Text>
        {note && (
          <Text size="sm" color="subtle">
            {note}
          </Text>
        )}
      </ContentBlock.Content>
    </ContentBlock>
  )
}

/** The `Dashboard` story's top two rows: an accent anchor and four stat blocks. */
function Dashboard() {
  return (
    <BentoGrid>
      <BentoGrid.Cell colSpan={2} rowSpan={2}>
        <ContentBlock emphasis="accent">
          <ContentBlock.Header
            icon={ShoppingCart}
            actions={
              <Button
                appearance="overlay"
                startIcon={ArrowUpRight}
                aria-label="Open the sales report"
              />
            }
          >
            Total sales
          </ContentBlock.Header>
          <ContentBlock.Content>
            <Text size="5xl" weight="semibold" color="inherit">
              12,847
            </Text>
            <Text size="sm" color="inherit" className="opacity-70">
              +8.2% vs. last week
            </Text>
          </ContentBlock.Content>
        </ContentBlock>
      </BentoGrid.Cell>
      <ContentBlock>
        <ContentBlock.Header
          icon={Users}
          titleSlot={
            <Badge color="green" startIcon={TrendingUp}>
              2.2%
            </Badge>
          }
        >
          Customers
        </ContentBlock.Header>
        <ContentBlock.Content>
          <Text size="2xl" weight="semibold" color="emphasized">
            5,689
          </Text>
          <Text size="sm" color="subtle">
            Active this month
          </Text>
        </ContentBlock.Content>
      </ContentBlock>
      <ContentBlock>
        <ContentBlock.Header
          icon={Wallet}
          titleSlot={
            <Badge color="green" startIcon={TrendingUp}>
              8.2%
            </Badge>
          }
        >
          Revenue
        </ContentBlock.Header>
        <ContentBlock.Content>
          <Text size="2xl" weight="semibold" color="emphasized">
            $87,632
          </Text>
          <Text size="sm" color="subtle">
            Net of refunds
          </Text>
        </ContentBlock.Content>
      </ContentBlock>
      <ContentBlock emphasis="subtle">
        <ContentBlock.Header icon={Eye}>Sessions</ContentBlock.Header>
        <ContentBlock.Content>
          <Text size="2xl" weight="semibold" color="emphasized">
            42.1k
          </Text>
          <Text size="sm" color="subtle">
            Last 30 days
          </Text>
        </ContentBlock.Content>
      </ContentBlock>
      <ContentBlock emphasis="subtle">
        <ContentBlock.Header>Refunds</ContentBlock.Header>
        <ContentBlock.Content>
          <Text size="2xl" weight="semibold" color="emphasized">
            274
          </Text>
          <Text size="sm" color="subtle">
            1.0% of orders
          </Text>
        </ContentBlock.Content>
      </ContentBlock>
    </BentoGrid>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-bentogrid--dashboard"
          code={dashboardCode}
          description="A dashboard’s top rows: the anchor is 2×2 and accent, so size and surface say the same thing, and each one-column block goes straight in the grid with no cell. Narrow the window past 768px and it becomes one column."
          preview={
            <div className="w-full">
              <Dashboard />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="BentoGrid" registry="bento-grid">
          BentoGrid is the mosaic a set of Content Blocks sits in: a large anchor cell and smaller
          tiles around it, all on one gutter, so the varied sizes still line up. It owns the
          columns, the gutter, the spans and the collapse to one column on a phone; what goes in the
          cells is yours. It has no Figma counterpart yet: code went first.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-anchor"
              title="BentoGrid — An anchor and tiles"
              subtitle="The default four columns"
            >
              <ExampleCard
                storybook="components-bentogrid--playground"
                code={bentoGridCode(BENTO_DEFAULTS)}
                description="The anchor is the only block in a BentoGrid.Cell, because it is the only one that spans."
                preview={
                  <div className="w-full">
                    <SalesGrid columns={4} gap="default" />
                  </div>
                }
              />
            </Example>
            <Example id="example-gap" title="BentoGrid — Gap" subtitle="Tight, for a dense board">
              <ExampleCard
                storybook="components-bentogrid--gap"
                code={gapCode}
                description="One gutter for both axes, so a 2-wide cell is exactly two tiles plus one gap. Tight is 8px, for a board of small tiles where 12px starts to read as drift."
                preview={
                  <div className="w-full">
                    <BentoGrid columns={3} gap="tight">
                      <Tile title="Followers" value="3.5k" />
                      <Tile title="Engagement" value="3.9%" />
                      <Tile title="Posts" value="350" />
                    </BentoGrid>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-row-span"
              title="BentoGrid.Cell — Row spans"
              subtitle="Covering rows"
            >
              <ExampleCard
                storybook="components-bentogrid--spans"
                code={rowSpanCode}
                description="A rowSpan covers content-sized rows plus the gutters between them. Rows are not made equal, because a dashboard’s rows are genuinely different heights."
                preview={
                  <div className="w-full">
                    <BentoGrid columns={3}>
                      <BentoGrid.Cell rowSpan={2}>
                        <Tile title="Reach" value="128k" note="Spans two rows" />
                      </BentoGrid.Cell>
                      <BentoGrid.Cell rowSpan={3}>
                        <Tile title="Impressions" value="412k" note="Spans three rows" />
                      </BentoGrid.Cell>
                      <Tile title="Clicks" value="9,340" />
                      <Tile title="Saves" value="1,208" />
                      <Tile title="Shares" value="640" />
                    </BentoGrid>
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
                'Grid',
                'One column below 768px of window; 2, 3 or 4 from there up. Rows are as tall as their content.',
              ],
              ['Gutter', 'One gap on both axes, from the spacing scale.'],
              [
                'Cell',
                'Only where a block spans. It stretches to its row, and a ContentBlock inside fills it, so tiles in a row end level.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <TwoColumns
            label="Parts"
            first={160}
            head={['Part', 'Description']}
            rows={[
              [
                'BentoGrid.Cell',
                <>
                  One compartment that spans. <Code>colSpan</Code> is <Code>1 | 2 | 3 | 4</Code> and{' '}
                  <Code>rowSpan</Code> is <Code>1 | 2 | 3</Code>, both 1 by default and both from
                  768px up. Keep <Code>colSpan</Code> at or under the grid’s columns.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/BentoGrid/CLAUDE.md, which has no Figma copy.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for a dashboard of Content Blocks at varied sizes. It owns the columns, the gutter and the spans; what goes in the cells is yours.',
            },
            {
              kind: 'do',
              text: 'Keep a view to nine tiles or fewer. It stays guidance rather than a check, because it is a judgment about a whole view and a component would be wrong about it as often as it was right.',
            },
            {
              kind: 'do',
              text: 'Put a block that covers one column straight in the grid. A cell is only needed to span, which is most of how little of this component a layout usually touches.',
            },
            {
              kind: 'dont',
              text: 'Do not span wider than the grid has columns. CSS clamps it to the full width, so nothing breaks and it reads as a bug.',
            },
            {
              kind: 'dont',
              text: 'Do not build a span class out of a variable. Tailwind finds classes by scanning source text, so a template literal generates nothing and the cell silently lays out one column wide.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not write your own breakpoint around it. Everything including the column count
                  is behind <Code>md:</Code>, so below 768px the grid is one column and the spans
                  stop applying at the same moment.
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
            Nothing to operate: the grid and its cells take no focus. Tab moves through whatever the
            blocks hold, in source order, which is also the order the one-column phone layout reads
            in. Write the blocks in the order they should be read, not the order they look best in
            at four columns.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            Plain divs with no role, so the grid adds nothing to what is announced. Each block’s
            heading is what a screen reader user navigates by: give every ContentBlock a title, and
            set its <Code>headingLevel</Code> to fit under the page’s own headings.
          </Text>
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Nothing to measure: BentoGrid paints no color. The blocks inside it do, and
            ContentBlock’s page measures them.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / BentoGrid`, built from the Button template: Overview, Properties, Accessibility. */
export function BentoGridPage() {
  return (
    <ComponentPage
      title="BentoGrid"
      source="src/components/BentoGrid"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <BentoGridPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
