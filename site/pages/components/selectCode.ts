import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Select playground's state and the code it writes, as plain data so
 * `selectCode.test.ts` can check it without a browser.
 */
export const SIZES = ['small', 'default', 'large'] as const

/** The stories' five apples, in the order somebody would look for them. */
export const APPLES = [
  { value: 'gala', label: 'Gala' },
  { value: 'fuji', label: 'Fuji' },
  { value: 'honeycrisp', label: 'Honeycrisp' },
  { value: 'granny-smith', label: 'Granny Smith' },
  { value: 'pink-lady', label: 'Pink Lady' },
] as const

/** The defaultValue control's empty choice. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'

export const VALUE_CHOICES = [NONE, ...APPLES.map((apple) => apple.value)]

/** The Field the preview sits in, so the select has a name. */
export const FIELD_LABEL = 'Apple'

export interface SelectValues {
  placeholder: string
  size: (typeof SIZES)[number]
  hug: boolean
  multiple: boolean
  /** One apple's value, or `NONE`. A multiple select starts with it as its only choice. */
  defaultValue: string
  invalid: boolean
  disabled: boolean
}

export const SELECT_DEFAULTS: SelectValues = {
  placeholder: 'Select…',
  size: 'default',
  hug: false,
  multiple: false,
  defaultValue: NONE,
  invalid: false,
  disabled: false,
}

/** The playground opens on the stories' placeholder rather than the bare default. */
export const PLAYGROUND_START: SelectValues = { ...SELECT_DEFAULTS, placeholder: 'Select apple…' }

const indent = (code: string, by = '  ') =>
  code
    .split('\n')
    .map((line) => by + line)
    .join('\n')

/**
 * The code for what the preview shows: the Field, the Select with every
 * default left out, and its items. The Select's opening tag is `jsxElement`'s,
 * so it breaks to one attribute a line on the same rule as every other page.
 */
export function selectCode(values: SelectValues) {
  const chosen = values.defaultValue !== NONE && values.defaultValue
  const tag = jsxElement('Select', [
    values.placeholder !== SELECT_DEFAULTS.placeholder &&
      stringAttribute('placeholder', values.placeholder),
    values.size !== SELECT_DEFAULTS.size && `size="${values.size}"`,
    values.hug && 'hug',
    values.multiple && 'multiple',
    chosen && (values.multiple ? `defaultValue={["${chosen}"]}` : `defaultValue="${chosen}"`),
    values.invalid && 'invalid',
    values.disabled && 'disabled',
  ])
  // `<Select … />` becomes an opening tag, on one line or broken.
  const open = tag.replace(/ \/>$/, '>').replace(/\n\/>$/, '\n>')
  const items = APPLES.map(
    ({ value, label }) => `<Select.Item value="${value}">${label}</Select.Item>`,
  ).join('\n')

  return `<Field label="${FIELD_LABEL}" nativeLabel={false}>
${indent(open)}
${indent(items, '    ')}
  </Select>
</Field>`
}
