import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Kbd playground's state and the code it writes, as plain data so
 * `kbdCode.test.ts` can check it without a browser.
 */
export interface KbdValues {
  keys: string
  /** Empty leaves the prop out, and the name is built from the keys. */
  label: string
}

export const KBD_DEFAULTS: KbdValues = {
  keys: 'mod+k',
  label: '',
}

/** The code for what the preview shows. `keys` is required, so it is always written. */
export function kbdCode(values: KbdValues) {
  return jsxElement('Kbd', [
    stringAttribute('keys', values.keys),
    values.label && stringAttribute('label', values.label),
  ])
}
