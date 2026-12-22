import { useState } from 'react'
import { Info, Pencil } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { ChatComposer } from '../../../src/components/Chat'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Input } from '../../../src/components/Input'
import { Panel } from '../../../src/components/Panel'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { DetailsBody, PanelPlayground, PreviewShell } from './PanelPlayground'
import { PANEL_DEFAULTS, panelCode } from './panelCode'

const heroCode = panelCode(PANEL_DEFAULTS)
const resizableCode = panelCode({ ...PANEL_DEFAULTS, resizable: true })

const NOTES = [
  'Pulled the August numbers into the summary.',
  'Engagement chart still uses the old date range.',
  'Legal signed off on the customer quotes.',
  'Swap the cover image before Friday.',
  'Priya is taking over as owner next week.',
  'Add a line on the paid campaign.',
]

const footerCode = `<Panel aria-label="Notes" open={open} onOpenChange={setOpen}>
  <Panel.Header icon={Info}>Notes</Panel.Header>
  <Panel.Body className="flex flex-col gap-4">
    {notes.map((note) => (
      <Text key={note} color="subtle">{note}</Text>
    ))}
    <Button appearance="ghost">Load earlier notes</Button>
  </Panel.Body>
  <Panel.Footer>
    <ChatComposer aria-label="Leave a note" placeholder="Leave a note for your team" />
  </Panel.Footer>
</Panel>`

const stackedCode = `<Panel aria-label="Details" open={open} onOpenChange={setOpen}>
  <Panel.Header icon={Info}>Details</Panel.Header>
  <Panel.Body className="flex flex-col gap-4">
    <Field label="Owner">
      <Input value="Nathan Sanders" readOnly />
    </Field>
    <div className="flex justify-end">
      <Button appearance="secondary" startIcon={Pencil} onClick={() => setEditing(true)}>
        Edit owner
      </Button>
    </div>
    <Panel aria-label="Edit owner" open={editing} onOpenChange={setEditing}>
      <Panel.Header icon={Pencil}>Edit owner</Panel.Header>
      <Panel.Body className="flex flex-col gap-4">
        <Field label="Owner">
          <Input defaultValue="Priya Natarajan" />
        </Field>
        <div className="flex justify-end gap-2">
          <Button appearance="secondary" onClick={() => setEditing(false)}>
            Cancel
          </Button>
          <Button onClick={() => setEditing(false)}>Save</Button>
        </div>
      </Panel.Body>
    </Panel>
  </Panel.Body>
</Panel>`

/** The playground's panel on its own state, closed to start. */
function DetailsDemo({ resizable = false }: { resizable?: boolean }) {
  const [open, setOpen] = useState(false)
  // A panel is a landmark, and each one open on this page needs its own name.
  const label = resizable ? 'Resizable details' : 'Details'
  return (
    <PreviewShell label={label} open={open} onOpenChange={setOpen}>
      <Panel aria-label={label} open={open} onOpenChange={setOpen} resizable={resizable}>
        <Panel.Header icon={Info}>Details</Panel.Header>
        <DetailsBody />
      </Panel>
    </PreviewShell>
  )
}

/** The stories' `With footer`: a thread that scrolls over a composer that stays. */
function FooterDemo() {
  const [open, setOpen] = useState(false)
  return (
    <PreviewShell label="Notes" open={open} onOpenChange={setOpen}>
      <Panel aria-label="Notes" open={open} onOpenChange={setOpen}>
        <Panel.Header icon={Info}>Notes</Panel.Header>
        <Panel.Body className="flex flex-col gap-4">
          {NOTES.map((note) => (
            <Text key={note} color="subtle">
              {note}
            </Text>
          ))}
          <Button appearance="ghost">Load earlier notes</Button>
        </Panel.Body>
        <Panel.Footer>
          <ChatComposer aria-label="Leave a note" placeholder="Leave a note for your team" />
        </Panel.Footer>
      </Panel>
    </PreviewShell>
  )
}

