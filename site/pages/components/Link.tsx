import { Link as RouterLink } from 'react-router'

import { Code } from '../../../src/components/Code'
import { Link } from '../../../src/components/Link'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { LinkPlayground, StayHere } from './LinkPlayground'

const heroCode = `<Link href="/docs" size="base">Documentation</Link>
<Link href="https://github.com" size="base" external>GitHub repo</Link>
<Link href="/docs" size="base" disabled>Unavailable page</Link>`

const inlineCode = `<Text size="sm">
  Read the <Link href="/docs">documentation</Link> before you start.
</Text>
<Text>
  Read the <Link href="/docs">documentation</Link> before you start.
</Text>
<Text size="lg">
  Read the <Link href="/docs">documentation</Link> before you start.
</Text>`

const externalCode = `<Link href="https://github.com" size="base" external>GitHub repo</Link>
<Link href="https://developer.mozilla.org" size="base" external>MDN Web Docs</Link>
<Link href="https://github.com" size="2xl" external>GitHub repo</Link>`

const routerCode = `import { Link as RouterLink } from "react-router"

<Link size="base" render={<RouterLink to="/docs/components/button" />}>
  Button
</Link>
<Link size="base" render={<RouterLink to="/docs/components/breadcrumbs" />}>
  Breadcrumbs
</Link>`

/** The blue, its hover, and the ring, on the two surfaces a link usually sits on. */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'action-link-foreground',
    background: 'surface-canvas',
    against: 'Link text on Canvas.',
  },
  {
    part: 'Label on a card',
    foreground: 'action-link-foreground',
    background: 'surface-background-primary',
    against: 'Link text on Background Primary.',
  },
  {
    part: 'Hover',
    foreground: 'action-link-foreground-hover',
    background: 'surface-canvas',
    against: 'Hovered link text on Canvas.',
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'Outer ring on Canvas.',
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
          storybook="components-link--states"
          code={heroCode}
          description="A standalone link, an external one and a disabled one, each pinned to base as a link on its own is."
          preview={
            <StayHere>
              <Link href="/docs" size="base">
                Documentation
              </Link>
              <Link href="https://github.com" size="base" external>
                GitHub repo
              </Link>
              <Link href="/docs" size="base" disabled>
                Unavailable page
              </Link>
            </StayHere>
          }
        />,
        <ComponentUsage key="usage" name="Link" registry="link">
          Link is a styled anchor for text that navigates, inside a sentence or on its own. It keeps
          everything a real link does: middle-click, command-click and open in new tab. For an
          action that changes something, use Button. For the trail above a page, use Breadcrumbs,
          and for the rows of a navigation rail, NavItem.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-inline"
              title="Link — Inline"
              subtitle="It takes the type of the sentence around it"
            >
              <ExampleCard
                storybook="components-link--inline-link"
                code={inlineCode}
                description={
                  <>
                    No <Code>size</Code>, so each link matches its paragraph’s font size and line
                    height. It is inline, not inline-flex, so a long link wraps across lines like
                    any other run of text.
                  </>
                }
                preview={
                  <StayHere>
                    <div className="flex flex-col gap-3 text-content-primary">
                      <Text size="sm" color="inherit">
                        Read the <Link href="/docs">documentation</Link> before you start.
                      </Text>
                      <Text color="inherit">
                        Read the <Link href="/docs">documentation</Link> before you start.
                      </Text>
                      <Text size="lg" color="inherit">
                        Read the <Link href="/docs">documentation</Link> before you start.
                      </Text>
                    </div>
                  </StayHere>
                }
              />
            </Example>
            <Example
              id="example-external"
              title="Link — External"
              subtitle="An arrow, a new tab and the words to say so"
            >
              <ExampleCard
                storybook="components-link--external-link"
                code={externalCode}
                description={
                  <>
                    <Code>external</Code> adds the arrow, opens a new tab with{' '}
                    <Code>noopener noreferrer</Code>, and tells a screen reader so. The arrow is
                    14px at base and steps up with the type, stopping at 24px.
                  </>
                }
                preview={
                  <div className="flex flex-col items-center gap-3">
                    <Link href="https://github.com" size="base" external>
                      GitHub repo
                    </Link>
                    <Link href="https://developer.mozilla.org" size="base" external>
                      MDN Web Docs
                    </Link>
                    <Link href="https://github.com" size="2xl" external>
                      GitHub repo
                    </Link>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-router"
              title="Link — Router"
              subtitle="Your router’s link, wearing Link’s styles"
            >
              <ExampleCard
                storybook="components-link--with-render"
                code={routerCode}
                description={
                  <>
                    <Code>render</Code> replaces the <Code>{'<a>'}</Code> with your router’s element
                    rather than wrapping it, so there is still one anchor and the router keeps its
                    own click handling. These two are live: they open those pages on this site.
                  </>
                }
                preview={
                  <>
                    <Link size="base" render={<RouterLink to="/docs/components/button" />}>
                      Button
                    </Link>
                    <Link size="base" render={<RouterLink to="/docs/components/breadcrumbs" />}>
                      Breadcrumbs
                    </Link>
                  </>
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
                'Label',
                'The link text, underlined in every state. Hover changes its color and nothing else.',
              ],
              [
                'External arrow',
                <>
                  With <Code>external</Code>, an arrow after the label, 2px from it and outside the
                  underline.
                </>,
              ],
              [
                'New-tab text',
                <>
                  With <Code>external</Code>, visually hidden text that announces the new tab:{' '}
                  <Code>newTabLabel</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Link/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use a link to navigate and a Button to act. If it changes data, it is not a link.',
            },
            {
              kind: 'do',
              text: 'Let an inline link inherit the size and weight of the sentence around it, and pin a size only when it stands on its own.',
            },
            {
              kind: 'do',
              text: 'Set External for a link that opens a new tab, so the arrow and the announcement come with it.',
            },
            {
              kind: 'dont',
              text: 'Do not write click here or read more. The words in a link are what gets read out of context, so they have to say where it goes.',
            },
            {
              kind: 'dont',
              text: 'Do not put an aria-label on a text link. It replaces the visible words, which are already the best name the link has.',
            },
            {
              kind: 'dont',
              text: 'Do not dress a button as a link. It loses middle-click, command-click and open in new tab, and it announces as a button.',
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
            It is a native anchor, so the browser handles every key. Nothing here is custom.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Tab', 'Moves focus to the link. A disabled link is a span, so it is skipped.'],
              ['Enter', 'Follows the link.'],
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
                'Role',
                <>
                  A native <Code>{'<a href>'}</Code>, announced as a link with no ARIA added. An
                  anchor with no <Code>href</Code> is not a link, so give it one.
                </>,
              ],
              [
                'Name',
                <>
                  The link text. Don’t add <Code>aria-label</Code>: it would replace the words
                  everyone else reads.
                </>,
              ],
              [
                'External',
                <>
                  The arrow is hidden from screen readers. The name ends with{' '}
                  <Code>(opens in new tab)</Code>, or your <Code>newTabLabel</Code>.
                </>,
              ],
              [
                'Disabled',
                <>
                  A <Code>{'<span>'}</Code> with <Code>aria-disabled</Code>: not a link, not in the
                  tab order, and exempt from the contrast minimum.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp. Text needs
            4.5:1 and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). A disabled link is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** The Link page: Overview, Properties and Accessibility, from Link's record and stories. */
export function LinkPage() {
  return (
    <ComponentPage
      title="Link"
      source="src/components/Link"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <LinkPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
