import { Badge } from '../../../src/components/Badge'
import { Button } from '../../../src/components/Button'
import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Heading, Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { TextPlayground } from './TextPlayground'

const heroCode = `<Card className="flex w-96 flex-col gap-3">
  <div className="flex flex-col gap-1">
    <Heading level={2}>Invite your team</Heading>
    <Text color="subtle">
      Everyone you invite can view and edit every project in this workspace.
    </Text>
  </div>
  <Text size="sm" color="subtle">
    3 of 10 seats used
  </Text>
  <div>
    <Button>Send invites</Button>
  </div>
</Card>`

const colorsCode = `<Text color="primary">Primary — body copy</Text>
<Text color="subtle">Subtle — supporting text, captions, metadata</Text>
<Text color="emphasized">Emphasized — the darkest text, for what leads</Text>
<Text color="danger">Danger — an error said in words</Text>
<div className="rounded-md bg-surface-background-emphasized px-3 py-2">
  <Text color="inverse">Inverse — on an emphasized surface</Text>
</div>
<Badge color="blue">
  <Text render={<span />} size="sm" color="inherit">
    Inherit — takes its color from the badge
  </Text>
</Badge>`

const monoCode = `<Text>
  Your API key ends in <Text render={<span />} mono>sk_live_4eC3</Text>.
</Text>
<Text italic color="subtle">
  Last edited by you, a moment ago.
</Text>`

const LONG =
  'A design system is a set of decisions made once, so that nobody has to make them again on a Tuesday afternoon with a deadline. Every component here exists because the same thing had been built by hand more than once.'

const truncateCode = `<Text truncate>{long}</Text>
<Text truncate={3} color="subtle">{long}</Text>`

const levelCode = `<Heading level={2} size="base">Delete this project?</Heading>
<Text color="subtle">An h2, drawn at text-base — how a dialog titles itself.</Text>

<Heading level={3} size="sm" color="subtle">Monthly revenue</Heading>
<Text size="2xl" weight="semibold" color="emphasized">$48,210</Text>`