/** Two levels of the stories' `Stacked`: Details, and Edit owner opened from its body. */
function StackDemo() {
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  return (
    <PreviewShell label="Stacked details" open={open} onOpenChange={setOpen}>
      <Panel aria-label="Stacked details" open={open} onOpenChange={setOpen}>
        <Panel.Header icon={Info}>Details</Panel.Header>
        <Panel.Body className="flex flex-col gap-4">
          <Field label="Owner">
            <Input value="Nathan Sanders" readOnly />
          </Field>
          <div className="flex justify-end">
            <Button appearance="secondary" startIcon={Pencil} onClick={() => setEditing(true)}>
              Edit owner
            </Button>
          </div>
          <Panel aria-label="Edit owner" open={editing} onOpenChange={setEditing}>
            <Panel.Header icon={Pencil}>Edit owner</Panel.Header>
            <Panel.Body className="flex flex-col gap-4">
              <Field label="Owner">
                <Input defaultValue="Priya Natarajan" />
              </Field>
              <div className="flex justify-end gap-2">
                <Button appearance="secondary" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setEditing(false)}>Save</Button>
              </div>
            </Panel.Body>
          </Panel>
        </Panel.Body>
      </Panel>
    </PreviewShell>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          previewPadding={8}
          storybook="components-panel--playground"
          code={heroCode}
          description="The page’s Details button opens the panel, which slides in from the right and pushes the page over. Closed, it is not in the page at all."
          preview={<DetailsDemo />}
        />,
        <ComponentUsage key="usage" name="Panel" registry="panel">
          Panel is a region beside the page that pushes the page over to make room: a details pane,
          a chat, an inspector. Nothing is blocked, so the user works in either and moves between
          them. Use it inside an AppShell, written beside the page. If the page should wait until
          the user is done, use Drawer, which slides over the page behind a scrim.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>
            Common configurations. Each sits beside the page in an AppShell, as the Properties tab
            shows in full; the code is the panel.
          </Text>
          <div className="flex flex-col gap-8">
            <Example id="example-resizable" title="Panel — Resizable" subtitle="Drag the seam">
              <ExampleCard
                previewPadding={8}
                storybook="components-panel--resizable"
                code={resizableCode}
                description={
                  <>
                    <Code>resizable</Code> puts a handle in the gap between the page and the panel.
                    Drag it, or focus it and use the arrow keys: 8px a step, 40 with Shift, from 320
                    to 640.
                  </>
                }
                preview={<DetailsDemo resizable />}
              />
            </Example>
            <Example id="example-footer" title="Panel — Footer" subtitle="Pinned under the body">
              <ExampleCard
                previewPadding={8}
                storybook="components-panel--with-footer"
                code={footerCode}
                description={
                  <>
                    <Code>Panel.Footer</Code> stays put while <Code>Panel.Body</Code> scrolls above
                    it: the composer under a chat, the actions under a form.
                  </>
                }
                preview={<FooterDemo />}
              />
            </Example>
            <Example id="example-stacked" title="Panel — Stacked" subtitle="A panel inside a panel">
              <ExampleCard
                previewPadding={8}
                storybook="components-panel--stacked"
                code={stackedCode}
                description="A Panel written inside another one's body slides in over it. The one behind steps 12px toward the page and in at each end, its content fades and is skipped by Tab, and the page moves over by the same 12. A click on the edge that peeks out goes back."
                preview={<StackDemo />}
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
                'Panel',
                <>
                  An <Code>{'<aside>'}</Code> beside the page, 384 wide and the page’s full height.
                  Below 768px it goes under the page, full width and 320 tall.
                </>,
              ],
              [
                'Card',
                'Background Primary inside a 1px Surface/Border, rounded to the container corner. A low shadow when floating.',
              ],
              [
                'Panel.Header',
                'The title row, 56 tall to line up with the top bar: an optional icon, the title as a heading, actions, and a ×.',
              ],
              ['Panel.Body', 'The scroll region, padded 16. The header stays put above it.'],
              ['Panel.Footer', 'Pinned under the body, 16 in from the card. Optional.'],
              [
                'Panel.Close',
                <>
                  A ghost × by default; <Code>render</Code> replaces it with a button of your own.
                </>,
              ],
              [
                'Resize handle',
                <>
                  With <Code>resizable</Code>, an 8px strip on the seam. A pill shows on hover and
                  focus.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Panel/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Reach for a Panel when the user works in it <em>and</em> the page at the same time
                  — details beside a list, a chat beside a document. If the page should wait, it is
                  a Drawer.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Write it after the Page for <Code>side="right"</Code>, before it for{' '}
                  <Code>side="left"</Code>: where it is in the DOM is where it lands, on a desktop
                  and on a phone.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Give the shell a <Code>MobileNav</Code> when the app has a phone layout; the panel
                  stacks under the page and above the bar on its own.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Give it an <Code>aria-label</Code> that says what it holds — it names the landmark
                  and the resize handle.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Open a follow-up step as a Panel written inside the first one; it stacks over its parent, 12px in, and the page moves over by the same 12. The edge that peeks out is a way back.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not put a second scrolling region inside <Code>Panel.Body</Code>; the body is
                  the scroll region.
                </>
              ),
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not open it with <Code>defaultOpen</Code> and expect focus to move; a panel
                  that starts open takes nothing from the page.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Do not write your own breakpoint around it; the shell owns the one line.',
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
            A panel is non-modal: there is no focus trap, and Tab moves between the page and the
            panel in DOM order. Focus goes in when it opens and comes back when it closes.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Opening it',
                <>
                  Focus moves to the panel itself, or to <Code>initialFocus</Code>. A panel that
                  starts open with <Code>defaultOpen</Code> takes no focus.
                </>,
              ],
              [
                'Escape',
                'From inside the panel, closes it. In a stack, closes only the front panel. Escape on the page does nothing.',
              ],
              [
                'Closing it',
                <>
                  If focus was inside, it returns to what had it when the panel opened, or to{' '}
                  <Code>finalFocus</Code> when that is gone. Closing a panel you were not in moves
                  nothing.
                </>,
              ],
              [
                'Left and right arrows',
                'On the resize handle, 8px a step. The arrow moves the seam, so Left widens a right panel.',
              ],
              ['Shift and an arrow', 'On the resize handle, 40px a step.'],
              ['Home and End', 'On the resize handle, the narrowest (320) and widest (640).'],
              [
                'Up and down arrows',
                'Below 768px, where the handle is horizontal, the same steps for the height.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            first={140}
            rows={[
              [
                'Role',
                <>
                  An <Code>{'<aside>'}</Code>, a complementary landmark beside the page’s{' '}
                  <Code>{'<main>'}</Code>. It takes focus by script only (<Code>tabIndex=-1</Code>),
                  so opening it announces it, as in “Details, complementary”.
                </>,
              ],
              [
                'Name',
                <>
                  The required <Code>aria-label</Code>. The title in <Code>Panel.Header</Code> is a
                  heading, level 2 unless <Code>headingLevel</Code> says otherwise.
                </>,
              ],
              [
                'Resize handle',
                <>
                  <Code>role="separator"</Code>, named “Resize” and the panel’s label, with its
                  value, range and “384 pixels” as text.
                </>,
              ],
              [
                'Stacks',
                <>
                  The content of a covered panel is <Code>inert</Code>, so it is skipped until the
                  panel in front closes.
                </>,
              ],
              ['Close', 'The × is a ghost Button named “Close”.'],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. Text needs 4.5:1, and the handle and focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and
            1.4.11). The controls inside keep their own figures.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Title',
                foreground: 'content-emphasized',
                background: 'surface-background-primary',
                against: 'Panel.Header’s title on the card’s Background Primary.',
              },
              {
                part: 'Body text',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'Content/Primary, the card’s own text color, on Background Primary.',
              },
              {
                part: 'Resize pill',
                foreground: 'surface-border-emphasized',
                background: 'surface-canvas',
                against: 'The handle’s pill, shown on hover and focus, on the Canvas in the gap.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-canvas',
                against: 'Outer ring round the focused handle, on the Canvas in the gap.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Panel's page, written in code from the component page template. */
export function PanelPage() {
  return (
    <ComponentPage
      title="Panel"
      source="src/components/Panel"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <PanelPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
