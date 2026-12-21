import { useRef } from 'react'

import { Code } from '../../../src/components/Code'
import { Outline, useOutlineFromDOM } from '../../../src/components/Outline'
import { Heading, Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { OutlinePlayground, OutlinePreview } from './OutlinePlayground'
import { DOCS, NESTED, OUTLINE_DEFAULTS, itemsCode, outlineCode } from './outlineCode'

const heroCode = `${itemsCode('docs')}

${outlineCode(OUTLINE_DEFAULTS)}`

const sizesCode = `<Outline items={docs} defaultActiveId="theming" aria-label="Default size" />
<Outline
  items={docs}
  defaultActiveId="theming"
  aria-label="Small size"
  size="small"
/>`

const nestedCode = `${itemsCode('nested')}

<Outline items={nested} defaultActiveId="color" aria-label="Guide contents" />`

const scrollSpyCode = `const report = useRef<HTMLDivElement>(null)
// Every h3 with an id inside the box, kept current as it changes.
const items = useOutlineFromDOM(report, { levels: [3] })

<div
  ref={report}
  role="region"
  aria-label="Report"
  tabIndex={0}
  className="h-64 overflow-y-auto"
>
  <Heading id="summary" level={3}>Summary</Heading>
  <Text>…</Text>
  {/* Details, Results and Next steps, the same way. */}
</div>
<Outline items={items} scrollContainerRef={report} aria-label="Report contents" />`

/** The ScrollSpy story's four sections. */
const SECTIONS = [
  { id: 'summary', label: 'Summary' },
  { id: 'details', label: 'Details' },
  { id: 'results', label: 'Results' },
  { id: 'next-steps', label: 'Next steps' },
]

/**
 * A box of content that scrolls on its own, with an outline read off its
 * headings. They are `h3`s, so the page's own outline, which lists `h2`s,
 * leaves them alone.
 */
function ScrollSpyDemo() {
  const report = useRef<HTMLDivElement>(null)
  const items = useOutlineFromDOM(report, { levels: [3] })
  return (
    <div className="flex w-full max-w-160 flex-col gap-6 sm:flex-row">
      <div
        ref={report}
        role="region"
        aria-label="Report"
        tabIndex={0}
        className="h-64 min-w-0 flex-1 overflow-y-auto rounded-md border border-surface-border bg-surface-background-primary p-4"
      >
        <div className="flex flex-col gap-3">
          {SECTIONS.map((section) => (
            <section key={section.id} className="flex flex-col gap-2">
              <Heading id={section.id} level={3} className="scroll-mt-4">
                {section.label}
              </Heading>
              <Text>
                The outline reads the heading positions as the box scrolls, and marks the last one
                whose top edge has reached the activation line.
              </Text>
              <Text>
                Clicking a heading scrolls the box to it, and the mark waits for the scroll to
                settle before it follows the content again.
              </Text>
            </section>
          ))}
        </div>
      </div>
      <Outline
        items={items}
        scrollContainerRef={report}
        aria-label="Report contents"
        className="w-48 shrink-0"
      />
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
          storybook="components-outline--playground"
          code={heroCode}
          description="Five headings, one of them a subsection. The marked one is in view; click another to move the mark."
          preview={<OutlinePreview values={OUTLINE_DEFAULTS} />}
        />,
        <ComponentUsage key="usage" name="Outline" registry="outline">
          Outline lists the headings on the current page and marks the one in view, moving the mark
          as the page scrolls. Use it beside a long document so a reader can see where they are and
          jump to a section. On a wide screen, the contents beside this page is one. For moving
          between pages, use Nav; for a hierarchy people fold and unfold, use TreeList.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-sizes" title="Outline — Sizes" subtitle="Default and small">
              <ExampleCard
                storybook="components-outline--sizes"
                code={sizesCode}
                description="32px rows at 14px type, or 24px rows at 12px: the two sizes Tabs has, so an outline beside a tab strip is on one scale. Each has its own name."
                preview={
                  <div className="flex flex-wrap justify-center gap-10">
                    <Outline
                      items={DOCS}
                      defaultActiveId="theming"
                      aria-label="Default size"
                      className="w-60"
                    />
                    <Outline
                      items={DOCS}
                      defaultActiveId="theming"
                      aria-label="Small size"
                      size="small"
                      className="w-60"
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-nesting"
              title="Outline — Nesting"
              subtitle="Indent by heading level"
            >
              <ExampleCard
                storybook="components-outline--deep-nesting"
                code={nestedCode}
                description="Levels 1 and 2 sit on the base indent, since an h1 is the document’s title. Each level after steps in 16px. The indicator marks the row on the track and does not indent."
                preview={
                  <Outline
                    items={NESTED}
                    defaultActiveId="color"
                    aria-label="Guide contents"
                    className="w-60"
                  />
                }
              />
            </Example>
            <Example
              id="example-scroll-spy"
              title="Outline — Scroll-spy"
              subtitle="Content that scrolls in its own box"
            >
              <ExampleCard
                storybook="components-outline--scroll-spy"
                code={scrollSpyCode}
                description={
                  <>
                    Scroll the box and the mark follows; click a heading and the box scrolls to it.{' '}
                    <Code>useOutlineFromDOM</Code> reads the items off the headings, so the two
                    cannot disagree, and <Code>scrollContainerRef</Code> names the box that scrolls.
                  </>
                }
                preview={<ScrollSpyDemo />}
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
                'Track',
                'A 1px line down the left edge, as long as the list. Decorative, hidden from assistive technology.',
              ],
              [
                'Indicator',
                'A 2px mark on the track beside the active heading. It slides to the next one as the page scrolls.',
              ],
              [
                'Item',
                'A link to one heading, indented by its level. The active one is semibold and darker.',
              ],
              [
                'useOutlineFromDOM',
                <>
                  A hook that reads <Code>items</Code> off the headings inside a container, and
                  keeps them current as it changes. Only headings with an id are listed.
                </>,
              ],
            ]}
            first={160}
          />
        </DocSection>,
        // Word for word from src/components/Outline/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Pass a flat, ordered list of headings and let level set the indent. The outline is not a tree; it is the page, top to bottom.',
            },
            {
              kind: 'do',
              text: 'Give every heading a stable id. The outline links to it, and the scroll-spy reads it.',
            },
            {
              kind: 'do',
              text: 'Use activeId when your own scroll logic owns the section — a virtualized document, a stepper. The built-in spy steps aside.',
            },
            {
              kind: 'do',
              text: 'Pass scrollContainerRef when the content scrolls in a panel, drawer or split pane rather than the viewport.',
            },
            {
              kind: 'do',
              text: 'Set offset to the height of a fixed header, so a heading activates exactly where clicking it lands.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for app routes. That is Side Navigation or Top Navigation — a different page, not a different place on this one.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for a hierarchy people fold. That is Tree List.',
            },
            {
              kind: 'dont',
              text: 'Do not nest past four levels. Each one costs 16px, and at 240 wide the labels run out of room.',
            },
            {
              kind: 'dont',
              text: 'Do not treat onNavigateEnd as "arrived". It also fires when the reader interrupts the scroll.',
            },
            {
              kind: 'dont',
              text: 'Do not put two on a page without distinct names. Two landmarks called "Table of contents" are one landmark to a screen reader.',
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
            Tabs’ pattern: the outline is one stop in the tab order, and the arrow keys move between
            headings. Arrows only move focus. Following a link scrolls the page, so that waits for
            Enter or Space.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Moves focus to the active heading, or the first when none is active. Leave and come back, and focus returns to the heading you left.',
              ],
              [
                'Up and down arrows',
                'Move focus to the previous or next heading, wrapping at the ends.',
              ],
              ['Home and End', 'Move focus to the first or last heading.'],
              [
                'Enter or Space',
                'Follows the link: marks the heading, adds it to the address and scrolls to it.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            A navigation landmark of ordinary links. The roving focus is a keyboard pattern, not a
            role, so nothing is announced as a tab.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={140}
            rows={[
              [
                'Landmark',
                <>
                  A <Code>{'<nav>'}</Code> named by <Code>aria-label</Code>, “Table of contents” by
                  default.
                </>,
              ],
              [
                'List',
                <>
                  A <Code>{'<ul>'}</Code>, one item a heading, in page order.
                </>,
              ],
              [
                'Link',
                <>
                  A real <Code>{'<a href="#id">'}</Code>, named by its label. The active one has{' '}
                  <Code>aria-current="location"</Code>.
                </>,
              ],
              ['Track and indicator', 'Hidden from assistive technology.'],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens each part paints with, in both themes, at this page’s
            neutral ramp and primary theme. Text needs 4.5:1, and the indicator and focus ring 3:1
            (WCAG 2.2 AA, 1.4.3 and 1.4.11).
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Item',
                foreground: 'content-subtle',
                background: 'surface-canvas',
                against: 'A heading’s label at rest, on Canvas.',
              },
              {
                part: 'Active item',
                foreground: 'content-emphasized',
                background: 'surface-canvas',
                against: 'The active heading’s label, on Canvas.',
              },
              {
                part: 'Hover',
                foreground: 'content-primary',
                background: 'surface-overlay-subtle',
                against: 'The label on the hover wash, laid over Canvas.',
              },
              {
                part: 'Indicator',
                foreground: 'surface-border-emphasized',
                background: 'surface-canvas',
                against: 'The mark beside the active heading, on Canvas.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-canvas',
                against: 'The outer ring on Canvas.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Outline`: Overview, Properties and Accessibility, from the record and the stories. */
export function OutlinePage() {
  return (
    <ComponentPage
      title="Outline"
      source="src/components/Outline"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <OutlinePlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
