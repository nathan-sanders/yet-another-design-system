import { useState } from 'react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Dialog } from '../../../src/components/Dialog'
import { Divider } from '../../../src/components/Divider'
import { Field } from '../../../src/components/Field'
import { Input } from '../../../src/components/Input'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { DialogPlayground } from './DialogPlayground'
import { DESCRIPTION, DIALOG_DEFAULTS, TITLE, dialogCode } from './dialogCode'

const heroCode = dialogCode(DIALOG_DEFAULTS)

/** The Playground story's dialog, which the hero shows. */
function ShareDialog() {
  return (
    <Dialog>
      <Dialog.Trigger render={<Button appearance="secondary">Share file</Button>} />
      <Dialog.Popup>
        <div className="flex items-center justify-between gap-2">
          <Dialog.Title>{TITLE}</Dialog.Title>
          <Dialog.Close />
        </div>
        <Dialog.Description>{DESCRIPTION}</Dialog.Description>
        <div className="flex justify-end gap-2">
          <Dialog.Close render={<Button appearance="secondary">Cancel</Button>} />
          <Dialog.Close render={<Button>Copy link</Button>} />
        </div>
      </Dialog.Popup>
    </Dialog>
  )
}

/** Twelve of the Scrollable story's fifteen clauses: enough to scroll on most windows. */
const CLAUSES = [
  'You agree to use the service only for lawful purposes and in compliance with the regulations that apply where you are.',
  'Your account credentials are yours to look after. Tell us straight away if you think somebody else has them.',
  'We may suspend an account that breaks these terms or that is used to mistreat other people using the service.',
  'Anything you upload stays yours. You give us a license to host it and show it back to you inside the service.',
  'We may change these terms. Carrying on using the service after a change means you accept the new ones.',
  'The service is provided as it is. We are not liable for lost data or for time the service is unavailable.',
  'You can close your account whenever you like, and we will delete your data within thirty days of you doing so.',
  'Disputes are settled by binding arbitration, under whichever rules apply in your jurisdiction.',
  'You agree not to reverse-engineer, decompile or pull apart any part of the service.',
  'We collect anonymized usage data to make the service better. Personal data is handled as the privacy policy says.',
  'Third-party integrations are covered by their own terms. We are not responsible when one of them goes down.',
  'Keep your own backups. We give you tools to export your data but we cannot promise to recover it for you.',
]

const scrollableCode = `<Dialog>
  <Dialog.Trigger render={<Button appearance="secondary">Read the terms</Button>} />
  <Dialog.Popup>
    <div className="flex items-center justify-between gap-2">
      <Dialog.Title>Terms and conditions</Dialog.Title>
      <Dialog.Close />
    </div>
    <Divider />
    <Dialog.Body className="flex flex-col gap-3">
      {clauses.map((clause) => (
        <p key={clause}>{clause}</p>
      ))}
    </Dialog.Body>
    <Divider />
    <div className="flex justify-end gap-2">
      <Dialog.Close render={<Button appearance="secondary">Decline</Button>} />
      <Dialog.Close render={<Button>Accept</Button>} />
    </div>
  </Dialog.Popup>
</Dialog>`

function ScrollableDialog() {
  return (
    <Dialog>
      <Dialog.Trigger render={<Button appearance="secondary">Read the terms</Button>} />
      <Dialog.Popup>
        <div className="flex items-center justify-between gap-2">
          <Dialog.Title>Terms and conditions</Dialog.Title>
          <Dialog.Close />
        </div>
        <Divider />
        <Dialog.Body className="flex flex-col gap-3">
          {CLAUSES.map((clause) => (
            <p key={clause}>{clause}</p>
          ))}
        </Dialog.Body>
        <Divider />
        <div className="flex justify-end gap-2">
          <Dialog.Close render={<Button appearance="secondary">Decline</Button>} />
          <Dialog.Close render={<Button>Accept</Button>} />
        </div>
      </Dialog.Popup>
    </Dialog>
  )
}

const formCode = `<Dialog disablePointerDismissal>
  <Dialog.Trigger render={<Button appearance="secondary">Edit profile</Button>} />
  <Dialog.Popup>
    <div className="flex items-center justify-between gap-2">
      <Dialog.Title>Edit profile</Dialog.Title>
      <Dialog.Close />
    </div>
    <Dialog.Description>
      Clicking outside will not close this one, so nothing you type gets lost.
    </Dialog.Description>
    <Dialog.Body className="flex flex-col gap-3">
      <Field label="Display name">
        <Input defaultValue="Nathan Sanders" />
      </Field>
      <Field label="Bio" description="A sentence or two, shown on your profile.">
        <Input placeholder="Product designer" />
      </Field>
    </Dialog.Body>
    <div className="flex justify-end gap-2">
      <Dialog.Close render={<Button appearance="secondary">Cancel</Button>} />
      <Dialog.Close render={<Button>Save</Button>} />
    </div>
  </Dialog.Popup>
</Dialog>`

