import { Folder, House, Settings, User } from 'lucide-react'

import { Breadcrumbs } from '../../../src/components/Breadcrumbs'
import { Code } from '../../../src/components/Code'
import { Heading, Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { BREADCRUMBS_DEFAULTS, SEPARATORS, breadcrumbsCode } from './breadcrumbsCode'
import { BreadcrumbsPlayground } from './BreadcrumbsPlayground'
import { StayHere } from './LinkPlayground'

const heroCode = breadcrumbsCode(BREADCRUMBS_DEFAULTS)

const separatorsCode = SEPARATORS.map(
  (separator) => `<Breadcrumbs separator="${separator}" aria-label="${separator} separator">
  <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/docs">Docs</Breadcrumbs.Item>
  <Breadcrumbs.Item>API Reference</Breadcrumbs.Item>
</Breadcrumbs>`,
).join('\n')

const iconsCode = `<Breadcrumbs aria-label="Settings trail">
  <Breadcrumbs.Item href="/" startIcon={House}>Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/settings" startIcon={Settings}>Settings</Breadcrumbs.Item>
  <Breadcrumbs.Item startIcon={User}>Profile</Breadcrumbs.Item>
</Breadcrumbs>
<Breadcrumbs separator="chevron" aria-label="Files trail">
  <Breadcrumbs.Item href="/" startIcon={House}>Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/files" startIcon={Folder}>Files</Breadcrumbs.Item>
  <Breadcrumbs.Item>Report.pdf</Breadcrumbs.Item>
</Breadcrumbs>`

const inContextCode = `<Breadcrumbs separator="chevron" aria-label="Report trail">
  <Breadcrumbs.Item href="/" startIcon={House}>Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
  <Breadcrumbs.Item>Quarterly report</Breadcrumbs.Item>
</Breadcrumbs>
<Heading level={1}>Quarterly report</Heading>`

const CONTRAST: ContrastPair[] = [
  {
    part: 'Link crumb',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'A linked crumb on Canvas. The separators share its color.',
  },
  {
    part: 'Link on a card',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'A linked crumb on Background Primary.',
  },
  {
    part: 'Current page',
    foreground: 'content-emphasized',
    background: 'surface-canvas',
    against: 'The last crumb on Canvas.',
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
          storybook="components-breadcrumbs--playground"
          code={heroCode}
          description="A three-crumb trail. The last crumb is the current page on its own: plain text, marked as the page you are on."
          preview={
            <StayHere>
              <Breadcrumbs>
                <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
                <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
                <Breadcrumbs.Item>My Project</Breadcrumbs.Item>
              </Breadcrumbs>
            </StayHere>
          }
        />,
        <ComponentUsage key="usage" name="Breadcrumbs" registry="breadcrumbs">
          Breadcrumbs show where a page sits in a hierarchy, as a trail of links from the top down
          to the page you are on. Put it above the page heading, or in a TopBar’s start slot. It
          says where you are, not where you can go, so pair it with a SideNav or TopNav. For a link
          inside body copy, use Link.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-separators"
              title="Breadcrumbs — Separators"
              subtitle="Slash, chevron, arrow and dot"
            >
              <ExampleCard
                storybook="components-breadcrumbs--separators"
                code={separatorsCode}
                description={
                  <>
                    All four sit in the same 16px box, so swapping one never moves the trail. Pick
                    one for the product. Each trail here has its own <Code>aria-label</Code>,
                    because several landmarks with one name can’t be told apart.
                  </>
                }
                preview={
                  <StayHere>
                    <div className="flex flex-col items-start gap-3">
                      {SEPARATORS.map((separator) => (
                        <Breadcrumbs
                          key={separator}
                          separator={separator}
                          aria-label={`${separator} separator`}
                        >
                          <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
                          <Breadcrumbs.Item href="/docs">Docs</Breadcrumbs.Item>
                          <Breadcrumbs.Item>API Reference</Breadcrumbs.Item>
                        </Breadcrumbs>
                      ))}
                    </div>
                  </StayHere>
                }
              />
            </Example>
            <Example
              id="example-icons"
              title="Breadcrumbs — Icons"
              subtitle="A glyph before the label"
            >
              <ExampleCard
                storybook="components-breadcrumbs--with-icons"
                code={iconsCode}
                description="Any crumb takes a 16px icon, the current page included. A house on the first crumb is the usual case."
                preview={
                  <StayHere>
                    <div className="flex flex-col items-start gap-3">
                      <Breadcrumbs aria-label="Settings trail">
                        <Breadcrumbs.Item href="/" startIcon={House}>
                          Home
                        </Breadcrumbs.Item>
                        <Breadcrumbs.Item href="/settings" startIcon={Settings}>
                          Settings
                        </Breadcrumbs.Item>
                        <Breadcrumbs.Item startIcon={User}>Profile</Breadcrumbs.Item>
                      </Breadcrumbs>
                      <Breadcrumbs separator="chevron" aria-label="Files trail">
                        <Breadcrumbs.Item href="/" startIcon={House}>
                          Home
                        </Breadcrumbs.Item>
                        <Breadcrumbs.Item href="/files" startIcon={Folder}>
                          Files
                        </Breadcrumbs.Item>
                        <Breadcrumbs.Item>Report.pdf</Breadcrumbs.Item>
                      </Breadcrumbs>
                    </div>
                  </StayHere>
                }
              />
            </Example>
            <Example
              id="example-in-context"
              title="Breadcrumbs — In context"
              subtitle="Above the heading it describes"
            >
              <ExampleCard
                storybook="components-breadcrumbs--in-context"
                code={inContextCode}
                description="The trail sits directly above the page heading, so the reader sees where they are before they read. Its crumbs stay gray, so they read as chrome. (The heading here is an h3 drawn at h1 size, so this page keeps one h1.)"
                preview={
                  <StayHere>
                    <div className="flex flex-col gap-3">
                      <Breadcrumbs separator="chevron" aria-label="Report trail">
                        <Breadcrumbs.Item href="/" startIcon={House}>
                          Home
                        </Breadcrumbs.Item>
                        <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
                        <Breadcrumbs.Item>Quarterly report</Breadcrumbs.Item>
                      </Breadcrumbs>
                      {/* Drawn as the h1 it is in the code, at level 3 so this page keeps one h1. */}
                      <Heading level={3} size="2xl">
                        Quarterly report
                      </Heading>
                    </div>
                  </StayHere>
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
                'Item',
                <>
                  <Code>Breadcrumbs.Item</Code>. A link to a page above this one, in subtle gray,
                  underlined on hover. Without an <Code>href</Code>, or when disabled, plain text.
                </>,
              ],
              [
                'Current page',
                'The last crumb, in emphasized text and never a link. Derived from its position; isCurrent overrides it.',
              ],
              [
                'Separator',
                <>
                  Drawn between crumbs, never after the last. Set once on the trail with{' '}
                  <Code>separator</Code>.
                </>,
              ],
              ['Icon', <>An optional 16px glyph before a crumb’s label, 8px from it.</>],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Breadcrumbs/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Show the real path to where somebody is, with the page they are on as the last crumb.',
            },
            {
              kind: 'do',
              text: 'Label each crumb with the same words as the page it leads to.',
            },
            {
              kind: 'do',
              text: 'Pick one separator and keep it across the product. The four are a choice made once, not per screen.',
            },
            {
              kind: 'dont',
              text: 'Do not use breadcrumbs as the only navigation. They say where you are, not where you can go.',
            },
            {
              kind: 'dont',
              text: 'Do not link the last crumb. It is the page you are already on, and it is marked as the current page.',
            },
            {
              kind: 'dont',
              text: 'Do not color a trail like a link. Breadcrumbs are chrome: subtle text that underlines on hover, never the blue.',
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
            Each linked crumb is a native anchor, so the browser handles every key. Nothing here is
            custom.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves to the next linked crumb. The current page, a disabled crumb and one with no href are text, so they are skipped.',
              ],
              ['Enter', 'Follows the focused crumb.'],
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
                'Landmark',
                <>
                  A <Code>{'<nav>'}</Code> named Breadcrumb, or your <Code>aria-label</Code>. Two
                  trails on one page need two names.
                </>,
              ],
              [
                'List',
                <>
                  An <Code>{'<ol>'}</Code> with one item per crumb, so the count announced is the
                  number of crumbs. Each separator sits inside the crumb before it.
                </>,
              ],
              [
                'Current page',
                <>
                  Plain text with <Code>aria-current="page"</Code>, announced as the current page.
                </>,
              ],
              [
                'Separators',
                'Hidden from screen readers, as are the crumbs’ icons. Only the labels are read.',
              ],
              [
                'Disabled',
                <>
                  Text with <Code>aria-disabled</Code>, out of the tab order.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp. Text needs
            4.5:1 and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). A disabled crumb is
            exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** The Breadcrumbs page: Overview, Properties and Accessibility, from its record and stories. */
export function BreadcrumbsPage() {
  return (
    <ComponentPage
      title="Breadcrumbs"
      source="src/components/Breadcrumbs"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <BreadcrumbsPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
