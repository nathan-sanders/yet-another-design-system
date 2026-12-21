import { useState } from 'react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Dialog, type DialogHeadingLevel } from '../../../src/components/Dialog'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  type PropRow,
} from '../../docs/Playground'
import {
  DESCRIPTION,
  DIALOG_DEFAULTS,
  HEADING_LEVELS,
  MODALS,
  TITLE,
  dialogCode,
  type DialogValues,
} from './dialogCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: a trigger that opens a live Dialog, the code for the
 * whole composition, and a table of the props a caller sets on its parts.
 */
export function DialogPlayground() {
  const [values, setValues] = useState(DIALOG_DEFAULTS)
  const set =
    <K extends keyof DialogValues>(key: K) =>
    (value: DialogValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const modal = values.modal === 'trap-focus' ? 'trap-focus' : values.modal === 'true'
  const title = (
    <Dialog.Title headingLevel={Number(values.headingLevel) as DialogHeadingLevel}>
      {TITLE}
    </Dialog.Title>
  )

  const rows: PropRow[] = [
    {
      name: 'modal',
      type: "boolean | 'trap-focus'",
      description: (
        <>
          On <Code>Dialog</Code>. Defaults to true: focus is trapped, the page behind is hidden from
          assistive technology, and its scroll is locked. <Code>trap-focus</Code> traps focus only;
          false leaves the page usable, which is Popover’s job.
        </>
      ),
      control: (
        <ChoiceControl
          label="modal"
          value={values.modal}
          options={MODALS}
          onChange={set('modal')}
        />
      ),
    },
    {
      name: 'disablePointerDismissal',
      type: 'boolean',
      description: (
        <>
          On <Code>Dialog</Code>. Stops a click outside from closing it, so nothing typed into a
          form is lost. Escape still closes.
        </>
      ),
      control: (
        <ToggleControl
          label="disablePointerDismissal"
          checked={values.disablePointerDismissal}
          onChange={set('disablePointerDismissal')}
        />
      ),
    },
    {
      name: 'Popup.width',
      type: 'number',
      description: (
        <>
          On <Code>Dialog.Popup</Code>, in pixels. Defaults to 600. Below that width plus 32, it
          fills the window less a 16px gutter each side.
        </>
      ),
      control: (
        <TextControl label="Popup.width" value={values.width} onChange={set('width')} numeric />
      ),
    },
    {
      name: 'Title.headingLevel',
      type: '2 | 3 | 4 | 5 | 6',
      description: (
        <>
          On <Code>Dialog.Title</Code>. Which heading it renders, so it fits the page outline.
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
    {
      name: 'Dialog.Close',
      type: 'part',
      description:
        'The × beside the title. Leave it out when the user has to choose, so the question cannot be skipped.',
      control: (
        <ToggleControl
          label="Dialog.Close"
          checked={values.closeButton}
          onChange={set('closeButton')}
        />
      ),
    },
    {
      name: 'Close.label',
      type: 'string',
      description: (
        <>
          On <Code>Dialog.Close</Code>. The × button’s accessible name. Defaults to Close, and is
          ignored when <Code>render</Code> replaces the button.
        </>
      ),
      control: (
        <TextControl label="Close.label" value={values.closeLabel} onChange={set('closeLabel')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <Dialog modal={modal} disablePointerDismissal={values.disablePointerDismissal}>
          <Dialog.Trigger render={<Button appearance="secondary">Share file</Button>} />
          <Dialog.Popup width={typedNumber(values.width)}>
            {values.closeButton ? (
              <div className="flex items-center justify-between gap-2">
                {title}
                <Dialog.Close label={values.closeLabel || undefined} />
              </div>
            ) : (
              title
            )}
            <Dialog.Description>{DESCRIPTION}</Dialog.Description>
            <div className="flex justify-end gap-2">
              <Dialog.Close render={<Button appearance="secondary">Cancel</Button>} />
              <Dialog.Close render={<Button>Copy link</Button>} />
            </div>
          </Dialog.Popup>
        </Dialog>
      }
      code={dialogCode(values)}
      rows={rows}
      nameWidth={220}
      note={
        <>
          <Code>Dialog</Code> also takes Base UI’s <Code>open</Code>, <Code>defaultOpen</Code>,{' '}
          <Code>onOpenChange</Code> and <Code>onOpenChangeComplete</Code>. <Code>Dialog.Popup</Code>{' '}
          takes <Code>initialFocus</Code> and <Code>finalFocus</Code> (a ref, or false), and{' '}
          <Code>label</Code> to name a dialog with no Title. <Code>Dialog.Trigger</Code> and{' '}
          <Code>Dialog.Close</Code> take <Code>render</Code> for your own Button.{' '}
          <Code>className</Code> passes through on every part.
        </>
      }
    />
  )
}
