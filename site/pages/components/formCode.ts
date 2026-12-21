import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Form playground's state and the code it writes, as plain data so
 * `formCode.test.ts` can check it without a browser.
 */
export const VALIDATION_MODES = ['onSubmit', 'onBlur', 'onChange'] as const

export interface FormPlaygroundValues {
  validationMode: (typeof VALIDATION_MODES)[number]
  /** The server's message for the email field. Empty means no `errors` at all. */
  emailError: string
  ariaLabel: string
}

export const FORM_DEFAULTS: FormPlaygroundValues = {
  validationMode: 'onSubmit',
  emailError: '',
  ariaLabel: 'Sign up',
}

/** The fields inside the preview's form, as the code writes them. */
export const FORM_FIELDS = `<Field name="name" label="Full name">
  <Input required autoComplete="name" placeholder="Ada Lovelace" />
</Field>
<Field name="email" label="Email" description="We'll only use it to sign you in">
  <Input type="email" required autoComplete="email" placeholder="ada@example.com" />
</Field>
<Form.Actions>
  <Button appearance="secondary">Cancel</Button>
  <Button type="submit">Create account</Button>
</Form.Actions>`

/** Indents every line of a block by two spaces. */
const indent = (block: string) => block.replace(/^/gm, '  ')

/**
 * The opening tag through `jsxElement`, so it keeps the one-line-then-one-
 * attribute-a-line rule, with the self-closing end turned into an open one.
 */
function openTag(name: string, attributes: Parameters<typeof jsxElement>[1]) {
  return jsxElement(name, attributes).replace(/ ?\/>$/, '>')
}

/**
 * The code for what the preview shows: the whole form, since a Form is the
 * Fields inside it. `onFormSubmit` is always written (without it, submitting
 * navigates the page); the rest only when they differ from the default.
 * `errors` comes from state, as the record asks: a fresh object every render
 * would undo a field clearing its own entry.
 */
export function formCode(values: FormPlaygroundValues) {
  const state = values.emailError
    ? `const [errors, setErrors] = useState<FormErrors>({\n  email: ${JSON.stringify(values.emailError)},\n})\n\n`
    : ''
  const open = openTag('Form', [
    values.validationMode !== FORM_DEFAULTS.validationMode &&
      `validationMode="${values.validationMode}"`,
    values.emailError && 'errors={errors}',
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
    'onFormSubmit={save}',
  ])
  return `${state}${open}\n${indent(FORM_FIELDS)}\n</Form>`
}
