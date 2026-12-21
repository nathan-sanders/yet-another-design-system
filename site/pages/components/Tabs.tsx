import { Activity, Inbox, LayoutGrid, Send, Settings } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import { Tabs } from '../../../src/components/Tabs'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { TabsPlayground, TabsPreview } from './TabsPlayground'
import { TABS_DEFAULTS, tabsCode } from './tabsCode'

const SIZES = ['small', 'default', 'large'] as const

const sizesCode = `<Tabs size="small" defaultValue="overview">
  <Tabs.List aria-label="Project sections">
    <Tabs.Tab value="overview">Overview</Tabs.Tab>
    <Tabs.Tab value="activity">Activity</Tabs.Tab>
    <Tabs.Tab value="settings">Settings</Tabs.Tab>
  </Tabs.List>
</Tabs>
{/* The same strip at the default size, then size="large". */}`

const endSlotCode = `<Tabs defaultValue="inbox">
  <Tabs.List aria-label="Mailboxes">
    <Tabs.Tab value="inbox" startIcon={Inbox} endSlot={<Badge color="red">5</Badge>}>
      Inbox
    </Tabs.Tab>
    <Tabs.Tab value="sent" startIcon={Send}>
      Sent
    </Tabs.Tab>
    <Tabs.Tab value="drafts" endSlot={<Badge>2</Badge>}>
      Drafts
    </Tabs.Tab>
  </Tabs.List>
</Tabs>`

const iconOnlyCode = `<Tabs defaultValue="overview">
  <Tabs.List aria-label="Project sections">
    <Tabs.Tab value="overview" startIcon={LayoutGrid} aria-label="Overview" />
    <Tabs.Tab value="activity" startIcon={Activity} aria-label="Activity" />
    <Tabs.Tab value="settings" startIcon={Settings} aria-label="Settings" />
  </Tabs.List>
</Tabs>`

const fillCode = `<Tabs layout="fill" defaultValue="daily">
  <Tabs.List aria-label="Range">
    <Tabs.Tab value="daily">Daily</Tabs.Tab>
    <Tabs.Tab value="weekly">Weekly</Tabs.Tab>
    <Tabs.Tab value="monthly">Monthly</Tabs.Tab>
  </Tabs.List>
</Tabs>`

/** The three tabs most examples share, as the stories write them. */
function ProjectTabs({ label }: { label: string }) {
  return (
    <Tabs.List aria-label={label}>
      <Tabs.Tab value="overview">Overview</Tabs.Tab>
      <Tabs.Tab value="activity">Activity</Tabs.Tab>
      <Tabs.Tab value="settings">Settings</Tabs.Tab>
    </Tabs.List>
  )
}

