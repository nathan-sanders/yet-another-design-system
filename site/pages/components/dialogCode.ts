import {
  jsxBlock,
  jsxElement,
  stringAttribute,
  textChildren,
  typedNumber,
} from '../../docs/jsxCode'

/**
 * The Dialog playground's state and the code it writes, as plain data so
 * `dialogCode.test.ts` can check it without a browser.
 */
export const MODALS = ['true', 'false', 'trap-focus'] as const
export const HEADING_LEVELS = ['2', '3', '4', '5', '6'] as const

export interface DialogValues {
  modal: (typeof MODALS)[number]
  disablePointerDismissal: boolean
  /** As typed: empty, or the default, leaves the prop out. */
  width: string
  headingLevel: (typeof HEADING_LEVELS)[number]
  /** The header's × button. Off for a dialog the user has to answer. */
  closeButton: boolean
  closeLabel: string
}

export const DIALOG_DEFAULTS: DialogValues = {
  modal: 'true',
  disablePointerDismissal: false,
  width: '600',
  headingLevel: '2',
  closeButton: true,
  closeLabel: 'Close',
}

/** The sample's copy, from the Playground story. */
export const TITLE = 'Share this file'
export const DESCRIPTION = 'Anyone with the link can view it. You can revoke access at any time.'

/**
 * The code for what the preview shows: the whole composition, as the
 * Playground story writes it, with every default left out.
 */
export function dialogCode(values: DialogValues) {
  const width = typedNumber(values.width)
  const title = jsxElement(
    'Dialog.Title',
    [
      values.headingLevel !== DIALOG_DEFAULTS.headingLevel &&
        `headingLevel={${values.headingLevel}}`,
    ],
    textChildren(TITLE),
  )
  const close = jsxElement('Dialog.Close', [
    values.closeLabel &&
      values.closeLabel !== DIALOG_DEFAULTS.closeLabel &&
      stringAttribute('label', values.closeLabel),
  ])
  const header = values.closeButton
    ? jsxBlock('div', ['className="flex items-center justify-between gap-2"'], `${title}\n${close}`)
    : title

  const popup = jsxBlock(
    'Dialog.Popup',
    [width !== undefined && width !== Number(DIALOG_DEFAULTS.width) && `width={${width}}`],
    [
      header,
      jsxBlock('Dialog.Description', [], textChildren(DESCRIPTION)),
      jsxBlock(
        'div',
        ['className="flex justify-end gap-2"'],
        [
          '<Dialog.Close render={<Button appearance="secondary">Cancel</Button>} />',
          '<Dialog.Close render={<Button>Copy link</Button>} />',
        ].join('\n'),
      ),
    ].join('\n'),
  )

  return jsxBlock(
    'Dialog',
    [
      values.modal !== DIALOG_DEFAULTS.modal &&
        (values.modal === 'false' ? 'modal={false}' : `modal="${values.modal}"`),
      values.disablePointerDismissal && 'disablePointerDismissal',
    ],
    ['<Dialog.Trigger render={<Button appearance="secondary">Share file</Button>} />', popup].join(
      '\n',
    ),
  )
}
