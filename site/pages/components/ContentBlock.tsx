import { ArrowUpRight, Ellipsis, Info, TrendingUp } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { ContentBlock } from '../../../src/components/ContentBlock'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ContentBlockPlayground } from './ContentBlockPlayground'

const EMPHASES = ['default', 'subtle', 'accent'] as const

const heroCode = `<ContentBlock>
  <ContentBlock.Header
    icon={Info}
    titleSlot={<Badge color="green" startIcon={TrendingUp}>0.6%</Badge>}
    actions={
      <Button appearance="ghost" startIcon={ArrowUpRight} aria-label="Open engagement report" />
    }
  >
    Engagement rate
  </ContentBlock.Header>
  <ContentBlock.Content>
    <Text size="2xl" weight="semibold" color="inherit">3.9%</Text>
    <Text size="sm" color="subtle">Last 30 days</Text>
  </ContentBlock.Content>
</ContentBlock>`

const emphasisCode = `<ContentBlock>…</ContentBlock>
<ContentBlock emphasis="subtle">…</ContentBlock>
<ContentBlock emphasis="accent">…</ContentBlock>`

const fullBleedCode = `<ContentBlock>
  <ContentBlock.Header>Posts published</ContentBlock.Header>
  {/* No ContentBlock.Content: the chart runs to both borders. */}
  <div className="flex h-24 items-end gap-1 bg-surface-background-subtle px-1 pb-1">
    {[40, 65, 30, 80, 55, 95, 70].map((height, index) => (
      <div
        key={index}
        className="flex-1 rounded-t-sm bg-action-primary-background"
        style={{ height: \`\${height}%\` }}
      />
    ))}
  </div>
</ContentBlock>`

const accentActionsCode = `<ContentBlock emphasis="accent">
  <ContentBlock.Header
    actions={<Button appearance="overlay" startIcon={Ellipsis} aria-label="Block options" />}
  >
    Total sales
  </ContentBlock.Header>
  <ContentBlock.Content>
    <Text size="2xl" weight="semibold" color="inherit">12,847</Text>
  </ContentBlock.Content>
</ContentBlock>`

