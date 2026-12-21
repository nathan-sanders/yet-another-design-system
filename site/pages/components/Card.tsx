import { Ellipsis, Heart, MessageCircle, TrendingDown, TrendingUp } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Button } from '../../../src/components/Button'
import { Card, ClickableCard } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { ContentBlock } from '../../../src/components/ContentBlock'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { CardPlayground } from './CardPlayground'

const BODY = 'Twelve new posts and three replies since Monday.'

const heroCode = `<Card>
  <Text weight="semibold" color="inherit">Default</Text>
  <Text color="subtle">${BODY}</Text>
</Card>
<Card emphasis="subtle">
  <Text weight="semibold" color="inherit">Subtle</Text>
  <Text color="subtle">${BODY}</Text>
</Card>
<Card emphasis="accent">
  <Text weight="semibold" color="inherit">Accent</Text>
  <Text color="inherit">${BODY}</Text>
</Card>`

const METRICS = [
  { label: 'Page views', value: '1,860', prev: '1,456', delta: '8%', up: true },
  { label: 'Visitors', value: '326', prev: '224', delta: '9.6%', up: true },
  { label: 'Clicks', value: '271', prev: '437', delta: '8%', up: false },
  { label: 'Orders', value: '1,123', prev: '913', delta: '4.4%', up: true },
]

const kpiCode = `<ContentBlock>
  <ContentBlock.Header
    actions={<Button appearance="ghost" startIcon={Ellipsis} aria-label="Block options" />}
  >
    KPI metrics
  </ContentBlock.Header>
  <ContentBlock.Content>
    <div className="grid gap-3 sm:grid-cols-2">
      {metrics.map((metric) => (
        <Card key={metric.label} emphasis="subtle">
          <Text weight="semibold" color="inherit">{metric.label}</Text>
          <div className="flex items-end justify-between gap-2">
            <div className="flex flex-col">
              <Text size="2xl" weight="semibold" color="inherit" mono>{metric.value}</Text>
              <Text size="sm" color="subtle">vs {metric.prev} last period</Text>
            </div>
            <Badge
              color={metric.up ? 'green' : 'neutral'}
              startIcon={metric.up ? TrendingUp : TrendingDown}
            >
              {metric.delta}
            </Badge>
          </div>
        </Card>
      ))}
    </div>
  </ContentBlock.Content>
</ContentBlock>`

const MENTIONS = ['Maria Lopez', 'Skylar Chen', 'Rayna Patel']

const selectedCode = `{mentions.map((name) => (
  <Card key={name} selected={name === open} aria-label={\`Mention from \${name}\`}>
    <Text weight="semibold">{name}</Text>
    <Text color="subtle">Is the corn back for good this summer?</Text>
    <div className="flex gap-2">
      <Button appearance="ghost" startIcon={Heart} aria-label={\`Like \${name}'s mention\`} />
      <Button appearance="ghost" startIcon={MessageCircle}>Reply</Button>
    </div>
  </Card>
))}`

const clickableCode = `<ClickableCard onClick={open}>
  <Text weight="semibold" color="inherit">Default</Text>
  <Text color="subtle">A card that happens to be clickable.</Text>
</ClickableCard>
<ClickableCard selected onClick={open}>…</ClickableCard>
<ClickableCard disabled onClick={open}>…</ClickableCard>

<ClickableCard emphasis="ghost" onClick={open}>
  <Text weight="semibold" color="inherit">Ghost</Text>
  <Text color="subtle">No edge: a list row.</Text>
</ClickableCard>`

const nestedCode = `<ClickableCard href="#headphones">
  <Text weight="semibold" color="inherit">Wireless headphones</Text>
  <Text color="subtle">Noise-canceling, 30-hour battery.</Text>
  <div className="flex items-center justify-between gap-2 pt-1">
    <Text weight="semibold" color="inherit" mono>$79.99</Text>
    <Button appearance="secondary" onClick={(event) => event.preventDefault()}>
      Add to cart
    </Button>
  </div>
</ClickableCard>`

const STATES = [
  { label: 'Default', note: 'A card that happens to be clickable.' },
  { label: 'Selected', note: 'aria-current, not aria-pressed.', selected: true },
  { label: 'Disabled', note: 'Out of the tab order.', disabled: true },
]

