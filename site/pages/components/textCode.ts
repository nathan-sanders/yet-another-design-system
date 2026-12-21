import { jsxElement, textChildren } from '../../docs/jsxCode'

/**
 * The Text playground's state and the code it writes, as plain data so
 * `textCode.test.ts` can check it without a browser.
 */
export const SIZES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl'] as const
export const WEIGHTS = ['normal', 'semibold', 'bold'] as const
export const COLORS = ['primary', 'subtle', 'emphasized', 'danger', 'inverse', 'inherit'] as const

/** The elements the `render` control offers. `p` is the default and writes nothing. */
export const ELEMENTS = ['p', 'span', 'label', 'div'] as const

/**
 * `truncate` is `boolean | number`, so the control's choices are written as
 * the code would hold them: off, one line, or a count of lines.
 */
export const TRUNCATES = ['false', 'true', '2', '3'] as const

export const TRUNCATE_LABELS: Record<(typeof TRUNCATES)[number], string> = {
  false: 'Off',
  true: 'One line',
  '2': '2 lines',
  '3': '3 lines',
}

export interface Values {
  children: string
  render: (typeof ELEMENTS)[number]
  size: (typeof SIZES)[number]
  weight: (typeof WEIGHTS)[number]
  color: (typeof COLORS)[number]
  mono: boolean
  italic: boolean
  truncate: (typeof TRUNCATES)[number]
}

export const DEFAULTS: Values = {
  children: 'Everyone you invite can view and edit every project in this workspace.',
  render: 'p',
  size: 'base',
  weight: 'normal',
  color: 'primary',
  mono: false,
  italic: false,
  truncate: 'false',
}

/** The `truncate` prop's value for a control choice. */
export const truncateValue = (truncate: Values['truncate']) =>
  truncate === 'false' ? undefined : truncate === 'true' ? true : Number(truncate)

/**
 * The code for what the preview shows, with every default left out, as
 * someone would write it. One line while it fits; past that, one attribute a
 * line.
 */
export function textCode(values: Values) {
  return jsxElement(
    'Text',
    [
      values.render !== DEFAULTS.render && `render={<${values.render} />}`,
      values.size !== DEFAULTS.size && `size="${values.size}"`,
      values.weight !== DEFAULTS.weight && `weight="${values.weight}"`,
      values.color !== DEFAULTS.color && `color="${values.color}"`,
      values.mono && 'mono',
      values.italic && 'italic',
      values.truncate === 'true' && 'truncate',
      values.truncate !== 'true' && values.truncate !== 'false' && `truncate={${values.truncate}}`,
    ],
    values.children ? textChildren(values.children) : undefined,
  )
}
