import { useState } from 'react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Toast, type ToastAddOptions } from '../../../src/components/Toast'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ToastPlayground } from './ToastPlayground'

const heroCode = `<Toast title="Message sent" description="Sarah Chen will be notified." />
<Toast
  type="success"
  title="Changes saved"
  description="Version 3.2.0 is live in production."
/>
<Toast
  type="danger"
  title="Upload failed"
  description="The file was larger than 25 MB."
/>`

const undoCode = `function DeleteButton({ item, onRestore }) {
  const toast = Toast.useToast()
  return (
    <Button
      appearance="secondary"
      onClick={() =>
        toast.add({
          title: "Item deleted",
          description: item,
          action: { label: "Undo", onClick: onRestore },
        })
      }
    >
      Delete
    </Button>
  )
}

<Toast.Provider>
  <DeleteButton item="Q3 report" onRestore={restore} />
  <Toast.Viewport />
</Toast.Provider>`

const dangerCode = `toast.add({
  type: "danger",
  title: "Payment failed",
  description: "This one waits for you.",
  action: { label: "Retry" },
})`

const inlineCode = `<Toast
  type="success"
  title="Changes saved"
  description="Version 3.2.0 is live in production."
  action={<Button appearance="overlay" size="small">Undo</Button>}
  onDismiss={() => setOpen(false)}
/>`

/** A button that adds one toast to its own stack. */
function Fire({ label, options }: { label: string; options: ToastAddOptions }) {
  const toast = Toast.useToast()
  return (
    <Button appearance="secondary" onClick={() => toast.add(options)}>
      {label}
    </Button>
  )
}

/** The UndoInContext story: delete a document, and the toast can bring it back. */
function UndoDemo() {
  const [items, setItems] = useState(['Q3 report', 'Design review notes', 'Budget draft'])
  const toast = Toast.useToast()

  function remove(item: string) {
    setItems((current) => current.filter((entry) => entry !== item))
    toast.add({
      title: 'Item deleted',
      description: item,
      action: { label: 'Undo', onClick: () => setItems((current) => [...current, item]) },
    })
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-2 rounded-container-outer border border-surface-border bg-surface-background-primary p-4">
      <Text weight="semibold" color="emphasized">
        Documents
      </Text>
      {items.length === 0 && <Text color="subtle">Everything here has been deleted.</Text>}
      {items.map((item) => (
        <div key={item} className="flex items-center justify-between gap-4">
          <Text render={<span />}>{item}</Text>
          <Button appearance="secondary" size="small" onClick={() => remove(item)}>
            Delete
          </Button>
        </div>
      ))}
    </div>
  )
}

function InlineDemo() {
  const [open, setOpen] = useState(true)
  return open ? (
    <div className="w-full max-w-100">
      <Toast
        type="success"
        title="Changes saved"
        description="Version 3.2.0 is live in production."
        action={
          <Button appearance="overlay" size="small">
            Undo
          </Button>
        }
        onDismiss={() => setOpen(false)}
      />
    </div>
  ) : (
    <Button appearance="secondary" size="small" onClick={() => setOpen(true)}>
      Bring it back
    </Button>
  )
}

