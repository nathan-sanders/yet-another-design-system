import { useRef, useState } from 'react'

import { AlertDialog } from '../../../src/components/AlertDialog'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import type { DialogHeadingLevel } from '../../../src/components/Dialog'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  type PropRow,
} from '../../docs/Playground'
import {
  ALERT_DIALOG_DEFAULTS,
  DESCRIPTION,
  FOOTER_CLASSES,
  HEADING_LEVELS,
  TITLE,
  alertDialogCode,
  type AlertDialogValues,
} from './alertDialogCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: a trigger that opens a live AlertDialog, the code for
 * the whole composition, and a table of the props a caller sets on its parts.
 */
export function AlertDialogPlayground() {
  const [values, setValues] = useState(ALERT_DIALOG_DEFAULTS)
  const set =
    <K extends keyof AlertDialogValues>(key: K) =>
    (value: AlertDialogValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))
  const cancelRef = useRef<HTMLButtonElement>(null)

  const rows: PropRow[] = [
    {
      name: 'Popup.width',
      type: 'number',
      description: (
        <>
          On <Code>AlertDialog.Popup</Code>, in pixels. Defaults to Dialog’s 600; the stories use
          480 for a short question. A narrower window clamps it to a 16px gutter each side.
        </>
      ),
      control: (
        <TextControl label="Popup.width" value={values.width} onChange={set('width')} numeric />
      ),
    },
    {
      name: 'Popup.initialFocus',
      type: 'boolean | RefObject<HTMLElement | null>',
      description: (
        <>
          On <Code>AlertDialog.Popup</Code>. Point it at Cancel, so the least destructive option is
          what Return presses on arrival. Off, focus goes to the first button, which is Cancel here
          too while it comes first in the markup. It also takes false, or a function of how the
          dialog was opened.
        </>
      ),
      control: (
        <ToggleControl
          label="Popup.initialFocus"
          checked={values.initialFocus}
          onChange={set('initialFocus')}
        />
      ),
    },
    {
      name: 'Title.headingLevel',
      type: '2 | 3 | 4 | 5 | 6',
      description: (
        <>
          On <Code>AlertDialog.Title</Code>. Which heading it renders, so it fits the page outline.
          Defaults to 2. The look does not change.
        </>
      ),
      control: (
        <ChoiceControl
          label="Title.headingLevel"
          value={values.headingLevel}
          options={HEADING_LEVELS}
          onChange={set('headingLevel')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <AlertDialog>
          <AlertDialog.Trigger render={<Button appearance="destructive">Delete project</Button>} />
          <AlertDialog.Popup
            width={typedNumber(values.width)}
            initialFocus={values.initialFocus ? cancelRef : undefined}
          >
            <AlertDialog.Title headingLevel={Number(values.headingLevel) as DialogHeadingLevel}>
              {TITLE}
            </AlertDialog.Title>
            <AlertDialog.Description>{DESCRIPTION}</AlertDialog.Description>
            <div className={FOOTER_CLASSES}>
              <AlertDialog.Close
                render={
                  <Button ref={cancelRef} appearance="secondary">
                    Cancel
                  </Button>
                }
              />
              <AlertDialog.Close
                render={<Button appearance="destructive">Delete project</Button>}
              />
            </div>
          </AlertDialog.Popup>
        </AlertDialog>
      }
      code={alertDialogCode(values)}
      rows={rows}
      nameWidth={180}
      typeWidth={240}
      note={
        <>
          <Code>AlertDialog</Code> takes Base UI’s <Code>open</Code>, <Code>defaultOpen</Code>,{' '}
          <Code>onOpenChange</Code> and <Code>onOpenChangeComplete</Code>. It has no{' '}
          <Code>modal</Code> or <Code>disablePointerDismissal</Code> prop: both are always on. Every
          other part is Dialog’s, with Dialog’s props: <Code>finalFocus</Code> and{' '}
          <Code>label</Code> on the popup, <Code>render</Code> on the trigger and each Close.{' '}
          <Code>className</Code> passes through on every part.
        </>
      }
    />
  )
}
