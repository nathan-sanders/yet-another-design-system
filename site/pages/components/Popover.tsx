import { useState } from 'react'
import { Filter } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Checkbox } from '../../../src/components/Checkbox'
import { Code } from '../../../src/components/Code'
import { Divider } from '../../../src/components/Divider'
import { Link } from '../../../src/components/Link'
import { Popover } from '../../../src/components/Popover'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { PopoverPlayground } from './PopoverPlayground'
import { POPOVER_DEFAULTS, popoverCode } from './popoverCode'

const heroCode = popoverCode(POPOVER_DEFAULTS)

const confirmCode = `<Popover>
  <Popover.Trigger render={<Button appearance="destructive">Delete project</Button>} />
  <Popover.Popup width={300}>
    <div className="flex items-center justify-between gap-2">
      <Popover.Title>Delete project?</Popover.Title>
      <Popover.Close />
    </div>
    <Popover.Description>
      This permanently deletes the project and all of its data. It cannot be undone.
    </Popover.Description>
    <div className="flex justify-end gap-2">
      <Popover.Close render={<Button appearance="secondary">Cancel</Button>} />
      <Popover.Close render={<Button appearance="destructive">Delete</Button>} />
    </div>
  </Popover.Popup>
</Popover>`

const filterCode = `const [value, setValue] = useState(["active", "drafts"])

<Popover>
  <Popover.Trigger render={<Button appearance="secondary" startIcon={Filter}>Filter</Button>} />
  <Popover.Popup width={240}>
    <Popover.Title>Filter by status</Popover.Title>
    <Divider />
    <Checkbox.Group value={value} onValueChange={setValue} aria-label="Status">
      <Checkbox name="active" label="Active" />
      <Checkbox name="archived" label="Archived" />
      <Checkbox name="drafts" label="Drafts" />
      <Checkbox name="shared" label="Shared with me" />
    </Checkbox.Group>
    <Divider />
    <div className="flex justify-end gap-2">
      <Button appearance="secondary" onClick={() => setValue([])}>Reset</Button>
      <Popover.Close render={<Button>Apply</Button>} />
    </div>
  </Popover.Popup>
</Popover>`

const triggersCode = `<Popover>
  <Popover.Trigger render={<Button appearance="secondary">Cat picture</Button>} />
  <Popover.Popup label="Cat picture">
    <div className="aspect-4/5 w-full rounded-md bg-surface-background-subtle" />
  </Popover.Popup>
</Popover>
<Popover>
  <Popover.Trigger nativeButton={false} render={<Link>Another cat picture</Link>} />
  <Popover.Popup label="Another cat picture">
    <div className="aspect-4/5 w-full rounded-md bg-surface-background-subtle" />
  </Popover.Popup>
</Popover>`

