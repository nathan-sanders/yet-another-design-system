import { jsxElement, typedNumber } from '../../docs/jsxCode'

/**
 * The Toast playground's state and the code it writes, as plain data so
 * `toastCode.test.ts` can check it without a browser.
 */
export const TYPES = ['default', 'success', 'danger'] as const
export const POSITIONS = ['bottom-right', 'bottom-center', 'top-right', 'top-center'] as const

export type ToastTypeValue = (typeof TYPES)[number]

export interface ToastValues {
  type: ToastTypeValue
  title: string
  description: string
  /** The action button's label; empty leaves it out. */
  action: string
  /** As typed, in milliseconds. Empty leaves it to the default for the type. */
  timeout: string
  position: (typeof POSITIONS)[number]
}

export const TOAST_DEFAULTS: ToastValues = {
  type: 'default',
  title: 'Message sent',
  description: 'Sarah Chen will be notified.',
  action: '',
  timeout: '',
  position: 'bottom-right',
}

/** What `toast.add` uses when no timeout is passed: danger waits, the rest leave at 5s. */
export const defaultTimeout = (type: ToastTypeValue) => (type === 'danger' ? 0 : 5000)

/** A string as a JavaScript literal, in double quotes like the rest of the docs' code. */
const literal = (value: string) => JSON.stringify(value)

/**
 * The options object `toast.add` is called with, defaults left out. One line
 * while it fits; past that, one option a line.
 */
export function addOptions(values: ToastValues) {
  const timeout = typedNumber(values.timeout)
  const options = [
    values.type !== TOAST_DEFAULTS.type && `type: ${literal(values.type)}`,
    `title: ${literal(values.title)}`,
    values.description && `description: ${literal(values.description)}`,
    values.action && `action: { label: ${literal(values.action)} }`,
    timeout !== undefined && timeout !== defaultTimeout(values.type) && `timeout: ${timeout}`,
  ].filter(Boolean) as string[]
  const oneLine = `{ ${options.join(', ')} }`
  return oneLine.length <= 56 ? oneLine : `{\n${options.map((o) => `  ${o},`).join('\n')}\n}`
}

/**
 * The whole composition: the provider and viewport once at the root, and a
 * button anywhere inside that adds the toast the controls describe.
 */
export function toastCode(values: ToastValues) {
  const viewport = jsxElement('Toast.Viewport', [
    values.position !== TOAST_DEFAULTS.position && `position="${values.position}"`,
  ])
  const add = `toast.add(${addOptions(values)})`.replace(/\n/g, '\n        ')
  return `function ShowToast() {
  const toast = Toast.useToast()
  return (
    <Button
      onClick={() =>
        ${add}
      }
    >
      Show toast
    </Button>
  )
}

// Once, at the root of the app
<Toast.Provider>
  <ShowToast />
  ${viewport}
</Toast.Provider>`
}