function FormDialog() {
  return (
    <Dialog disablePointerDismissal>
      <Dialog.Trigger render={<Button appearance="secondary">Edit profile</Button>} />
      <Dialog.Popup>
        <div className="flex items-center justify-between gap-2">
          <Dialog.Title>Edit profile</Dialog.Title>
          <Dialog.Close />
        </div>
        <Dialog.Description>
          Clicking outside will not close this one, so nothing you type gets lost.
        </Dialog.Description>
        <Dialog.Body className="flex flex-col gap-3">
          <Field label="Display name">
            <Input defaultValue="Nathan Sanders" />
          </Field>
          <Field label="Bio" description="A sentence or two, shown on your profile.">
            <Input placeholder="Product designer" />
          </Field>
        </Dialog.Body>
        <div className="flex justify-end gap-2">
          <Dialog.Close render={<Button appearance="secondary">Cancel</Button>} />
          <Dialog.Close render={<Button>Save</Button>} />
        </div>
      </Dialog.Popup>
    </Dialog>
  )
}

const requiredCode = `const [open, setOpen] = useState(false)

<Dialog
  open={open}
  onOpenChange={(nextOpen, eventDetails) => {
    if (!nextOpen && eventDetails.reason === "escape-key") {
      eventDetails.cancel()
      return
    }
    setOpen(nextOpen)
  }}
  disablePointerDismissal
>
  <Dialog.Trigger render={<Button appearance="secondary">Transfer ownership</Button>} />
  <Dialog.Popup width={480}>
    <Dialog.Title>Transfer project ownership</Dialog.Title>
    <Dialog.Description>
      You are about to hand “Marketing Dashboard” to Sarah Chen. Once she accepts,
      you lose admin access. Escape will not close this — pick one.
    </Dialog.Description>
    <div className="flex justify-end gap-2">
      <Dialog.Close render={<Button appearance="secondary">Cancel</Button>} />
      <Dialog.Close render={<Button>Transfer</Button>} />
    </div>
  </Dialog.Popup>
</Dialog>`