/** Measured live from the tokens each surface paints with (`Card/styles.ts`). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Default text',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'Content/Primary on the default card’s Background Primary.',
  },
  {
    part: 'Default subtle text',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'Content/Subtle, the second line in the examples, on Background Primary.',
  },
  {
    part: 'Subtle card text',
    foreground: 'content-subtle',
    background: 'surface-background-subtle',
    against:
      'Content/Subtle on Background Subtle: the subtle card, and a clickable card under the pointer.',
  },
  {
    part: 'Accent text',
    foreground: 'content-inverse',
    background: 'surface-background-emphasized',
    against: 'Content/Inverse on the accent card’s Background Emphasized.',
  },
  {
    part: 'Selected edge',
    foreground: 'surface-border-emphasized',
    background: 'surface-background-primary',
    against: 'The selected card’s Border Emphasized against Background Primary beside it.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'A focused ClickableCard’s outer ring on the canvas.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          storybook="components-card--emphasis"
          code={heroCode}
          description="The three surfaces. A subtle card is a fill with no outline, so it needs a surface other than the canvas to read against: here, Background Primary."
          preview={
            <div className="grid w-full max-w-180 gap-3 sm:grid-cols-3">
              <Card>
                <Text weight="semibold" color="inherit">
                  Default
                </Text>
                <Text color="subtle">{BODY}</Text>
              </Card>
              <Card emphasis="subtle">
                <Text weight="semibold" color="inherit">
                  Subtle
                </Text>
                <Text color="subtle">{BODY}</Text>
              </Card>
              <Card emphasis="accent">
                <Text weight="semibold" color="inherit">
                  Accent
                </Text>
                <Text color="inherit">{BODY}</Text>
              </Card>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Card" registry="card">
          Card holds one discrete thing: a metric, a message, a product in a grid. The test is
          whether you could reorder or remove it on its own. If you could, it is a card. If it is a
          region of the page, such as a settings group or a form section, use ContentBlock, or
          nothing: whitespace and a heading group content well. When the whole card is the thing you
          click, use ClickableCard from the same import. When it is one of a set you pick from, use
          Radio.Card.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-kpi"
              title="Card — Inside a ContentBlock"
              subtitle="Subtle cards as wells in a block"
            >
              <ExampleCard
                surface="primary"
                storybook="components-card--kpi-row"
                code={kpiCode}
                description="A KPI row: one ContentBlock owns the region and its actions, and each card owns one metric. The card's 8px corner nests inside the block's 12px one."
                preview={
                  <div className="w-full max-w-160">
                    <ContentBlock>
                      <ContentBlock.Header
                        actions={
                          <Button
                            appearance="ghost"
                            startIcon={Ellipsis}
                            aria-label="Block options"
                          />
                        }
                      >
                        KPI metrics
                      </ContentBlock.Header>
                      <ContentBlock.Content>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {METRICS.map((metric) => (
                            <Card key={metric.label} emphasis="subtle">
                              <Text weight="semibold" color="inherit">
                                {metric.label}
                              </Text>
                              <div className="flex items-end justify-between gap-2">
                                <div className="flex flex-col">
                                  <Text size="2xl" weight="semibold" color="inherit" mono>
                                    {metric.value}
                                  </Text>
                                  <Text size="sm" color="subtle">
                                    vs {metric.prev} last period
                                  </Text>
                                </div>
                                <Badge
                                  color={metric.up ? 'green' : 'neutral'}
                                  startIcon={metric.up ? TrendingUp : TrendingDown}
                                >
                                  {metric.delta}
                                </Badge>
                              </div>
                            </Card>
                          ))}
                        </div>
                      </ContentBlock.Content>
                    </ContentBlock>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-selected"
              title="Card — Selected"
              subtitle="The open one, when the card holds its own controls"
            >
              <ExampleCard
                surface="primary"
                storybook="components-card--selected"
                code={selectedCode}
                description="A card with buttons inside it cannot be a ClickableCard, so a list of them marks the open one with selected: the subtle fill under the emphasized border, and aria-current on the card."
                preview={
                  <div className="flex w-96 flex-col gap-3">
                    {MENTIONS.map((name, i) => (
                      <Card key={name} selected={i === 1} aria-label={`Mention from ${name}`}>
                        <Text weight="semibold">{name}</Text>
                        <Text color="subtle">Is the corn back for good this summer?</Text>
                        <div className="flex gap-2">
                          <Button
                            appearance="ghost"
                            startIcon={Heart}
                            aria-label={`Like ${name}'s mention`}
                          />
                          <Button appearance="ghost" startIcon={MessageCircle}>
                            Reply
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-clickable"
              title="ClickableCard — Emphasis and states"
              subtitle="Default and ghost, at rest, selected and disabled"
            >
              <ExampleCard
                surface="primary"
                storybook="components-clickablecard--states"
                code={clickableCode}
                description="Default keeps its border under the pointer; ghost has none and is the same size, for rows in one list. Hover one and tab to the next: hover and focus are the browser's, not props."
                preview={
                  <div className="grid w-full max-w-160 gap-3 sm:grid-cols-2">
                    {(['default', 'ghost'] as const).map((emphasis) => (
                      <div key={emphasis} className="flex flex-col gap-2">
                        {STATES.map((state) => (
                          <ClickableCard
                            key={state.label}
                            emphasis={emphasis}
                            selected={state.selected}
                            disabled={state.disabled}
                            onClick={() => {}}
                          >
                            <Text weight="semibold" color="inherit">
                              {emphasis === 'ghost'
                                ? `Ghost, ${state.label.toLowerCase()}`
                                : state.label}
                            </Text>
                            <Text color="subtle">{state.note}</Text>
                          </ClickableCard>
                        ))}
                      </div>
                    ))}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-nested"
              title="ClickableCard — A link with a button inside"
              subtitle="The card navigates; the button does something else"
            >
              <ExampleCard
                surface="primary"
                storybook="components-clickablecard--nested-interactive"
                code={nestedCode}
                description="With href the card is a link, and a Button inside it handles its own click. A button inside a button card would be invalid HTML, so make the card the link."
                preview={
                  <div className="w-80">
                    <ClickableCard href="#headphones">
                      <Text weight="semibold" color="inherit">
                        Wireless headphones
                      </Text>
                      <Text color="subtle">Noise-canceling, 30-hour battery.</Text>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <Text weight="semibold" color="inherit" mono>
                          $79.99
                        </Text>
                        <Button appearance="secondary" onClick={(event) => event.preventDefault()}>
                          Add to cart
                        </Button>
                      </div>
                    </ClickableCard>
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
                'The surface: an 8px corner, a 1px edge, and the padding. The edge is its own fill on subtle cards and ghost clickable cards.',
              ],
              [
                'Content',
                'One slot for whatever the card holds, stacked 8px apart. There is no header or footer part.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            <Code>ClickableCard</Code> is the same box as the hit target. It renders a{' '}
            <Code>{'<button type="button">'}</Code>, an <Code>{'<a>'}</Code> when it has an{' '}
            <Code>href</Code>, or your own element through <Code>render</Code>. Its props:
          </Text>
          <TwoColumns
            label="ClickableCard props"
            head={['Prop', 'Description']}
            rows={[
              [
                'emphasis',
                <>
                  <Code>'default' | 'ghost'</Code>, default <Code>default</Code>. Ghost has no
                  visible edge, for rows in one list. It disappears on Background Primary and is a
                  white block on the canvas.
                </>,
              ],
              [
                'padding',
                <>
                  Card’s spacing steps, <Code>0 | 2 | 3 | 4</Code>, default 3.
                </>,
              ],
              ['href', 'Makes the card an <a>. Without it, it is a button.'],
              [
                'disabled',
                'Fades it to 40% and takes it out of the tab order. A disabled link renders as a <span> with aria-disabled.',
              ],
              [
                'selected',
                'The one being viewed: the open message, the active item. Sets aria-current.',
              ],
              [
                'render',
                <>
                  Replaces the element, usually with a router link:{' '}
                  <Code>{'render={<RouterLink to="/mail/1" />}'}</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Card/CLAUDE.md.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Pair a Card with Content Block when you need a structured header, scrollable content, and footer with actions.',
            },
            {
              kind: 'do',
              text: 'Ask "could I reorder or remove this independently?" If yes, it\'s a card. If no, it\'s just a section of the page: use a Content Block.',
            },
            {
              kind: 'do',
              text: 'Use cards for discrete items: a single user profile, a single notification, a single metric, a product in a grid. Each card represents one "thing" with clear interaction boundaries.',
            },
            {
              kind: 'do',
              text: 'Spacing and alignment alone create visual grouping. Not everything needs a container; try removing the card and see if the grouping is still clear from whitespace and typography.',
            },
            {
              kind: 'do',
              text: 'Keep padding consistent across sibling cards so they align visually in a grid or list.',
            },
            {
              kind: 'dont',
              text: 'If you need a more structured container element reach for Content Block.',
            },
            {
              kind: 'dont',
              text: 'Wrap page sections in cards. "General Settings", "Notification Preferences", form groups: these are page regions, use Content Block.',
            },
            {
              kind: 'dont',
              text: 'Create identical card grids (icon + heading + text, repeated). Vary the layout or question whether cards are needed at all.',
            },
            {
              kind: 'dont',
              text: 'Nest cards inside other cards; flatten the hierarchy or use spacing and dividers instead.',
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
            A Card is a <Code>{'<div>'}</Code> and takes no focus; only the controls inside it do. A
            ClickableCard is a native button or link, so the browser handles every key.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves focus to the ClickableCard, then into any control inside it. A disabled card is skipped.',
              ],
              ['Enter', 'Activates a button card, or follows a link card.'],
              ['Space', 'Activates a button card. A link card does not take Space.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Card',
                'No role. Its content is read in order, as any other text on the page. Give it an aria-label when a list of cards needs to be told apart.',
              ],
              [
                'ClickableCard',
                <>
                  A native <Code>{'<button>'}</Code> or <Code>{'<a>'}</Code>, named by everything
                  inside it.
                </>,
              ],
              [
                'Selected',
                <>
                  <Code>aria-current="true"</Code> on both, not <Code>aria-pressed</Code>: it is the
                  one being viewed, not a toggle.
                </>,
              ],
              [
                'Disabled',
                'A button card takes the native attribute. A link card becomes a <span> with aria-disabled, so it cannot be followed or tabbed to.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1, and the selected edge and focus ring 3:1 (WCAG 2.2 AA,
            1.4.3 and 1.4.11). A disabled card is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Card`, built from the Button template: Overview, Properties, Accessibility. */
export function CardPage() {
  return (
    <ComponentPage
      title="Card"
      source="src/components/Card"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <CardPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
