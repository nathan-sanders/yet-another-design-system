import { jsxBlock, jsxElement, typedNumber } from '../../docs/jsxCode'

/**
 * The AlertDialog playground's state and the code it writes, as plain data so
 * `alertDialogCode.test.ts` can check it without a browser.
 */
export const HEADING_LEVELS = ['2', '3', '4', '5', '6'] as const

export interface AlertDialogValues {
  /** As typed: empty, or the default, leaves the prop out. */
  width: string
  /** Point `initialFocus` at Cancel through a ref, as the Destructive story does. */
  initialFocus: boolean
  headingLevel: (typeof HEADING_LEVELS)[number]
}

export const ALERT_DIALOG_DEFAULTS: AlertDialogValues = {
  width: '480',
  initialFocus: true,
  headingLevel: '2',
}

/** Dialog.Popup's own default, which a width of 600 leaves out. */
export const POPUP_WIDTH = 600

/** The sample's copy, from the Destructive story. */
export const TITLE = 'Delete project?'
export const DESCRIPTION =
  'This permanently deletes “Marketing Dashboard” and all of its data. It cannot be undone.'

/** The footer's classes: stacked, destructive on top, below 640px; a right-aligned row above. */
export const FOOTER_CLASSES = 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end'

const DELETE_CODE =
  '<AlertDialog.Close render={<Button appearance="destructive">Delete project</Button>} />'

/**
 * The code for what the preview shows: the whole composition, as the
 * Destructive story writes it, with every default left out. With
 * `initialFocus` on, the ref it needs comes first.
 */
export function alertDialogCode(values: AlertDialogValues) {
  const width = typedNumber(values.width)
  const cancel = values.initialFocus
    ? jsxElement('AlertDialog.Close', [
        `render={\n  <Button ref={cancelRef} appearance="secondary">\n    Cancel\n  </Button>\n}`,
      ])
    : '<AlertDialog.Close render={<Button appearance="secondary">Cancel</Button>} />'

  const popup = jsxBlock(
    'AlertDialog.Popup',
    [
      width !== undefined && width !== POPUP_WIDTH && `width={${width}}`,
      values.initialFocus && 'initialFocus={cancelRef}',
    ],
    [
      jsxElement(
        'AlertDialog.Title',
        [values.headingLevel !== '2' && `headingLevel={${values.headingLevel}}`],
        TITLE,
      ),
      jsxBlock('AlertDialog.Description', [], DESCRIPTION),
      // Written by hand: one class string is no reason to break the tag.
      `<div className="${FOOTER_CLASSES}">\n  ${[cancel, DELETE_CODE].join('\n').replace(/\n/g, '\n  ')}\n</div>`,
    ].join('\n'),
  )

  const dialog = jsxBlock(
    'AlertDialog',
    [],
    [
      '<AlertDialog.Trigger render={<Button appearance="destructive">Delete project</Button>} />',
      popup,
    ].join('\n'),
  )

  return values.initialFocus
    ? `const cancelRef = useRef<HTMLButtonElement>(null)\n\n${dialog}`
    : dialog
}
