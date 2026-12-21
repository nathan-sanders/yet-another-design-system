import { describe, expect, it } from 'vitest'

import { ALERT_DIALOG_DEFAULTS, alertDialogCode } from './alertDialogCode'

describe('alertDialogCode', () => {
  it('writes the Destructive story: the ref, the composition, Cancel first', () => {
    expect(alertDialogCode(ALERT_DIALOG_DEFAULTS))
      .toBe(`const cancelRef = useRef<HTMLButtonElement>(null)

<AlertDialog>
  <AlertDialog.Trigger render={<Button appearance="destructive">Delete project</Button>} />
  <AlertDialog.Popup width={480} initialFocus={cancelRef}>
    <AlertDialog.Title>Delete project?</AlertDialog.Title>
    <AlertDialog.Description>
      This permanently deletes “Marketing Dashboard” and all of its data. It cannot be undone.
    </AlertDialog.Description>
    <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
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
</AlertDialog>`)
  })

  it('drops the ref and the width when they are not set', () => {
    const code = alertDialogCode({ ...ALERT_DIALOG_DEFAULTS, width: '600', initialFocus: false })
    expect(code.startsWith('<AlertDialog>\n')).toBe(true)
    expect(code).toContain('  <AlertDialog.Popup>\n')
    expect(code).toContain(
      '<AlertDialog.Close render={<Button appearance="secondary">Cancel</Button>} />',
    )
    expect(code).not.toContain('cancelRef')
  })

  it('writes a heading level other than 2, and ignores a width that is not a number', () => {
    const code = alertDialogCode({ ...ALERT_DIALOG_DEFAULTS, width: 'wide', headingLevel: '3' })
    expect(code).toContain('<AlertDialog.Popup initialFocus={cancelRef}>')
    expect(code).toContain(
      '<AlertDialog.Title headingLevel={3}>Delete project?</AlertDialog.Title>',
    )
  })
})