function RequiredDialog() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen, eventDetails) => {
        if (!nextOpen && eventDetails.reason === 'escape-key') {
          eventDetails.cancel()
          return
        }
        setOpen(nextOpen)
      }}
      disablePointerDismissal
    >
      <Dialog.Trigger render={<Button appearance="secondary">Transfer ownership</Button>} />
      <Dialog.Popup width={480}>
        <Dialog.Title>Transfer project ownership</Dialog.Title>
        <Dialog.Description>
          You are about to hand “Marketing Dashboard” to Sarah Chen. Once she accepts, you lose
          admin access. Escape will not close this — pick one.
        </Dialog.Description>
        <div className="flex justify-end gap-2">
          <Dialog.Close render={<Button appearance="secondary">Cancel</Button>} />
          <Dialog.Close render={<Button>Transfer</Button>} />
        </div>
      </Dialog.Popup>
    </Dialog>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-dialog--playground"
          code={heroCode}
          description="A title with the × beside it, a description, and the actions. Open it: focus moves inside, and the page behind is blocked until you answer."
          preview={<ShareDialog />}
        />,
        <ComponentUsage key="usage" name="Dialog" registry="dialog">
          Dialog is a modal surface that blocks the page until you answer it. Use it for a question,
          a short form, or content long enough to need its own scrolling body. To confirm something
          that cannot be undone, use AlertDialog. For a panel anchored to its trigger that leaves
          the page usable, use Popover. If nothing is being asked, a Banner or a Toast is the right
          shape.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-scrollable"
              title="Dialog — Scrollable"
              subtitle="Long content in a Body"
            >
              <ExampleCard
                storybook="components-dialog--scrollable"
                code={scrollableCode}
                description={
                  <>
                    <Code>Dialog.Body</Code> is the scrolling region. The popup is capped at the
                    window less its gutters, so the title, the × and the actions stay in place while
                    the content moves under them.
                  </>
                }
                preview={<ScrollableDialog />}
              />
            </Example>
            <Example id="example-form" title="Dialog — Form" subtitle="A click outside keeps it">
              <ExampleCard
                storybook="components-dialog--form"
                code={formCode}
                description={
                  <>
                    <Code>disablePointerDismissal</Code> on the root, so a stray click does not
                    throw away what was typed. The fields sit in a Body, which leaves room for their
                    focus rings and hugs a short form.
                  </>
                }
                preview={<FormDialog />}
              />
            </Example>
            <Example
              id="example-required"
              title="Dialog — Required"
              subtitle="Answered, not dismissed"
            >
              <ExampleCard
                storybook="components-dialog--required"
                code={requiredCode}
                description={
                  <>
                    No ×, no click outside, and Escape cancelled in <Code>onOpenChange</Code>, so
                    the only way out is one of the two actions. Each is a separate choice on the
                    root rather than one prop.
                  </>
                }
                preview={<RequiredDialog />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Part', 'Description']}
            first={160}
            rows={[
              ['Dialog', 'The root. Holds the open state and the modal behavior.'],
              [
                'Dialog.Trigger',
                <>
                  Opens the dialog. Pass your own Button through <Code>render</Code>.
                </>,
              ],
              [
                'Dialog.Popup',
                'The surface: Background Primary, a 1px border, the high shadow, 600 wide by default. It brings its own portal, scrim and centering frame.',
              ],
              [
                'Backdrop',
                'The scrim behind the popup, in Surface/Drop Shadow, which darkens the page in both themes.',
              ],
              [
                'Dialog.Title',
                'The question, in semibold. It names the dialog for a screen reader.',
              ],
              [
                'Dialog.Description',
                'The paragraph under the title, in Content/Subtle. It describes the dialog.',
              ],
              [
                'Dialog.Body',
                'The scrolling middle. It hugs short content and scrolls long content.',
              ],
              [
                'Dialog.Close',
                <>
                  The ghost × by default. Pass <Code>render</Code> for a Cancel or a confirm button
                  that also closes.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Dialog/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Give every dialog a title. It is what names the dialog for a screen reader, and it tells everybody else what they are being asked.',
            },
            {
              kind: 'do',
              text: 'Turn the close button off when the user has to choose. A dialog that can be dismissed is a dialog whose question can be skipped.',
            },
            {
              kind: 'do',
              text: 'Put long content in a scrolling body, so the title and the close button stay in place while the content moves under them.',
            },
            {
              kind: 'dont',
              text: 'Do not use a dialog for a message. If nothing is being asked, a Banner or a Toast is the right shape.',
            },
            {
              kind: 'dont',
              text: 'Do not nest one dialog inside another. Restructure the flow into steps within a single dialog instead.',
            },
            {
              kind: 'dont',
              text: 'Do not lean on the red alone to signal danger. The action label itself should say what will happen.',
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
            Base UI’s focus manager does the work. While a modal dialog is open, focus cannot leave
            it.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={160}
            rows={[
              [
                'Enter or Space',
                'On the trigger, opens the dialog and moves focus to the first thing inside it that takes focus: the × when there is one.',
              ],
              [
                'Tab',
                'Moves to the next control inside the dialog, and from the last back to the first.',
              ],
              ['Shift + Tab', 'Moves to the previous control, looping the same way.'],
              [
                'Escape',
                <>
                  Closes the dialog and returns focus to the trigger. A Required dialog cancels the{' '}
                  <Code>escape-key</Code> reason in <Code>onOpenChange</Code> to refuse it.
                </>,
              ],
            ]}
          />
          <Text>
            A click on the scrim closes it too, unless <Code>disablePointerDismissal</Code> is set.{' '}
            <Code>initialFocus</Code> and <Code>finalFocus</Code> on the popup move where focus
            lands on opening and closing.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            first={160}
            rows={[
              [
                'Role',
                <>
                  The popup is <Code>role="dialog"</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  The Title, through <Code>aria-labelledby</Code>. A dialog with no Title takes{' '}
                  <Code>label</Code> on the popup instead.
                </>,
              ],
              [
                'Description',
                <>
                  The Description, through <Code>aria-describedby</Code>, read after the name.
                </>,
              ],
              [
                'Trigger',
                <>
                  <Code>aria-haspopup="dialog"</Code>, with <Code>aria-expanded</Code> and{' '}
                  <Code>aria-controls</Code> pointing at the popup while it is open.
                </>,
              ],
              [
                'The page behind',
                'Hidden from assistive technology while a modal dialog is open, and its scroll is locked, so a screen reader cannot wander out of the dialog.',
              ],
              [
                'Close',
                <>
                  The × is a Button named by <Code>label</Code>, Close by default.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3), and the × icon and the focus ring 3:1
            (1.4.11). The popup’s border and the scrim only separate surfaces. The action buttons
            are Button’s, measured on its page.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Title and body',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'Text on the popup’s Background Primary.',
              },
              {
                part: 'Description',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'Subtle text on Background Primary.',
              },
              {
                part: 'Close icon',
                foreground: 'action-ghost-foreground',
                background: 'surface-background-primary',
                against: 'The ghost × on Background Primary.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-background-primary',
                against: 'Outer ring on Background Primary, around whatever is focused inside.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Dialog's page, written in code from the component page template. */
export function DialogPage() {
  return (
    <ComponentPage
      title="Dialog"
      source="src/components/Dialog"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <DialogPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
