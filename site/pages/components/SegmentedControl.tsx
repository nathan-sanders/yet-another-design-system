import { useState } from 'react'
import { LayoutGrid, List, Table } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { SegmentedControl } from '../../../src/components/SegmentedControl'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { SegmentedControlPlayground } from './SegmentedControlPlayground'
import { SEGMENTED_CONTROL_DEFAULTS, segmentedControlCode } from './segmentedControlCode'

const heroCode = `${segmentedControlCode(SEGMENTED_CONTROL_DEFAULTS)}
${segmentedControlCode({ ...SEGMENTED_CONTROL_DEFAULTS, appearance: 'ghost' })}`

const iconsCode = `<SegmentedControl aria-label="View mode" defaultValue="grid">
  <SegmentedControl.Item value="grid" startIcon={LayoutGrid}>
    Grid
  </SegmentedControl.Item>
  <SegmentedControl.Item value="list" startIcon={List}>
    List
  </SegmentedControl.Item>
  <SegmentedControl.Item value="table" startIcon={Table}>
    Table
  </SegmentedControl.Item>
</SegmentedControl>
<SegmentedControl aria-label="View mode" defaultValue="grid">
  <SegmentedControl.Item value="grid" startIcon={LayoutGrid} aria-label="Grid" />
  <SegmentedControl.Item value="list" startIcon={List} aria-label="List" />
  <SegmentedControl.Item value="table" startIcon={Table} aria-label="Table" />
</SegmentedControl>`

const fillCode = `<div className="w-80">
  <SegmentedControl aria-label="Range" defaultValue="daily" layout="fill">
    <SegmentedControl.Item value="daily">Daily</SegmentedControl.Item>
    <SegmentedControl.Item value="weekly">Weekly</SegmentedControl.Item>
    <SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
  </SegmentedControl>
</div>`

const contextCode = `const [view, setView] = useState("grid")

<SegmentedControl aria-label="View mode" value={view} onValueChange={setView}>
  <SegmentedControl.Item value="grid" startIcon={LayoutGrid}>
    Grid
  </SegmentedControl.Item>
  <SegmentedControl.Item value="list" startIcon={List}>
    List
  </SegmentedControl.Item>
  <SegmentedControl.Item value="table" startIcon={Table}>
    Table
  </SegmentedControl.Item>
</SegmentedControl>
<Button appearance="secondary">Filter</Button>
<Button appearance="ghost">Sort</Button>`

const statesCode = `<SegmentedControl aria-label="View mode" defaultValue="grid">
  <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
  <SegmentedControl.Item value="list">List</SegmentedControl.Item>
  <SegmentedControl.Item value="table" disabled>
    Table
  </SegmentedControl.Item>
</SegmentedControl>
<SegmentedControl aria-label="View mode" defaultValue="grid" disabled>
  <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
  <SegmentedControl.Item value="list">List</SegmentedControl.Item>
  <SegmentedControl.Item value="table">Table</SegmentedControl.Item>
</SegmentedControl>`

type Size = (typeof SEGMENTED_CONTROL_DEFAULTS)['size']
type Appearance = (typeof SEGMENTED_CONTROL_DEFAULTS)['appearance']

/** The stories' three view modes, as plain labels. */
function ViewMode({
  appearance,
  size,
  disabled,
  tableDisabled,
}: {
  appearance?: Appearance
  size?: Size
  disabled?: boolean
  tableDisabled?: boolean
}) {
  return (
    <SegmentedControl
      aria-label="View mode"
      defaultValue="grid"
      appearance={appearance}
      size={size}
      disabled={disabled}
    >
      <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
      <SegmentedControl.Item value="list">List</SegmentedControl.Item>
      <SegmentedControl.Item value="table" disabled={tableDisabled}>
        Table
      </SegmentedControl.Item>
    </SegmentedControl>
  )
}

