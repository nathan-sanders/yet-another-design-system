import { CreditCard, RotateCcw, Truck } from 'lucide-react'

import { Accordion } from '../../../src/components/Accordion'
import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { AccordionPlayground } from './AccordionPlayground'
import { FAQ, ITEMS_CODE } from './accordionCode'
import { jsxBlock } from '../../docs/jsxCode'

/** The width the stories frame it at, with the 14/24 body type its panels inherit. */
const frame = 'w-100 max-w-full text-base text-content-primary'

const heroCode = jsxBlock('Accordion', [`defaultValue={['shipping']}`], ITEMS_CODE)

const iconsCode = `<Accordion>
  <Accordion.Item value="shipping">
    <Accordion.Trigger startIcon={Truck}>Delivery</Accordion.Trigger>
    <Accordion.Panel>Two to three working days, tracked from the warehouse.</Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item value="returns">
    <Accordion.Trigger startIcon={RotateCcw}>Returns</Accordion.Trigger>
    <Accordion.Panel>Thirty days, refunded in full, label in the box.</Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item value="payment">
    <Accordion.Trigger startIcon={CreditCard}>Payment</Accordion.Trigger>
    <Accordion.Panel>Visa, Mastercard, Amex, Apple Pay and Google Pay.</Accordion.Panel>
  </Accordion.Item>
</Accordion>`

const ICON_ITEMS = [
  {
    value: 'shipping',
    icon: Truck,
    label: 'Delivery',
    panel: 'Two to three working days, tracked from the warehouse.',
  },
  {
    value: 'returns',
    icon: RotateCcw,
    label: 'Returns',
    panel: 'Thirty days, refunded in full, label in the box.',
  },
  {
    value: 'payment',
    icon: CreditCard,
    label: 'Payment',
    panel: 'Visa, Mastercard, Amex, Apple Pay and Google Pay.',
  },
]

const containerCode = jsxBlock('Accordion', ['container={false}'], ITEMS_CODE)
const multipleCode = jsxBlock(
  'Accordion',
  ['multiple', `defaultValue={['shipping', 'returns']}`],
  ITEMS_CODE,
)

const statesCode = `<Accordion>
  <Accordion.Item value="shipping">
    <Accordion.Trigger>When will my order arrive?</Accordion.Trigger>
    <Accordion.Panel>Two to three working days.</Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item value="returns" disabled>
    <Accordion.Trigger>How do returns work?</Accordion.Trigger>
    <Accordion.Panel>Send anything back within 30 days.</Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item value="payment">
    <Accordion.Trigger>Which cards do you take?</Accordion.Trigger>
    <Accordion.Panel>Visa, Mastercard and American Express.</Accordion.Panel>
  </Accordion.Item>
</Accordion>`

/** The three FAQ items, as every example but Icons and States draws them. */
function Items() {
  return FAQ.map((item) => (
    <Accordion.Item key={item.value} value={item.value}>
      <Accordion.Trigger>{item.question}</Accordion.Trigger>
      <Accordion.Panel>{item.answer}</Accordion.Panel>
    </Accordion.Item>
  ))
}