function RangeTabs({ layout }: { layout: 'hug' | 'fill' }) {
  return (
    <Tabs layout={layout} defaultValue="daily">
      <Tabs.List aria-label={`Range, ${layout}`}>
        <Tabs.Tab value="daily">Daily</Tabs.Tab>
        <Tabs.Tab value="weekly">Weekly</Tabs.Tab>
        <Tabs.Tab value="monthly">Monthly</Tabs.Tab>
      </Tabs.List>
    </Tabs>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-tabs--playground"
          code={tabsCode(TABS_DEFAULTS)}
          description="Three tabs and their panels at the default size. Arrow keys move between the tabs; Enter or Space opens one."
          preview={<TabsPreview values={TABS_DEFAULTS} />}
        />,
        <ComponentUsage key="usage" name="Tabs" registry="tabs">
          Tabs switch between panels of related content on one page, one panel at a time. Use them
          for views of the same thing that someone moves between and comes back to, like a project’s
          overview, activity and settings. For moving between pages, use Nav. For picking a value in
          a form, use SegmentedControl, which is an input and always has one option checked.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-sizes" title="Tabs — Sizes" subtitle="Small, default and large">
              <ExampleCard
                storybook="components-tabs--all-variants"
                code={sizesCode}
                description="24, 32 and 40px tall, Button’s scale, so a strip lines up with a Button of the same size beside it."
                preview={
                  <div className="flex w-full max-w-120 flex-col gap-6">
                    {SIZES.map((size) => (
                      <div key={size} className="flex flex-col gap-2">
                        <Text render={<span />} size="sm" color="subtle" className="capitalize">
                          {size}
                        </Text>
                        <Tabs size={size} defaultValue="overview">
                          <ProjectTabs label={`Project sections, ${size}`} />
                        </Tabs>
                      </div>
                    ))}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-end-slot"
              title="Tabs — Icons and counts"
              subtitle="A start icon, and a count in the end slot"
            >
              <ExampleCard
                storybook="components-tabs--with-end-slot"
                code={endSlotCode}
                description={
                  <>
                    <Code>startIcon</Code> takes a Lucide icon; <Code>endSlot</Code> takes any node,
                    because what usually goes there is a count Badge. The count keeps the label
                    short.
                  </>
                }
                preview={
                  <div className="w-full max-w-120">
                    <Tabs defaultValue="inbox">
                      <Tabs.List aria-label="Mailboxes">
                        <Tabs.Tab
                          value="inbox"
                          startIcon={Inbox}
                          endSlot={<Badge color="red">5</Badge>}
                        >
                          Inbox
                        </Tabs.Tab>
                        <Tabs.Tab value="sent" startIcon={Send}>
                          Sent
                        </Tabs.Tab>
                        <Tabs.Tab value="drafts" endSlot={<Badge>2</Badge>}>
                          Drafts
                        </Tabs.Tab>
                      </Tabs.List>
                    </Tabs>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-icon-only"
              title="Tabs — Icon only"
              subtitle="An icon and no label, named by aria-label"
            >
              <ExampleCard
                storybook="components-tabs--icon-only"
                code={iconOnlyCode}
                description={
                  <>
                    With no label each tab is a square at its size. <Code>aria-label</Code> is what
                    names it, and a tab without one will not compile.
                  </>
                }
                preview={
                  <div className="w-full max-w-120">
                    <Tabs defaultValue="overview">
                      <Tabs.List aria-label="Project sections">
                        <Tabs.Tab value="overview" startIcon={LayoutGrid} aria-label="Overview" />
                        <Tabs.Tab value="activity" startIcon={Activity} aria-label="Activity" />
                        <Tabs.Tab value="settings" startIcon={Settings} aria-label="Settings" />
                      </Tabs.List>
                    </Tabs>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-fill"
              title="Tabs — Fill"
              subtitle="Equal widths across the container"
            >
              <ExampleCard
                storybook="components-tabs--fill-layout"
                code={fillCode}
                description={
                  <>
                    <Code>layout="fill"</Code> stretches the tabs to equal widths, for a panel or a
                    sidebar. Below it, the default <Code>hug</Code> in the same 320px column: the
                    rule runs the full width under both.
                  </>
                }
                preview={
                  <div className="flex w-80 flex-col gap-8">
                    <RangeTabs layout="fill" />
                    <RangeTabs layout="hug" />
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
            first={140}
            rows={[
              [
                'Tabs',
                <>
                  The root. Holds the selected value, and sets <Code>size</Code> and{' '}
                  <Code>layout</Code> once for every part inside it.
                </>,
              ],
              [
                'Tabs.List',
                'The strip: the tabs in a row, the 1px rule under them and the indicator. Named by its aria-label.',
              ],
              [
                'Tabs.Tab',
                'One tab: an optional start icon, the label and an optional end slot. The label is drawn at the selected weight too, out of sight, so selecting a tab never changes its width.',
              ],
              [
                'Indicator',
                'The 2px underline on the selected tab, which slides to the next one. Tabs.List draws it.',
              ],
              [
                'Tabs.Panel',
                'The content for one tab, matched by value. Only the selected panel is mounted, unless keepMounted is set.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Tabs/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use tabs for panels of related content somebody moves between and comes back to.',
            },
            {
              kind: 'do',
              text: 'Keep the labels short and at one level. Every panel a tab strip switches between belongs to the same page.',
            },
            {
              kind: 'do',
              text: 'Put a count or a status in the end slot rather than crowding the label with it.',
            },
            {
              kind: 'dont',
              text: 'Do not use tabs to navigate between pages. This is a tab strip; a set of page links is a nav, and it announces differently.',
            },
            {
              kind: 'dont',
              text: 'Do not put so many tabs in a strip that it has to scroll. That is a Select, or a page that wants splitting.',
            },
            {
              kind: 'dont',
              text: 'Do not hide something essential behind a tab nobody has a reason to open.',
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
            Base UI’s tabs pattern. The strip is one stop in the tab order, and the arrow keys move
            inside it. Moving focus does not change the panel: Enter or Space does.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Moves focus to the selected tab, then on into its panel, which takes focus too.',
              ],
              [
                'Left and right arrows',
                'Move focus to the previous or next tab, wrapping at the ends. A disabled tab is still reached.',
              ],
              ['Home and End', 'Move focus to the first or last tab.'],
              [
                'Enter or Space',
                <>
                  Selects the focused tab and shows its panel. With <Code>activateOnFocus</Code> on
                  Tabs.List, the arrow keys select as they move.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>Base UI supplies the roles and the wiring between each tab and its panel.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={140}
            rows={[
              [
                'Strip',
                <>
                  <Code>role="tablist"</Code>, named by Tabs.List’s <Code>aria-label</Code>.
                </>,
              ],
              [
                'Tab',
                <>
                  <Code>role="tab"</Code>, with <Code>aria-selected</Code> on the selected one and{' '}
                  <Code>aria-controls</Code> pointing at its panel. Its name is the label and any
                  end slot text, so a count is read out with it. The bold copy of the label is
                  hidden, so the label is read once.
                </>,
              ],
              [
                'Icon-only tab',
                <>
                  Named by <Code>aria-label</Code>, which its props require.
                </>,
              ],
              [
                'Disabled tab',
                <>
                  <Code>aria-disabled="true"</Code> rather than the native attribute, so it is still
                  reached and announced as unavailable.
                </>,
              ],
              [
                'Panel',
                <>
                  <Code>role="tabpanel"</Code>, labeled by its tab. The indicator is presentational
                  and not announced.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens each part paints with, in both themes, at this page’s
            neutral ramp and primary theme. Text needs 4.5:1, and the indicator and focus ring 3:1
            (WCAG 2.2 AA, 1.4.3 and 1.4.11). A disabled tab is exempt.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Label',
                foreground: 'content-primary',
                background: 'surface-canvas',
                against: 'An unselected tab’s label on Canvas.',
              },
              {
                part: 'Selected label',
                foreground: 'content-emphasized',
                background: 'surface-canvas',
                against: 'The selected tab’s label on Canvas.',
              },
              {
                part: 'Hover',
                foreground: 'content-primary',
                background: 'surface-canvas-overlay',
                against: 'The label on the hover wash, laid over Canvas.',
              },
              {
                part: 'Indicator',
                foreground: 'surface-border-emphasized',
                background: 'surface-canvas',
                against: 'The underline that marks the selected tab, on Canvas.',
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

/** `Components / Tabs`: Overview, Properties and Accessibility, from the record and the stories. */
export function TabsPage() {
  return (
    <ComponentPage
      title="Tabs"
      source="src/components/Tabs"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TabsPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
