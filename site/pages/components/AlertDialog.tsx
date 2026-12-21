import { useRef } from 'react'

import { AlertDialog } from '../../../src/components/AlertDialog'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { AlertDialogPlayground } from './AlertDialogPlayground'
import {
  ALERT_DIALOG_DEFAULTS,
  DESCRIPTION,
  FOOTER_CLASSES,
  TITLE,
  alertDialogCode,
} from './alertDialogCode'

const heroCode = alertDialogCode(ALERT_DIALOG_DEFAULTS)

/** The Destructive story: Cancel takes focus, and the footer stacks on a phone. */
function DeleteProject() {
  const cancelRef = useRef<HTMLButtonElement>(null)
  return (
    <AlertDialog>
      <AlertDialog.Trigger render={<Button appearance="destructive">Delete project</Button>} />
      <AlertDialog.Popup width={480} initialFocus={cancelRef}>
        <AlertDialog.Title>{TITLE}</AlertDialog.Title>
        <AlertDialog.Description>{DESCRIPTION}</AlertDialog.Description>
        <div className={FOOTER_CLASSES}>
          <AlertDialog.Close
            render={
              <Button ref={cancelRef} appearance="secondary">
                Cancel
              </Button>
            }
          />
          <AlertDialog.Close render={<Button appearance="destructive">Delete project</Button>} />
        </div>
      </AlertDialog.Popup>
    </AlertDialog>
  )
}

const labelsCode = `<AlertDialog>
  <AlertDialog.Trigger render={<Button appearance="secondary">Revoke access</Button>} />
  <AlertDialog.Popup width={480}>
    <AlertDialog.Title>Revoke access for Sarah Chen?</AlertDialog.Title>
    <AlertDialog.Description>
      She will immediately lose access to every shared resource in this workspace.
      You can invite her again later.
    </AlertDialog.Description>
    <div className="${FOOTER_CLASSES}">
      <AlertDialog.Close render={<Button appearance="secondary">Keep access</Button>} />
      <AlertDialog.Close render={<Button appearance="destructive">Revoke access</Button>} />
    </div>
  </AlertDialog.Popup>
</AlertDialog>`