/** The tokens the trigger and its focus ring paint with (`Accordion.tsx`). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Trigger label',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'Content/Emphasized on the card’s Background Primary. The chevron and icon share it.',
  },
  {
    part: 'Trigger, hover',
    foreground: 'content-emphasized',
    background: 'surface-background-subtle',
    against: 'The label on the hover fill, Background Subtle.',
  },
  {
    part: 'Without container',
    foreground: 'content-emphasized',
    background: 'surface-canvas',
    against: 'The label straight on the canvas, with container off.',
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-background-primary',
    against: 'The outer ring on Background Primary, inside the card.',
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
          storybook="components-accordion--playground"
          code={heroCode}
          description="Three sections in the card Figma draws, the first open. Opening another closes it."
          preview={
            <div className={frame}>
              <Accordion defaultValue={['shipping']}>
                <Items />
              </Accordion>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Accordion" registry="accordion">
          Accordion stacks sections that each open to reveal their own content. Use it for detail
          someone can choose to read: an FAQ, a long reference page, settings grouped under
          headings. Anything on the main path through the page belongs in the page itself, since a
          closed panel is not in the document. To switch between views of the same thing, use Tabs.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-icons"
              title="Accordion — Icons"
              subtitle="A leading icon labels each section"
            >
              <ExampleCard
                storybook="components-accordion--with-icons"
                code={iconsCode}
                description="Pass a Lucide icon to startIcon on the trigger. The chevron stays where it is: the leading icon labels the section, the trailing one says whether it is open."
                preview={
                  <div className={frame}>
                    <Accordion>
                      {ICON_ITEMS.map((item) => (
                        <Accordion.Item key={item.value} value={item.value}>
                          <Accordion.Trigger startIcon={item.icon}>{item.label}</Accordion.Trigger>
                          <Accordion.Panel>{item.panel}</Accordion.Panel>
                        </Accordion.Item>
                      ))}
                    </Accordion>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-container"
              title="Accordion — Without its container"
              subtitle="For an accordion that already sits inside a frame"
            >
              <ExampleCard
                storybook="components-accordion--container"
                code={containerCode}
                description="container={false} drops the border and radius and keeps the dividers between items, so an accordion inside a Card or a settings panel does not draw a second frame."
                preview={
                  <div className={frame}>
                    <Accordion container={false}>
                      <Items />
                    </Accordion>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-multiple"
              title="Accordion — Multiple"
              subtitle="Several sections open at once"
            >
              <ExampleCard
                storybook="components-accordion--multiple"
                code={multipleCode}
                description="By default opening one section closes the last, which suits someone looking for one answer. multiple lets any number stand open, for comparing sections."
                preview={
                  <div className={frame}>
                    <Accordion multiple defaultValue={['shipping', 'returns']}>
                      <Items />
                    </Accordion>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-states"
              title="Accordion — States"
              subtitle="Default, hover, focus and disabled"
            >
              <ExampleCard
                storybook="components-accordion--states"
                code={statesCode}
                description="Hover a row for the Background Subtle fill, and press Tab for the focus ring. A disabled item sits at 40% and will not open, but stays a tab stop and is still announced."
                preview={
                  <div className={frame}>
                    <Accordion>
                      <Accordion.Item value="shipping">
                        <Accordion.Trigger>When will my order arrive?</Accordion.Trigger>
                        <Accordion.Panel>Two to three working days.</Accordion.Panel>
                      </Accordion.Item>
                      <Accordion.Item value="returns" disabled>
                        <Accordion.Trigger>How do returns work?</Accordion.Trigger>
                        <Accordion.Panel>Send anything back within 30 days.</Accordion.Panel>
                      </Accordion.Item>
                      <Accordion.Item value="payment">
                        <Accordion.Trigger>Which cards do you take?</Accordion.Trigger>
                        <Accordion.Panel>Visa, Mastercard and American Express.</Accordion.Panel>
                      </Accordion.Item>
                    </Accordion>
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            first={160}
            head={['Element', 'Description']}
            rows={[
              [
                'Accordion',
                'The root: the card around the stack, with a 12px corner, and the open state.',
              ],
              ['Accordion.Item', 'One section, with a rule under it. The last item has none.'],
              [
                'Accordion.Trigger',
                'The 40px row you click, inside a real heading at headingLevel. Holds the optional start icon, the label and the chevron.',
              ],
              [
                'Chevron',
                'Turns 180° as the panel opens, on the same 175ms as the panel, so the two finish together.',
              ],
              [
                'Accordion.Panel',
                'The content, padded 16px at the sides and bottom. Its height animates to the measured content.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Accordion/CLAUDE.md.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for detail somebody can choose to read, with a trigger that says what is inside the section.',
            },
            {
              kind: 'do',
              text: 'Set headingLevel to the depth the page is at. A trigger is a heading, and one that skips a level is an accessibility failure rather than a matter of taste.',
            },
            {
              kind: 'do',
              text: 'Turn Container off when the accordion already sits inside something that draws its own frame, so the borders do not double up.',
            },
            {
              kind: 'dont',
              text: 'Do not hide anything on the main path through a page. A closed panel is not in the document at all until somebody opens it.',
            },
            {
              kind: 'dont',
              text: 'Do not nest an accordion inside an accordion. Content with two levels wants a different structure.',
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
            Every trigger is a native button and its own tab stop. The arrow keys do nothing, on
            purpose: the WAI-ARIA guidance removed roving focus from accordions, and Base UI
            followed it.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves to the next trigger, or into an open panel’s content. A disabled trigger is still a stop.',
              ],
              ['Enter', 'Opens or closes the focused section.'],
              ['Space', 'Opens or closes the focused section.'],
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
                'Heading',
                <>
                  Each trigger sits in a real <Code>{'<h2>'}</Code>–<Code>{'<h6>'}</Code>, an{' '}
                  <Code>{'<h3>'}</Code> by default, so every section is in the page outline.
                </>,
              ],
              [
                'Trigger',
                <>
                  A button named by its label, with <Code>aria-expanded</Code>. While its panel is
                  in the page it also has <Code>aria-controls</Code> pointing at it.
                </>,
              ],
              [
                'Panel',
                <>
                  <Code>role="region"</Code>, named by its trigger. A closed panel is not in the
                  page at all, unless <Code>hiddenUntilFound</Code> or <Code>keepMounted</Code>{' '}
                  keeps it there hidden.
                </>,
              ],
              [
                'Disabled',
                <>
                  <Code>aria-disabled="true"</Code> rather than the native attribute, so the trigger
                  stays focusable and is announced as unavailable.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1 and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). A
            disabled item is exempt. The panel sets no color of its own: what goes in it is yours.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Accordion`, built from the Button template: Overview, Properties, Accessibility. */
export function AccordionPage() {
  return (
    <ComponentPage
      title="Accordion"
      source="src/components/Accordion"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <AccordionPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