/** The InContext story's toolbar: the control beside a secondary and a ghost Button. */
function Toolbar() {
  const [view, setView] = useState('grid')
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SegmentedControl aria-label="View mode" value={view} onValueChange={setView}>
        <SegmentedControl.Item value="grid" startIcon={LayoutGrid}>
          Grid
        </SegmentedControl.Item>
        <SegmentedControl.Item value="list" startIcon={List}>
          List
        </SegmentedControl.Item>
        <SegmentedControl.Item value="table" startIcon={Table}>
          Table
        </SegmentedControl.Item>
      </SegmentedControl>
      <Button appearance="secondary">Filter</Button>
      <Button appearance="ghost">Sort</Button>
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
          storybook="components-segmentedcontrol--all-variants"
          code={heroCode}
          description="The two appearances at the default size: a secondary track and a ghost one."
          preview={
            <div className="flex flex-col items-center gap-4">
              <ViewMode />
              <ViewMode appearance="ghost" />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="SegmentedControl" registry="segmented-control">
          SegmentedControl picks one of a few options, all visible at once, in a compact strip that
          sits beside a Button. One segment is always selected. Use it to change how the content
          next to it is shown. With room to explain each option, use Radio; with too many to show at
          once, use Select. To move between panels of content, use Tabs.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-icons"
              title="SegmentedControl — Icons"
              subtitle="With a label, or on their own"
            >
              <ExampleCard
                storybook="components-segmentedcontrol--icon-only"
                code={iconsCode}
                description="An icon before each label, or an icon alone. An icon-only segment is square, and its props won’t compile without an aria-label."
                preview={
                  <div className="flex flex-col items-center gap-4">
                    <SegmentedControl aria-label="View mode" defaultValue="grid">
                      <SegmentedControl.Item value="grid" startIcon={LayoutGrid}>
                        Grid
                      </SegmentedControl.Item>
                      <SegmentedControl.Item value="list" startIcon={List}>
                        List
                      </SegmentedControl.Item>
                      <SegmentedControl.Item value="table" startIcon={Table}>
                        Table
                      </SegmentedControl.Item>
                    </SegmentedControl>
                    <SegmentedControl aria-label="View mode" defaultValue="grid">
                      <SegmentedControl.Item
                        value="grid"
                        startIcon={LayoutGrid}
                        aria-label="Grid"
                      />
                      <SegmentedControl.Item value="list" startIcon={List} aria-label="List" />
                      <SegmentedControl.Item value="table" startIcon={Table} aria-label="Table" />
                    </SegmentedControl>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-fill"
              title="SegmentedControl — Fill"
              subtitle="Equal widths in a fixed-width panel"
            >
              <ExampleCard
                storybook="components-segmentedcontrol--fill-layout"
                code={fillCode}
                description="Fill stretches the segments to equal widths across their container. Let it hug everywhere else."
                preview={
                  <div className="w-80">
                    <SegmentedControl aria-label="Range" defaultValue="daily" layout="fill">
                      <SegmentedControl.Item value="daily">Daily</SegmentedControl.Item>
                      <SegmentedControl.Item value="weekly">Weekly</SegmentedControl.Item>
                      <SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
                    </SegmentedControl>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-in-context"
              title="SegmentedControl — In context"
              subtitle="Beside the buttons of a toolbar"
            >
              <ExampleCard
                storybook="components-segmentedcontrol--in-context"
                code={contextCode}
                description="The track uses the same tokens as Button’s secondary and ghost appearances, which is what lets the three sit together."
                preview={<Toolbar />}
              />
            </Example>
            <Example
              id="example-states"
              title="SegmentedControl — States"
              subtitle="One item disabled, and the whole group"
            >
              <ExampleCard
                storybook="components-segmentedcontrol--states"
                code={statesCode}
                description="Disable one segment, or the whole group. Hover and focus are the browser’s: point at a segment or press Tab to see them."
                preview={
                  <div className="flex flex-col items-center gap-4">
                    <ViewMode tableDisabled />
                    <ViewMode disabled />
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
                'Track',
                <>
                  <Code>SegmentedControl</Code>: the bordered strip, in Action/Secondary or
                  Action/Ghost. It takes its height from the segments.
                </>,
              ],
              [
                'Segment',
                <>
                  <Code>SegmentedControl.Item</Code>: one option. Selected, it is a raised card in
                  Background Primary with a semibold label.
                </>,
              ],
              ['Icon', 'An optional icon before the label, or in place of it.'],
              ['Label', 'A word or two, about the same length as the others.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/SegmentedControl/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for a few mutually exclusive options that all fit, sitting beside the content they change.',
            },
            {
              kind: 'do',
              text: 'Keep the labels to a word or two, and about the same length as each other.',
            },
            {
              kind: 'do',
              text: 'Reach for Fill when the strip sits in a fixed-width panel, and let it hug everywhere else.',
            },
            {
              kind: 'dont',
              text: 'Do not use it to switch between panels of content. Tabs navigate; this is an input, and arrowing through it selects as you go.',
            },
            {
              kind: 'dont',
              text: 'Do not put more than about five segments in one strip. Past that the labels shrink and it becomes a Select.',
            },
            {
              kind: 'dont',
              text: 'Do not leave it with nothing selected. A segmented control always has exactly one, which is why it is not a group of toggles.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/** The tokens SegmentedControl paints with, from `SegmentedControl.tsx`. */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'content-primary',
    background: 'action-secondary-background',
    against: 'Content/Primary on the secondary track.',
  },
  {
    part: 'Label, ghost',
    foreground: 'content-primary',
    background: 'action-ghost-background',
    against: 'Content/Primary on the ghost track, which is transparent over the canvas.',
  },
  {
    part: 'Label, hover',
    foreground: 'content-primary',
    background: 'surface-canvas-overlay',
    against: 'Content/Primary on the hover fill, Canvas Overlay, over the canvas.',
  },
  {
    part: 'Selected label',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'Content/Emphasized, semibold, on the selected segment’s Background Primary.',
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring on the canvas.',
    minimum: 3,
  },
]

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            It is a radio group, built on Base UI’s RadioGroup and Radio, so the whole strip is one
            stop in the tab order and selection follows focus.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Moves focus into the group, onto the selected segment, then out of it.'],
              [
                'Arrow keys',
                'Move to the next or previous segment and select it, wrapping at the ends. Left and Up go back, Right and Down go forward. A disabled segment is skipped.',
              ],
              ['Space', 'Selects the focused segment.'],
              ['Home and End', 'Do nothing here. Base UI turns them off for a radio group.'],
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
                  <Code>role="radiogroup"</Code> on the track and <Code>role="radio"</Code> with{' '}
                  <Code>aria-checked</Code> on each segment, from Base UI. Each segment is a real{' '}
                  <Code>{'<button>'}</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  The group takes its <Code>aria-label</Code>: nothing else names it outside a Field
                  or Fieldset. A segment is named by its label, or by its own{' '}
                  <Code>aria-label</Code> when it is icon-only, which the props require.
                </>,
              ],
              [
                'Disabled',
                <>
                  A disabled segment is a natively disabled button, out of the arrow-key order. A
                  disabled group also sets <Code>aria-disabled</Code> on the track.
                </>,
              ],
              [
                'Form value',
                <>
                  Each segment carries a hidden radio input, out of the accessibility tree, which
                  submits the selected value when the group has a <Code>name</Code>.
                </>,
              ],
              [
                'Tooltip',
                'A Tooltip composed onto a segment only describes it. An icon-only segment still needs its aria-label.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1 and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). The
            selected segment is told apart three ways at once: its weight (400 to 600), its color
            (Primary to Emphasized) and its raised card, so it never rests on the card’s contrast
            with the track alone. Disabled segments are exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / SegmentedControl`, built from the Button template: Overview, Properties, Accessibility. */
export function SegmentedControlPage() {
  return (
    <ComponentPage
      title="SegmentedControl"
      source="src/components/SegmentedControl"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <SegmentedControlPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