function RevokeAccess() {
  return (
    <AlertDialog>
      <AlertDialog.Trigger render={<Button appearance="secondary">Revoke access</Button>} />
      <AlertDialog.Popup width={480}>
        <AlertDialog.Title>Revoke access for Sarah Chen?</AlertDialog.Title>
        <AlertDialog.Description>
          She will immediately lose access to every shared resource in this workspace. You can
          invite her again later.
        </AlertDialog.Description>
        <div className={FOOTER_CLASSES}>
          <AlertDialog.Close render={<Button appearance="secondary">Keep access</Button>} />
          <AlertDialog.Close render={<Button appearance="destructive">Revoke access</Button>} />
        </div>
      </AlertDialog.Popup>
    </AlertDialog>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-alertdialog--destructive"
          code={heroCode}
          description="The question, its consequence, and two actions. Cancel takes focus, so Return on arrival is the safe choice."
          preview={<DeleteProject />}
        />,
        <ComponentUsage key="usage" name="AlertDialog" registry="alert-dialog">
          AlertDialog asks someone to confirm something they cannot undo. It is a Dialog that is
          always modal, ignores a click outside, and has no ×: it is answered by its actions, not
          dismissed past. For anything that is not destructive, a plain Dialog is the right shape.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-specific-labels"
              title="AlertDialog — Specific labels"
              subtitle="Both buttons say what they do"
            >
              <ExampleCard
                storybook="components-alertdialog--specific-labels"
                code={labelsCode}
                description="Keep access and Revoke access, rather than Cancel and OK. Each label can be read on its own and still say what will happen."
                preview={<RevokeAccess />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <Text>
            Every part but the root is Dialog’s own, re-attached: Base UI’s alert dialog hands over
            the same objects, so it looks and measures exactly like a Dialog.
          </Text>
          <TwoColumns
            label="Anatomy"
            head={['Part', 'Description']}
            first={184}
            rows={[
              [
                'AlertDialog',
                'The root. Always modal, and a click outside never closes it. Escape still does.',
              ],
              [
                'AlertDialog.Trigger',
                <>
                  Opens it. Pass your own Button through <Code>render</Code>.
                </>,
              ],
              [
                'AlertDialog.Popup',
                'Dialog’s surface, scrim and centering frame. 600 wide unless you set width.',
              ],
              ['AlertDialog.Title', 'The question. It names the alert dialog.'],
              ['AlertDialog.Description', 'The consequence. It describes the alert dialog.'],
              [
                'Cancel',
                <>
                  An <Code>AlertDialog.Close</Code> rendering a secondary Button. First in the
                  markup, and the one that takes focus.
                </>,
              ],
              [
                'Action',
                <>
                  An <Code>AlertDialog.Close</Code> rendering a destructive Button. Below 640px it
                  goes above Cancel and both fill the width, through <Code>flex-col-reverse</Code>,
                  so the tab order still reaches Cancel first.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/AlertDialog/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Make the action label say what will happen. “Delete project” is better than “OK” or “Confirm”.',
            },
            {
              kind: 'do',
              text: 'Say what the consequence is in the description, so the choice is made with the facts in front of it.',
            },
            {
              kind: 'do',
              text: 'Keep Cancel as the focused option. It is what a Return key presses the moment the dialog opens.',
            },
            {
              kind: 'dont',
              text: 'Do not use an alert dialog for anything that is not destructive. A plain Dialog is the right shape.',
            },
            {
              kind: 'dont',
              text: 'Do not lean on the red alone to signal danger. Somebody who cannot see it still has to know.',
            },
            {
              kind: 'dont',
              text: 'Do not close the dialog before the work finishes. Hold it open while the action runs.',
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
            Dialog’s focus handling, with one difference: a click outside does nothing, so the
            actions and Escape are the only ways out.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={160}
            rows={[
              [
                'Enter or Space',
                <>
                  On the trigger, opens it and moves focus to Cancel: the ref in{' '}
                  <Code>initialFocus</Code>, or the first button when there is none.
                </>,
              ],
              ['Tab', 'Moves to the next button inside it, and from the last back to the first.'],
              ['Shift + Tab', 'Moves to the previous button, looping the same way.'],
              [
                'Escape',
                'Closes it, as Cancel would, and returns focus to the trigger. The WAI-ARIA alert dialog pattern asks for a way out.',
              ],
            ]}
          />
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
                  The popup is <Code>role="alertdialog"</Code> rather than Dialog’s{' '}
                  <Code>dialog</Code>: the one thing its root changes.
                </>,
              ],
              [
                'Name',
                <>
                  The Title, through <Code>aria-labelledby</Code>.
                </>,
              ],
              [
                'Description',
                <>
                  The Description, through <Code>aria-describedby</Code>. It is the half of the
                  pattern that is easy to leave out, because the dialog still works without it.
                </>,
              ],
              [
                'Trigger',
                <>
                  Dialog’s own trigger: <Code>aria-haspopup="dialog"</Code>, with{' '}
                  <Code>aria-expanded</Code> and <Code>aria-controls</Code> while it is open.
                </>,
              ],
              [
                'The page behind',
                'Hidden from assistive technology while it is open, and its scroll is locked.',
              ],
              [
                'Danger',
                'Said in words, by the title and the action’s label. The red is not announced.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3) and the focus ring 3:1 (1.4.11). The
            popup’s border and the scrim only separate surfaces; Cancel is a secondary Button,
            measured on Button’s page.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Title',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'The question on the popup’s Background Primary.',
              },
              {
                part: 'Description',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'Subtle text on Background Primary.',
              },
              {
                part: 'Action',
                foreground: 'action-destructive-foreground',
                background: 'action-destructive-background',
                against: 'The destructive Button’s label on its background.',
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-background-primary',
                against: 'Outer ring on Background Primary, around Cancel on arrival.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** AlertDialog's page, written in code from the component page template. */
export function AlertDialogPage() {
  return (
    <ComponentPage
      title="AlertDialog"
      source="src/components/AlertDialog"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <AlertDialogPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
