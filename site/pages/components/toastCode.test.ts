import { describe, expect, it } from 'vitest'

import { TOAST_DEFAULTS, addOptions, toastCode } from './toastCode'

const titleOnly = { ...TOAST_DEFAULTS, title: 'Changes saved', description: '' }

describe('addOptions', () => {
  it('writes the title alone on one line', () => {
    expect(addOptions(titleOnly)).toBe('{ title: "Changes saved" }')
  })

  it('breaks to one option a line once it outgrows a line', () => {
    expect(addOptions(TOAST_DEFAULTS)).toBe(`{
  title: "Message sent",
  description: "Sarah Chen will be notified.",
}`)
  })

  it('writes type, action and a timeout that differs from the type’s default', () => {
    expect(addOptions({ ...titleOnly, type: 'success', action: 'Undo', timeout: '8000' })).toBe(`{
  type: "success",
  title: "Changes saved",
  action: { label: "Undo" },
  timeout: 8000,
}`)
  })

  it('leaves out a timeout equal to the default for its type', () => {
    expect(addOptions({ ...titleOnly, timeout: '5000' })).toBe('{ title: "Changes saved" }')
    expect(addOptions({ ...titleOnly, type: 'danger', timeout: '0' })).toBe(
      '{ type: "danger", title: "Changes saved" }',
    )
    expect(addOptions({ ...titleOnly, type: 'danger', timeout: '5000' })).toBe(`{
  type: "danger",
  title: "Changes saved",
  timeout: 5000,
}`)
  })
})

describe('toastCode', () => {
  it('writes the provider, the viewport and a button that adds the toast', () => {
    expect(toastCode(titleOnly)).toBe(`function ShowToast() {
  const toast = Toast.useToast()
  return (
    <Button
      onClick={() =>
        toast.add({ title: "Changes saved" })
      }
    >
      Show toast
    </Button>
  )
}

// Once, at the root of the app
<Toast.Provider>
  <ShowToast />
  <Toast.Viewport />
</Toast.Provider>`)
  })

  it('indents a broken options object and writes a changed position', () => {
    const code = toastCode({ ...TOAST_DEFAULTS, position: 'top-center' })
    expect(code).toContain(`        toast.add({
          title: "Message sent",
          description: "Sarah Chen will be notified.",
        })`)
    expect(code).toContain('<Toast.Viewport position="top-center" />')
  })
})
