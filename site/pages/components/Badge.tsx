import { Check, Circle, X } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { BadgePlayground } from './BadgePlayground'
import { COLORS } from './badgeCode'
import { capitalize } from '../../docs/Playground'

const heroCode = `<Badge>Draft</Badge>
<Badge color="blue">In review</Badge>
<Badge color="amber">Pending</Badge>
<Badge color="green">Live</Badge>
<Badge color="red">Failing</Badge>`

const iconsCode = `<Badge color="green" startIcon={Check}>Approved</Badge>
<Badge color="red" startIcon={X}>Rejected</Badge>
<Badge color="amber" endIcon={Circle}>Pending</Badge>`

const inContextCode = `<Text>
  A badge sits inline with body copy <Badge color="green">Live</Badge>
  without disturbing the line height.
</Text>
<div className="flex items-center gap-2">
  <Text render={<span />}>Deploy pipeline</Text>
  <Badge color="green" startIcon={Check}>Passing</Badge>
</div>
<div className="flex items-center gap-2">
  <Text render={<span />}>Nightly build</Text>
  <Badge color="red" startIcon={X}>Failing</Badge>
</div>`

/** Each hue's label on its own fill: the two tokens a badge paints with. */
const CONTRAST: ContrastPair[] = COLORS.map((color) => ({
  part: capitalize(color),
  foreground: `decorative-${color}-foreground`,
  background: `decorative-${color}-background`,
  against: 'Label on its background.',
}))

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-badge--all-colors"
          code={heroCode}
          description="A status a reader reads: one word or two, in a hue that means the same thing everywhere it appears."
          preview={
            <>
              <Badge>Draft</Badge>
              <Badge color="blue">In review</Badge>
              <Badge color="amber">Pending</Badge>
              <Badge color="green">Live</Badge>
              <Badge color="red">Failing</Badge>
            </>
          }
        />,
        <ComponentUsage key="usage" name="Badge" registry="badge">
          Badge labels a status somebody reads: a state, a category, a stage. It is static, with no
          hover, focus or click. For a value somebody chose and can take back, such as a filter or a
          recipient, use Token.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-icons"
              title="Badge — Icons"
              subtitle="A glyph before or after the label"
            >
              <ExampleCard
                storybook="components-badge--with-icons"
                code={iconsCode}
                description={
                  <>
                    <Code>startIcon</Code> and <Code>endIcon</Code> take a Lucide component and draw
                    it at 14px. The icon backs up the word; it never replaces it.
                  </>
                }
                preview={
                  <>
                    <Badge color="green" startIcon={Check}>
                      Approved
                    </Badge>
                    <Badge color="red" startIcon={X}>
                      Rejected
                    </Badge>
                    <Badge color="amber" endIcon={Circle}>
                      Pending
                    </Badge>
                  </>
                }
              />
            </Example>
            <Example
              id="example-in-context"
              title="Badge — In context"
              subtitle="Inline with text and beside a row’s name"
            >
              <ExampleCard
                storybook="components-badge--in-context"
                code={inContextCode}
                description="The pill is 20px, exactly the small line height, so it sits inside a sentence without moving the lines around it."
                preview={
                  <div className="flex max-w-md flex-col gap-4">
                    <Text>
                      A badge sits inline with body copy <Badge color="green">Live</Badge> without
                      disturbing the line height.
                    </Text>
                    <div className="flex items-center gap-2">
                      <Text render={<span />}>Deploy pipeline</Text>
                      <Badge color="green" startIcon={Check}>
                        Passing
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Text render={<span />}>Nightly build</Text>
                      <Badge color="red" startIcon={X}>
                        Failing
                      </Badge>
                    </div>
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
              ['Start icon', 'An optional 14px glyph before the label.'],
              ['Label', 'The status, in 12px type on one 20px line. It does not wrap.'],
              ['End icon', 'An optional 14px glyph after the label.'],
              [
                'Pill',
                'A fully rounded fill from the Decorative ramp, with its matching foreground. No border.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Badge/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it to label a status somebody reads: a state, a category, a stage.',
            },
            {
              kind: 'do',
              text: 'Keep the label to a word or two. It is one 20px line and it does not wrap gracefully.',
            },
            {
              kind: 'do',
              text: 'Use the same hue for the same meaning everywhere, and let the word carry the meaning too.',
            },
            {
              kind: 'dont',
              text: 'Do not make a badge a hit target. It has no hover, focus or disabled state and renders as a span; a value somebody chose and can take back is a Token.',
            },
            {
              kind: 'dont',
              text: 'Do not lean on the color alone. Somebody who cannot see it still has to know what the badge says.',
            },
            {
              kind: 'dont',
              text: 'Do not line several colored badges up as a filter row. Past two or three they stop reading as status.',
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
            None. A badge is a <Code>{'<span>'}</Code> with nothing to focus or press, so Tab passes
            over it.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>A badge is read as part of the text around it.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  None: a plain span, read inline with whatever comes before and after it. An
                  icon-only badge is <Code>role="img"</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  The label text. An icon-only badge is named by its <Code>aria-label</Code>. The
                  color says nothing to a screen reader.
                </>,
              ],
              [
                'Icons',
                <>
                  Hidden with <Code>aria-hidden</Code>, so only the label is read. Give an icon-only
                  badge an <Code>aria-label</Code>: without one it is an image with no name.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Each hue pairs a background with a foreground tuned for it. Measured live from the
            tokens, in both themes, against the 4.5:1 text needs (WCAG 2.2 AA, 1.4.3).
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Badge's Overview, Properties and Accessibility, on the Button and Radial template. */
export function BadgePage() {
  return (
    <ComponentPage
      title="Badge"
      source="src/components/Badge"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <BadgePlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