/** The tokens each emphasis paints with (`ContentBlock.tsx`, `styles.ts`). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Default title',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'Content/Emphasized on Background Primary.',
  },
  {
    part: 'Default body',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'Content/Primary, the body text the root sets.',
  },
  {
    part: 'Subtle title',
    foreground: 'content-emphasized',
    background: 'surface-background-subtle',
    against: 'Content/Emphasized on Background Subtle.',
  },
  {
    part: 'Subtle body',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'Content/Primary on Background Subtle.',
  },
  {
    part: 'Accent title and body',
    foreground: 'content-inverse',
    background: 'surface-background-emphasized',
    against: 'Content/Inverse on Background Emphasized: the title inherits it.',
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-contentblock--header-anatomy"
          code={heroCode}
          description="A block with every header slot: a 16px icon, the title as a real heading, a Badge that reads with it, and an action pushed to the right edge."
          preview={
            <div className="w-72 max-w-full">
              <ContentBlock>
                <ContentBlock.Header
                  icon={Info}
                  titleSlot={
                    <Badge color="green" startIcon={TrendingUp}>
                      0.6%
                    </Badge>
                  }
                  actions={
                    <Button
                      appearance="ghost"
                      startIcon={ArrowUpRight}
                      aria-label="Open engagement report"
                    />
                  }
                >
                  Engagement rate
                </ContentBlock.Header>
                <ContentBlock.Content>
                  <Text size="2xl" weight="semibold" color="inherit">
                    3.9%
                  </Text>
                  <Text size="sm" color="subtle">
                    Last 30 days
                  </Text>
                </ContentBlock.Content>
              </ContentBlock>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="ContentBlock" registry="content-block">
          ContentBlock groups a region of a page under a heading: a settings panel, a form group, a
          tile on a dashboard. It is a section of the page, not a discrete item; one notification or
          one profile is a Card. Put several in a BentoGrid for a dashboard.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-emphasis"
              title="ContentBlock — Emphasis"
              subtitle="Three surfaces"
            >
              <ExampleCard
                surface="primary"
                storybook="components-contentblock--emphasis"
                code={emphasisCode}
                description="Default is the one to start with. Subtle recedes into the canvas, still bordered. Accent is the one loud tile carrying a headline number."
                preview={
                  <div className="grid w-full grid-cols-3 gap-3">
                    {EMPHASES.map((emphasis) => (
                      <ContentBlock key={emphasis} emphasis={emphasis}>
                        <ContentBlock.Header>Followers</ContentBlock.Header>
                        <ContentBlock.Content>
                          <Text size="2xl" weight="semibold" color="inherit">
                            3.5k
                          </Text>
                        </ContentBlock.Content>
                      </ContentBlock>
                    ))}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-full-bleed"
              title="ContentBlock — Full-bleed content"
              subtitle="A chart to the edges"
            >
              <ExampleCard
                storybook="components-contentblock--full-bleed-content"
                code={fullBleedCode}
                description="Leave ContentBlock.Content out for content that should reach the border. The Content part is only the 16px padding."
                preview={
                  <div className="w-100 max-w-full">
                    <ContentBlock>
                      <ContentBlock.Header>Posts published</ContentBlock.Header>
                      <div className="flex h-24 items-end gap-1 bg-surface-background-subtle px-1 pb-1">
                        {[40, 65, 30, 80, 55, 95, 70].map((height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t-sm bg-action-primary-background"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </ContentBlock>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-accent-actions"
              title="ContentBlock.Header — Actions on accent"
              subtitle="Overlay, not ghost"
            >
              <ExampleCard
                storybook="components-contentblock--actions-on-accent"
                code={accentActionsCode}
                description="A ghost Button’s foreground is the same color as the accent background, so it vanishes. Use the overlay appearance in the actions slot of an accent block."
                preview={
                  <div className="w-72 max-w-full">
                    <ContentBlock emphasis="accent">
                      <ContentBlock.Header
                        actions={
                          <Button
                            appearance="overlay"
                            startIcon={Ellipsis}
                            aria-label="Block options"
                          />
                        }
                      >
                        Total sales
                      </ContentBlock.Header>
                      <ContentBlock.Content>
                        <Text size="2xl" weight="semibold" color="inherit">
                          12,847
                        </Text>
                      </ContentBlock.Content>
                    </ContentBlock>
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
                'Container',
                'Full width of its parent and full height of a grid row, with an outer-container radius and a 1px border.',
              ],
              [
                'Header',
                'A 48px row, 16px either side: icon, title and title slot together on the left, actions on the right.',
              ],
              [
                'Title',
                'A real h2–h6, semibold, in Content/Emphasized; on accent, the inverse text.',
              ],
              [
                'Content',
                '16px padding, none on top under a header, and 8px between children. Leave it out to run to the edges.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <TwoColumns
            label="Parts"
            first={176}
            head={['Part', 'Description']}
            rows={[
              [
                'ContentBlock.Header',
                <>
                  The title as children. <Code>icon</Code> takes a Lucide component or an element at
                  16px; <Code>titleSlot</Code> sits beside the title, usually a Badge;{' '}
                  <Code>actions</Code> sits at the right edge, usually one icon-only Button at the
                  default size.
                </>,
              ],
              [
                'ContentBlock.Content',
                'The body, with the padding. Nothing else: the type is whatever you put in it.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/ContentBlock/CLAUDE.md.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use Content Block for page-level grouping: settings panels, form groups. These are sections of a page, not discrete items.',
            },
            {
              kind: 'do',
              text: 'Content Block and cards make up the majority of page layouts, but not everything needs to be contained in a content block.',
            },
            {
              kind: 'do',
              text: 'Start with the default variant. Use subtle and accent only to call attention to a specific region.',
            },
            {
              kind: 'do',
              text: 'Add dividers between same-background sections that need separation.',
            },
            {
              kind: 'dont',
              text: 'Use Card when you mean Content Block. Cards are for discrete items (one notification, one profile). Content Blocks are for page regions.',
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
            Nothing to operate: the block takes no focus. Tab reaches the controls inside it, the
            header’s actions first, in source order.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Title',
                <>
                  A real <Code>{'<h2>'}</Code> to <Code>{'<h6>'}</Code>, set by{' '}
                  <Code>headingLevel</Code> (3 by default), so the block is in the page’s outline.
                  Pick the level under whatever heading introduces the layout, or axe reports a
                  skipped level.
                </>,
              ],
              [
                'Container',
                'A plain div with no landmark role. The heading is what readers navigate by.',
              ],
              [
                'Icon',
                'Hidden from assistive technology. If it means something, say it in the title.',
              ],
              [
                'Actions',
                'An icon-only Button needs its own aria-label, naming what it acts on: “Open engagement report”, not “Open”.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3). The border is not listed: it
            separates a region rather than identifying a control, so 1.4.11 does not ask for 3:1,
            and the block takes no focus. On accent, the 70% second line in the stories is the
            caller’s; check it where you use it.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / ContentBlock`, built from the Button template: Overview, Properties, Accessibility. */
export function ContentBlockPage() {
  return (
    <ComponentPage
      title="ContentBlock"
      source="src/components/ContentBlock"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ContentBlockPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
