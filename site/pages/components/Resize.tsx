import { Fragment, type ReactNode } from 'react'

import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ResizeExample, ResizePlayground } from './ResizePlayground'
import { RANGES, RESIZE_START, resizeCode, type ResizeValues } from './resizeCode'

const HORIZONTAL: ResizeValues = {
  ...RESIZE_START,
  ...RANGES.horizontal,
  label: 'Resize Preview height',
  orientation: 'horizontal',
}

const AFTER: ResizeValues = { ...RESIZE_START, label: 'Resize Details', sized: 'after' }

/** A record's sentence with its `backticked` names set in Code, the words untouched. */
function withCode(text: string): ReactNode {
  return text
    .split('`')
    .map((part, i) => (i % 2 ? <Code key={i}>{part}</Code> : <Fragment key={i}>{part}</Fragment>))
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-resize--vertical"
          code={resizeCode(RESIZE_START)}
          description="A vertical handle between two cards. It is the 12px gap, and dragging it, or focusing it and pressing the arrow keys, sets the width of the card on its left. Hover anywhere along it and the pill comes to the pointer."
          preview={<ResizeExample start={RESIZE_START} />}
        />,
        <ComponentUsage key="usage" name="ResizeHandle" registry="resize" folder="Resize">
          ResizeHandle is the strip you drag to change a size: the gap between two dashboard blocks,
          the seam beside an application’s rail, the edge of a side panel. It holds no size of its
          own. It reports the next value in your unit, pixels or column spans, and you set it. To
          reorder or move something, use Drag and Drop. To let the rail be resized, set{' '}
          <Code>resizable</Code> on the <Code>SideNav</Code>, which draws this handle for you.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-horizontal"
              title="Resize — Horizontal"
              subtitle="Under a row, setting its height"
            >
              <ExampleCard
                storybook="components-resize--horizontal"
                code={resizeCode(HORIZONTAL)}
                description="A horizontal handle under a card sets the card’s height, and the up and down arrows step it. The card below moves down as it grows."
                preview={<ResizeExample start={HORIZONTAL} />}
              />
            </Example>
            <Example
              id="example-sized-after"
              title="Resize — Sized after"
              subtitle="The block on the far side of the handle"
            >
              <ExampleCard
                storybook="components-resize--sized-after"
                code={resizeCode(AFTER)}
                description={
                  <>
                    <Code>sized="after"</Code> is for a block on the right, like a Panel, with its
                    handle on its near edge. Dragging toward the start grows it, and so does the
                    left arrow: an arrow moves the separator in its own direction, and the value
                    follows the block.
                  </>
                }
                preview={<ResizeExample start={AFTER} />}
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
                'Strip',
                'The focusable separator, 12px across by default: the gap it sits in. Hover fills it with Surface/Overlay Subtle, and the cursor says which way it resizes.',
              ],
              [
                'Pill',
                'A 4 × 40 bar in Surface/Border Emphasized, hidden at rest. It shows on hover, under the pointer, and in the middle on keyboard focus.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Resize/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Put the handle in the gap, at the gap’s size. The 12px between dashboard blocks, the 8px beside the rail — never wider than the space it sits in, and never on the last block in a row, which has nothing to its right to take from.',
            },
            {
              kind: 'do',
              text: withCode(
                'Name what it resizes (`label`): "Resize Revenue", "Resize Main". The name is what a screen reader hears, and two handles with the same name cannot be told apart.',
              ),
            },
            {
              kind: 'do',
              text: withCode(
                'Say the value in the user’s words (`valueText`): "6 of 12 columns", "224 pixels", not a bare number.',
              ),
            },
            {
              kind: 'do',
              text: withCode(
                'Switch the size’s transition off for the length of a drag (`onResizeStart` / `onResizeEnd`). An ease that trails the pointer reads as a broken handle; keep it for the keyboard, where a step should ease.',
              ),
            },
            {
              kind: 'do',
              text: withCode(
                'Give every size a floor and a ceiling (`min` / `max`), and let the handle clamp to them. A panel dragged to nothing is a panel somebody cannot find again.',
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t reach for a handle to reorder or move something. Sizing is continuous; moving is Drag and Drop.',
            },
            {
              kind: 'dont',
              text: withCode(
                'Don’t make the handle a button. It does a continuous thing, and a `separator` with a value is what a screen reader can read and step.',
              ),
            },
            {
              kind: 'dont',
              text: 'Don’t put a handle on a size that has nothing to give — the last block in a row, a collapsed rail’s 56px. Where a collapsed thing can still be resized, let the resize open it first.',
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
            The handle is one stop in the tab order. An arrow moves the separator in its own
            direction, whichever side the sized block is on, and the arrows don’t scroll the page
            while it has focus. A keystroke is one resize, so <Code>onResizeStart</Code> and{' '}
            <Code>onResizeEnd</Code> don’t fire for it.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Focuses the handle. The pill shows in the middle of the strip.'],
              [
                'Left and right arrows',
                <>
                  On a vertical handle, move the separator by <Code>step</Code>. Right grows a block
                  before it, left grows a block after it.
                </>,
              ],
              [
                'Up and down arrows',
                <>
                  On a horizontal handle, the same: down grows a block above it, up grows a block
                  below it.
                </>,
              ],
              [
                'Shift and an arrow',
                <>
                  Moves by <Code>largeStep</Code>.
                </>,
              ],
              [
                'Home',
                <>
                  Sets the size to <Code>min</Code>.
                </>,
              ],
              [
                'End',
                <>
                  Sets the size to <Code>max</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            A focusable separator is a widget with a value, so the handle carries all three value
            attributes and a screen reader can read and step it.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  <Code>role="separator"</Code>, focusable, with <Code>aria-orientation</Code> set
                  to the line’s direction.
                </>,
              ],
              [
                'Name',
                <>
                  <Code>label</Code>, as <Code>aria-label</Code>. Give each handle its own, so two
                  can be told apart.
                </>,
              ],
              [
                'Value',
                <>
                  <Code>aria-valuenow</Code>, <Code>aria-valuemin</Code> and{' '}
                  <Code>aria-valuemax</Code> from <Code>value</Code>, <Code>min</Code> and{' '}
                  <Code>max</Code>.
                </>,
              ],
              [
                'Value text',
                <>
                  <Code>aria-valuetext</Code> from <Code>valueText</Code>: “240 pixels” rather than
                  “240”. Left out without it.
                </>,
              ],
              ['Pill', 'Decorative, and hidden from assistive technology.'],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the Semantic Theme tokens, in both themes, at this page’s neutral
            ramp and primary theme. The handle has no text. The pill and the focus ring identify it,
            and need 3:1 (WCAG 2.2 AA, 1.4.11). The pill is hidden at rest and shows on hover, over
            the strip’s hover fill.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Pill',
                foreground: 'surface-border-emphasized',
                background: 'surface-overlay-subtle',
                against: 'The pill on the strip’s hover fill, laid over the canvas.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-canvas',
                against: 'Outer ring on Canvas.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Resize`, written in code from the component-page template. */
export function ResizePage() {
  return (
    <ComponentPage
      title="Resize"
      source="src/components/Resize"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ResizePlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