/** The Filter panel story, with its own state. */
function FilterPanel() {
  const [value, setValue] = useState<string[]>(['active', 'drafts'])

  return (
    <Popover>
      <Popover.Trigger
        render={
          <Button appearance="secondary" startIcon={Filter}>
            Filter
          </Button>
        }
      />
      <Popover.Popup width={240}>
        <Popover.Title>Filter by status</Popover.Title>
        <Divider />
        <Checkbox.Group value={value} onValueChange={setValue} aria-label="Status">
          <Checkbox name="active" label="Active" />
          <Checkbox name="archived" label="Archived" />
          <Checkbox name="drafts" label="Drafts" />
          <Checkbox name="shared" label="Shared with me" />
        </Checkbox.Group>
        <Divider />
        <div className="flex justify-end gap-2">
          <Button appearance="secondary" onClick={() => setValue([])}>
            Reset
          </Button>
          <Popover.Close render={<Button>Apply</Button>} />
        </div>
      </Popover.Popup>
    </Popover>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-popover--playground"
          code={heroCode}
          description="A titled panel under its trigger: a header row the caller composes, a description, and two Close buttons that act and dismiss."
          preview={
            <Popover>
              <Popover.Trigger render={<Button appearance="secondary">Share file</Button>} />
              <Popover.Popup>
                <div className="flex items-center justify-between gap-2">
                  <Popover.Title>Share this file</Popover.Title>
                  <Popover.Close />
                </div>
                <Popover.Description>
                  Anyone with the link can view it. You can revoke access at any time.
                </Popover.Description>
                <div className="flex justify-end gap-2">
                  <Popover.Close render={<Button appearance="secondary">Cancel</Button>} />
                  <Popover.Close render={<Button>Copy link</Button>} />
                </div>
              </Popover.Popup>
            </Popover>
          }
        />,
        <ComponentUsage key="usage" name="Popover" registry="popover">
          Popover is a panel of content anchored to the button or link that opened it: a filter, a
          detail, a short confirm. It is a non-modal dialog, so the page stays usable while it is
          open. For a short label on hover, use Tooltip; for a list of actions, use Menu; for a form
          of any weight, or content long enough to scroll, use Dialog.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-confirm"
              title="Popover — Confirm"
              subtitle="A short confirm beside the action"
            >
              <ExampleCard
                storybook="components-popover--confirm-action"
                code={confirmCode}
                description={
                  <>
                    The Title names the dialog. Both buttons are <Code>Popover.Close</Code> with{' '}
                    <Code>render</Code>, so either one acts and dismisses the panel.
                  </>
                }
                preview={
                  <Popover>
                    <Popover.Trigger
                      render={<Button appearance="destructive">Delete project</Button>}
                    />
                    <Popover.Popup width={300}>
                      <div className="flex items-center justify-between gap-2">
                        <Popover.Title>Delete project?</Popover.Title>
                        <Popover.Close />
                      </div>
                      <Popover.Description>
                        This permanently deletes the project and all of its data. It cannot be
                        undone.
                      </Popover.Description>
                      <div className="flex justify-end gap-2">
                        <Popover.Close render={<Button appearance="secondary">Cancel</Button>} />
                        <Popover.Close render={<Button appearance="destructive">Delete</Button>} />
                      </div>
                    </Popover.Popup>
                  </Popover>
                }
              />
            </Example>
            <Example
              id="example-filter"
              title="Popover — Filter panel"
              subtitle="A few controls anchored to their button"
            >
              <ExampleCard
                storybook="components-popover--filter-panel"
                code={filterCode}
                description={
                  <>
                    Opening it leaves focus on the trigger, and Tab walks into the panel from there.
                    Narrower than the default through <Code>width</Code>.
                  </>
                }
                preview={<FilterPanel />}
              />
            </Example>
            <Example id="example-triggers" title="Popover — Triggers" subtitle="A Button or a Link">
              <ExampleCard
                storybook="components-popover--triggers"
                code={triggersCode}
                description={
                  <>
                    A panel with no Title takes its name from <Code>label</Code>. A Link trigger
                    needs <Code>nativeButton={'{false}'}</Code>, or it renders an anchor with no{' '}
                    <Code>href</Code> that the keyboard can’t reach.
                  </>
                }
                preview={
                  <>
                    <Popover>
                      <Popover.Trigger
                        render={<Button appearance="secondary">Cat picture</Button>}
                      />
                      <Popover.Popup label="Cat picture">
                        <div className="aspect-4/5 w-full rounded-md bg-surface-background-subtle" />
                      </Popover.Popup>
                    </Popover>
                    <Popover>
                      <Popover.Trigger
                        nativeButton={false}
                        render={<Link>Another cat picture</Link>}
                      />
                      <Popover.Popup label="Another cat picture">
                        <div className="aspect-4/5 w-full rounded-md bg-surface-background-subtle" />
                      </Popover.Popup>
                    </Popover>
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
                'Trigger',
                <>
                  <Code>Popover.Trigger</Code> with <Code>render</Code>, so your own Button or Link
                  becomes the trigger.
                </>,
              ],
              [
                'Panel',
                'Background Primary, a 1px border and the medium shadow, 324px wide and 12px in, its children 8px apart. It opens 8px below the trigger, left edges flush.',
              ],
              ['Header row', 'Not a part: a flex row you compose, the Title beside a Close.'],
              ['Title', 'Semibold, in the 14px body size. Names the dialog.'],
              ['Description', 'Body text in Content Subtle. Describes the dialog.'],
              [
                'Close',
                'A ghost × button by default, or any button through render, such as Cancel.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            The Properties tab drives <Code>Popover</Code> and <Code>Popover.Popup</Code>. The other
            parts take these.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'Props']}
            first={180}
            rows={[
              [
                'Popover.Trigger',
                <>
                  <Code>render</Code>: your Button or Link. A Link needs{' '}
                  <Code>nativeButton={'{false}'}</Code> as well.
                </>,
              ],
              [
                'Popover.Title',
                <>
                  <Code>headingLevel</Code>: 2 to 6, which heading it renders. Defaults to 2; pick
                  the level that fits the page’s outline.
                </>,
              ],
              ['Popover.Description', 'Children only.'],
              [
                'Popover.Close',
                <>
                  <Code>label</Code>: the × button’s accessible name, Close by default.{' '}
                  <Code>render</Code> replaces the × with your own button, and then{' '}
                  <Code>label</Code> is ignored.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Popover/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Give every popover a title. It is a dialog, and a dialog with no name has nothing to announce itself as.',
            },
            {
              kind: 'do',
              text: 'Use it for a small amount of content anchored to what was clicked: a filter, a detail, a short confirm.',
            },
            {
              kind: 'do',
              text: 'Compose the header at the call site. A title beside a close button is a row, not a part of the component.',
            },
            {
              kind: 'dont',
              text: 'Do not put a form of any weight in a popover. If it is heavy, it wants a Dialog.',
            },
            {
              kind: 'dont',
              text: 'Do not design for content that scrolls. The scroll is a floor that keeps a panel on screen, not a feature; anything longer should have been a Dialog.',
            },
            {
              kind: 'dont',
              text: 'Do not open one on hover, and do not nest one inside another. A dialog you get to by pointing is a bad contract.',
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
            A popover is non-modal by default: opening it leaves focus on the trigger, and the panel
            sits next in the tab order.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Enter or Space', 'On the trigger, opens or closes the panel.'],
              [
                'Tab',
                <>
                  From the trigger, moves into the panel. Tabbing out of the panel closes it. With{' '}
                  <Code>modal</Code> on and a <Code>Popover.Close</Code> inside, focus stays in the
                  panel instead.
                </>,
              ],
              ['Escape', 'Closes the panel and returns focus to the trigger.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The dialog semantics come from Base UI. The name has to come from you: a Title, or{' '}
            <Code>label</Code> when there is none.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            rows={[
              [
                'Trigger',
                <>
                  <Code>aria-haspopup="dialog"</Code>, <Code>aria-expanded</Code> and{' '}
                  <Code>aria-controls</Code> pointing at the panel.
                </>,
              ],
              [
                'Panel',
                <>
                  <Code>role="dialog"</Code>, named by the Title through{' '}
                  <Code>aria-labelledby</Code>, or by <Code>label</Code> as <Code>aria-label</Code>.
                  With neither, it has no name, which axe fails.
                </>,
              ],
              [
                'Description',
                <>
                  Read after the name, through <Code>aria-describedby</Code>.
                </>,
              ],
              [
                'Title',
                <>
                  A real heading, <Code>h2</Code> unless <Code>headingLevel</Code> says otherwise.
                </>,
              ],
              [
                'Close',
                <>
                  The × is a button named Close, or whatever <Code>label</Code> says.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3); the × icon and the focus ring 3:1
            (1.4.11). The panel’s border only edges the surface, and the controls you put inside
            carry their own.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Title',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'Title and body text on the panel.',
              },
              {
                part: 'Description',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'Description on the panel.',
              },
              {
                part: 'Close',
                foreground: 'action-ghost-foreground',
                background: 'surface-background-primary',
                against: 'The ghost × on the panel.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-background-primary',
                against: 'Outer ring on the panel, round a control inside it.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Popover's page, written in code from the component page template. */
export function PopoverPage() {
  return (
    <ComponentPage
      title="Popover"
      source="src/components/Popover"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <PopoverPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
