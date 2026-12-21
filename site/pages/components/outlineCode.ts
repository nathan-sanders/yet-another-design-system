import type { OutlineItem } from '../../../src/components/Outline'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Outline playground's state and the code it writes, as plain data so
 * `outlineCode.test.ts` can check it without a browser.
 */

/** The stories' fixture: five headings, one of them a subsection. */
export const DOCS: OutlineItem[] = [
  { id: 'overview', label: 'Overview', level: 2 },
  { id: 'installation', label: 'Installation', level: 2 },
  { id: 'theming', label: 'Theming', level: 2 },
  { id: 'tokens', label: 'Tokens', level: 3 },
  { id: 'accessibility', label: 'Accessibility', level: 2 },
]

/** The DeepNesting story's: every indent from level 1 to 4. */
export const NESTED: OutlineItem[] = [
  { id: 'introduction', label: 'Introduction', level: 1 },
  { id: 'concepts', label: 'Core concepts', level: 2 },
  { id: 'n-tokens', label: 'Tokens', level: 3 },
  { id: 'color', label: 'Color', level: 4 },
  { id: 'spacing', label: 'Spacing', level: 4 },
  { id: 'components', label: 'Components', level: 2 },
  { id: 'primitives', label: 'Primitives', level: 3 },
  { id: 'patterns', label: 'Patterns', level: 3 },
  { id: 'resources', label: 'Resources', level: 1 },
]

/** The items control's choices, by the name the code calls them, and the heading each marks first. */
export const DATASETS = { docs: DOCS, nested: NESTED } as const
export const FIRST_ACTIVE: Record<keyof typeof DATASETS, string> = {
  docs: 'theming',
  nested: 'color',
}

/** A dataset as a caller would declare it. `level` is left out where it is the default, 2. */
export function itemsCode(name: keyof typeof DATASETS) {
  const rows = DATASETS[name].map(
    (item) =>
      `  { id: "${item.id}", label: "${item.label}"${item.level && item.level !== 2 ? `, level: ${item.level}` : ''} },`,
  )
  return `const ${name} = [\n${rows.join('\n')}\n]`
}

export const SIZES = ['default', 'small'] as const

/** The empty choice for `defaultActiveId`: the Select control reads an empty string as no selection. */
export const NONE = 'None'

export const DEFAULT_LABEL = 'Table of contents'

export interface OutlineValues {
  items: keyof typeof DATASETS
  size: (typeof SIZES)[number]
  defaultActiveId: string
  ariaLabel: string
  /** As typed: empty or 0 means the prop is left out. */
  offset: string
  scrollOnClick: boolean
}

export const OUTLINE_DEFAULTS: OutlineValues = {
  items: 'docs',
  size: 'default',
  defaultActiveId: 'theming',
  ariaLabel: DEFAULT_LABEL,
  offset: '0',
  scrollOnClick: true,
}

/**
 * The code for what the preview shows. `items` is always written; the rest
 * only when they differ from the component's defaults. An empty label is
 * left out, as the preview leaves it to the default.
 */
export function outlineCode(values: OutlineValues) {
  const offset = typedNumber(values.offset)
  return jsxElement('Outline', [
    `items={${values.items}}`,
    values.size !== 'default' && `size="${values.size}"`,
    values.defaultActiveId !== NONE && stringAttribute('defaultActiveId', values.defaultActiveId),
    offset !== undefined && offset !== 0 && `offset={${offset}}`,
    !values.scrollOnClick && 'scrollOnClick={false}',
    values.ariaLabel &&
      values.ariaLabel !== DEFAULT_LABEL &&
      stringAttribute('aria-label', values.ariaLabel),
  ])
}