const CONTRAST: ContrastPair[] = [
  {
    part: 'Default',
    foreground: 'decorative-neutral-foreground',
    background: 'decorative-neutral-background',
    against: 'Title and description on the neutral card.',
  },
  {
    part: 'Success',
    foreground: 'feedback-success-foreground',
    background: 'feedback-success-background',
    against: 'Title and description on the background.',
  },
  {
    part: 'Danger',
    foreground: 'feedback-danger-foreground',
    background: 'feedback-danger-background',
    against: 'Title and description on the background.',
  },
  {
    part: 'Overlay button',
    foreground: 'action-overlay-foreground',
    background: 'action-overlay-background',
    against:
      'Action label and dismiss glyph on the button’s translucent wash, laid over the canvas.',
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'focus-focus-inner-border',
    against: 'Outer ring on the 2px gap inside it, which goes everywhere the ring does.',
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
          storybook="components-toast--all-types"
          code={heroCode}
          description="The three types, drawn inline. In an app they arrive in a stack in a corner of the window and leave on their own."
          preview={
            <div className="flex w-full max-w-100 flex-col gap-3">
              <Toast title="Message sent" description="Sarah Chen will be notified." />
              <Toast
                type="success"
                title="Changes saved"
                description="Version 3.2.0 is live in production."
              />
              <Toast
                type="danger"
                title="Upload failed"
                description="The file was larger than 25 MB."
              />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Toast" registry="toast">
          Toast confirms that something happened, then leaves. Render <Code>Toast.Provider</Code>{' '}
          and <Code>Toast.Viewport</Code> once at the root, and call{' '}
          <Code>Toast.useToast().add()</Code> from anywhere inside. For a message about the page
          that has to stay, or an error that blocks the reader, use Banner.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>
            Common configurations, with the code behind each one. The first two add real toasts to
            the bottom-right of the window.
          </Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-undo"
              title="Toast — Undo"
              subtitle="Something reversible, taken back from the toast"
            >
              <ExampleCard
                storybook="components-toast--undo-in-context"
                code={undoCode}
                description={
                  <>
                    <Code>action</Code> is a label and a handler. Pressing it runs the handler and
                    closes the toast, unless the handler updated that toast by adding another with
                    its <Code>id</Code>. Left alone, the toast leaves after five seconds, so it can
                    never be the only way to the action.
                  </>
                }
                preview={
                  <Toast.Provider>
                    <UndoDemo />
                    <Toast.Viewport />
                  </Toast.Provider>
                }
              />
            </Example>
            <Example
              id="example-danger"
              title="Toast — Failures stay"
              subtitle="Danger waits to be dismissed"
            >
              <ExampleCard
                storybook="components-toast--timing"
                code={dangerCode}
                description={
                  <>
                    <Code>useToast</Code> gives danger a <Code>timeout</Code> of 0, so a failure
                    never scrolls past unread. Pass a number of milliseconds to override it; an
                    undefined <Code>timeout</Code> leaves it at 0.
                  </>
                }
                preview={
                  <Toast.Provider>
                    <Fire
                      label="Pay invoice"
                      options={{
                        type: 'danger',
                        title: 'Payment failed',
                        description: 'This one waits for you.',
                        action: { label: 'Retry' },
                      }}
                    />
                    <Toast.Viewport aria-label="Failure notifications" />
                  </Toast.Provider>
                }
              />
            </Example>
            <Example
              id="example-inline"
              title="Toast — Inline card"
              subtitle="The card on its own, for previews and docs"
            >
              <ExampleCard
                storybook="components-toast--playground"
                code={inlineCode}
                description={
                  <>
                    <Code>{'<Toast>'}</Code> draws the card where it is written, with no timer, no
                    stack and no live region. It is for showing a toast, not sending one.
                  </>
                }
                preview={<InlineDemo />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <TwoColumns
            label="Parts"
            head={['Part', 'What it does']}
            first={180}
            rows={[
              [
                'Toast.Provider',
                <>
                  Holds the queue. Once, at the root. Three visible at a time and a 5000ms timeout
                  are Base UI’s defaults; <Code>limit</Code> and <Code>timeout</Code> change them.
                </>,
              ],
              [
                'Toast.Viewport',
                <>
                  The stack, portalled to the corner <Code>position</Code> names. It takes no
                  children and draws every toast itself.
                </>,
              ],
              [
                'Toast.useToast()',
                <>
                  Returns the manager: <Code>add</Code>, <Code>close</Code>, <Code>update</Code> and{' '}
                  <Code>promise</Code>.
                </>,
              ],
              [
                'Toast',
                'The card alone, drawn inline. The Figma component, for previews and docs.',
              ],
              [
                'Toast.Root and the rest',
                'Base UI’s raw parts, for a toast the managed viewport cannot draw, such as one anchored to an element.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              ['Title', 'The semibold first line. Required: it names the toast.'],
              ['Description', 'An optional second line at regular weight.'],
              ['Action', 'An optional small overlay Button. Pressing it closes the toast.'],
              ['Dismiss', 'An icon-only overlay Button. Every toast in the viewport has one.'],
              [
                'Stack',
                'Toasts behind the newest peek out 12px each and shrink, three deep at most. Hover or focus spreads them out.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Toast/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it to confirm that something happened, then let it leave.',
            },
            {
              kind: 'do',
              text: 'Keep the title to one line and put anything more in the description. The title is what names the toast.',
            },
            {
              kind: 'do',
              text: 'Give a toast that reports a failure no timeout, so it stays until somebody dismisses it.',
            },
            {
              kind: 'dont',
              text: 'Do not put the only route to an action in a toast. It goes away, and it takes the action with it.',
            },
            {
              kind: 'dont',
              text: 'Do not use toasts as a log. The stack collapses past three, and a queue of messages is a Banner or a page.',
            },
            {
              kind: 'dont',
              text: 'Do not use a toast for a message about the page. A banner stays; a toast interrupts and goes.',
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
            From Base UI’s Toast. While the stack is hovered or focused, every timer is paused.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['F6', 'Moves focus to the notifications region from anywhere on the page.'],
              [
                'Tab',
                'From the region, into the stack; then through each toast, its action and its dismiss button.',
              ],
              ['Shift + Tab', 'From the region, back to where focus was before F6.'],
              ['Escape', 'Closes the toast that has focus.'],
              [
                'Enter or Space',
                'Activates the focused action or dismiss button. Both close the toast.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>Base UI supplies the semantics, checked in its source rather than assumed.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Viewport',
                <>
                  A region named “Notifications”, with <Code>aria-live="polite"</Code>, so a new
                  toast is read when the reader pauses.
                </>,
              ],
              [
                'Toast',
                <>
                  A non-modal <Code>role="dialog"</Code>, named by its title and described by its
                  description. That is why <Code>title</Code> is required.
                </>,
              ],
              [
                'Collapsed stack',
                'Dismiss buttons are hidden from assistive technology and taken out of the tab order until the stack is focused or hovered, so one card is not read as three.',
              ],
              [
                'Danger',
                <>
                  Stays until dismissed rather than taking <Code>priority: 'high'</Code>, which
                  would hide the toast while leaving its buttons focusable.
                </>,
              ],
              [
                'Inline card',
                <>
                  <Code>{'<Toast>'}</Code> is a plain element with no role and no live region. It is
                  not announced.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes. Text needs 4.5:1 and the focus ring 3:1
            (WCAG 2.2 AA, 1.4.3 and 1.4.11).
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Toast's Overview, Properties and Accessibility, on the Button and Radial template. */
export function ToastPage() {
  return (
    <ComponentPage
      title="Toast"
      source="src/components/Toast"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ToastPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