/** Text's colors, measured on the surfaces they sit on. */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Primary',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'Body text on Background Primary.',
  },
  {
    part: 'Primary on canvas',
    foreground: 'content-primary',
    background: 'surface-canvas',
    against: 'Body text on Canvas.',
  },
  {
    part: 'Subtle',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'Supporting text on Background Primary.',
  },
  {
    part: 'Subtle on canvas',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'Supporting text on Canvas, the lowest pair here.',
  },
  {
    part: 'Emphasized',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'Heading text on Background Primary.',
  },
  {
    part: 'Danger',
    foreground: 'content-danger',
    background: 'surface-background-primary',
    against: 'An error in words, on Background Primary.',
  },
  {
    part: 'Inverse',
    foreground: 'content-inverse',
    background: 'surface-background-emphasized',
    against: 'Text on Background Emphasized, the surface it is for.',
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-text--in-context"
          code={heroCode}
          description="A heading, a line of supporting text and a caption in a card: the pairs that were written by hand across the library before Text and Heading existed."
          preview={
            <Card className="flex w-96 max-w-full flex-col gap-3">
              <div className="flex flex-col gap-1">
                <Heading level={2}>Invite your team</Heading>
                <Text color="subtle">
                  Everyone you invite can view and edit every project in this workspace.
                </Text>
              </div>
              <Text size="sm" color="subtle">
                3 of 10 seats used
              </Text>
              <div>
                <Button>Send invites</Button>
              </div>
            </Card>
          }
        />,
        <ComponentUsage key="usage" name="Text" registry="text">
          Text is body copy on one of the Figma text styles, and Heading is <Code>{'<h1>'}</Code> to{' '}
          <Code>{'<h6>'}</Code> on the same styles. <Code>size</Code> and <Code>weight</Code> are
          the two halves of the style’s name, so <Code>text-sm/semibold</Code> is{' '}
          <Code>size="sm" weight="semibold"</Code>. Reach for them instead of a <Code>{'<p>'}</Code>{' '}
          or <Code>{'<h2>'}</Code> with type classes on it. For a technical term inside a sentence,
          use Code; for underlined text, use Link.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-colors" title="Text — Colors" subtitle="Five tokens and inherit">
              <ExampleCard
                storybook="components-text--colors"
                code={colorsCode}
                description={
                  <>
                    The five Content tokens. Inverse is for an emphasized surface, and{' '}
                    <Code>inherit</Code> adds no color at all, so the text takes the Badge’s own.
                  </>
                }
                preview={
                  <div className="flex flex-col gap-3">
                    <Text color="primary">Primary — body copy</Text>
                    <Text color="subtle">Subtle — supporting text, captions, metadata</Text>
                    <Text color="emphasized">Emphasized — the darkest text, for what leads</Text>
                    <Text color="danger">Danger — an error said in words</Text>
                    <div className="rounded-md bg-surface-background-emphasized px-3 py-2">
                      <Text color="inverse">Inverse — on an emphasized surface</Text>
                    </div>
                    <div>
                      <Badge color="blue">
                        <Text render={<span />} size="sm" color="inherit">
                          Inherit — takes its color from the badge
                        </Text>
                      </Badge>
                    </div>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-mono"
              title="Text — Mono and italic"
              subtitle="Inside a sentence, as a span"
            >
              <ExampleCard
                storybook="components-text--mono-and-italic"
                code={monoCode}
                description={
                  <>
                    Mono for something a person could type or copy. Inside a sentence, Text renders
                    as a <Code>{'<span>'}</Code> through <Code>render</Code>.
                  </>
                }
                preview={
                  <div className="flex flex-col gap-2">
                    <Text>
                      Your API key ends in{' '}
                      <Text render={<span />} mono>
                        sk_live_4eC3
                      </Text>
                      .
                    </Text>
                    <Text italic color="subtle">
                      Last edited by you, a moment ago.
                    </Text>
                  </div>
                }
              />
            </Example>
            <Example id="example-truncate" title="Text — Truncate" subtitle="One line, then three">
              <ExampleCard
                storybook="components-text--truncate"
                code={truncateCode}
                description="The full text stays in the DOM, so a screen reader reads all of it. Give a sighted reader a way to see the rest too."
                preview={
                  <div className="flex w-80 max-w-full flex-col gap-4">
                    <Text truncate>{LONG}</Text>
                    <Text truncate={3} color="subtle">
                      {LONG}
                    </Text>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-heading-level"
              title="Heading — Level is not size"
              subtitle="The outline and the look, set apart"
            >
              <ExampleCard
                storybook="components-heading--level-is-not-size"
                code={levelCode}
                description="A dialog’s title is an h2 drawn at body size; a figure’s label is an h3 drawn small. The level follows the page outline and the size follows the design."
                preview={
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <Heading level={2} size="base">
                        Delete this project?
                      </Heading>
                      <Text color="subtle">
                        An h2, drawn at text-base — how a dialog titles itself.
                      </Text>
                    </div>
                    <div className="flex flex-col gap-1">
                      <Heading level={3} size="sm" color="subtle">
                        Monthly revenue
                      </Heading>
                      <Text size="2xl" weight="semibold" color="emphasized">
                        $48,210
                      </Text>
                    </div>
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="heading" id="heading" title="Heading">
          <Text>
            Heading comes from the same folder. The Properties tab drives Text; Heading takes these.
          </Text>
          <CodeBlock
            code={`import { Heading } from "@/components/Text"`}
            language="tsx"
            languageLabel={false}
          />
          <TwoColumns
            label="Heading props"
            head={['Prop', 'Description']}
            rows={[
              [
                'level',
                <>
                  <Code>1 | 2 | 3 | 4 | 5 | 6</Code>, required. Its rank in the page outline, and
                  the element: <Code>level={'{2}'}</Code> is an <Code>{'<h2>'}</Code>.
                </>,
              ],
              [
                'size',
                <>
                  Text’s ten steps. Defaults by level: 1 is <Code>2xl</Code>, 2 is <Code>xl</Code>,
                  3 is <Code>lg</Code>, 4 and 5 are <Code>base</Code>, 6 is <Code>sm</Code>.
                </>,
              ],
              [
                'weight',
                <>
                  <Code>normal</Code>, <Code>semibold</Code> or <Code>bold</Code>. Defaults to
                  semibold.
                </>,
              ],
              [
                'color',
                <>
                  Text’s six. Defaults to <Code>emphasized</Code>, where Text defaults to{' '}
                  <Code>primary</Code>.
                </>,
              ],
              ['truncate', 'One line with an ellipsis. A boolean only, unlike Text.'],
            ]}
          />
          <Text>
            Heading has no <Code>render</Code>: its element is its level, and a heading rendered as
            a <Code>{'<div>'}</Code> would not be one.
          </Text>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Element',
                <>
                  A <Code>{'<p>'}</Code> for Text unless <Code>render</Code> says otherwise; an{' '}
                  <Code>{'<h1>'}</Code> to <Code>{'<h6>'}</Code> for Heading, by <Code>level</Code>.
                </>,
              ],
              ['Size', 'The first half of the text style’s name. The line height comes with it.'],
              ['Weight', 'The second half: normal, semibold or bold.'],
              ['Color', 'One of the five Content tokens, or inherit.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Text/CLAUDE.md. Text has no Figma
        // Docs page, so the record is the only copy.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Reach for <Code>Text</Code> and <Code>Heading</Code> instead of a{' '}
                  <Code>{'<p>'}</Code> or <Code>{'<h2>'}</Code> with type classes on it.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Choose a heading’s <Code>level</Code> from the page outline, then its{' '}
                  <Code>size</Code> from the design. They are separate on purpose.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>color="subtle"</Code> for supporting text — captions, metadata, a line
                  under a title.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>color="inherit"</Code> on anything that already set its own color.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>mono</Code> for what a person could type or copy: an id, a key, a path.
                </>
              ),
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not skip heading levels to get a size. Use <Code>size</Code>.
                </>
              ),
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not reach for <Code>font-medium</Code> in a <Code>className</Code>. There is no
                  medium weight; it renders at 400.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Do not truncate text a reader needs and give them no way to see the rest.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not underline text that is not a link. Use <Code>Link</Code>.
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
          <Text>None. Text and Heading are static and take no focus.</Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Text',
                <>
                  A <Code>{'<p>'}</Code>, or whatever element <Code>render</Code> gives it, with no
                  ARIA added. Pick the element for what the text is: a <Code>{'<label>'}</Code>, a{' '}
                  <Code>{'<dt>'}</Code>.
                </>,
              ],
              [
                'Heading',
                <>
                  A native <Code>{'<h1>'}</Code> to <Code>{'<h6>'}</Code>, so it is listed and
                  jumped to at its level. The level is the outline; <Code>size</Code> changes only
                  the look.
                </>,
              ],
              [
                'Truncate',
                'The ellipsis is CSS. The whole text stays in the DOM, and a screen reader reads all of it.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the Semantic Theme tokens, in both themes, at this page’s neutral
            ramp. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3). <Code>inherit</Code> takes the contrast of
            whatever it sits in.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Text` and `Heading`, from `src/components/Text`. */
export function TextPage() {
  return (
    <ComponentPage
      title="Text"
      source="src/components/Text"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TextPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
