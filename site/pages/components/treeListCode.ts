import type { TreeListItem } from '../../../src/components/TreeList'
import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The TreeList playground's state and the code it writes, as plain data so
 * `treeListCode.test.ts` can check it without a browser.
 */

/** The stories' project tree. */
export const FILES: TreeListItem[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      {
        id: 'components',
        label: 'components',
        children: [
          { id: 'button', label: 'Button.tsx' },
          { id: 'card', label: 'Card.tsx' },
        ],
      },
      { id: 'lib', label: 'lib', children: [{ id: 'cn', label: 'cn.ts' }] },
      { id: 'app', label: 'App.tsx' },
    ],
  },
  { id: 'public', label: 'public', children: [{ id: 'favicon', label: 'favicon.ico' }] },
  { id: 'readme', label: 'README.md' },
]

export const FILES_CODE = `const files = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "components",
        label: "components",
        children: [
          { id: "button", label: "Button.tsx" },
          { id: "card", label: "Card.tsx" },
        ],
      },
      { id: "lib", label: "lib", children: [{ id: "cn", label: "cn.ts" }] },
      { id: "app", label: "App.tsx" },
    ],
  },
  { id: "public", label: "public", children: [{ id: "favicon", label: "favicon.ico" }] },
  { id: "readme", label: "README.md" },
]`

/** The choices for which parents start open, by the name the control shows. */
export const EXPANDED = {
  None: [],
  src: ['src'],
  'src, components': ['src', 'components'],
} as const satisfies Record<string, readonly string[]>
export const EXPANDED_CHOICES = Object.keys(EXPANDED) as (keyof typeof EXPANDED)[]

export const NONE = 'None'
/** Rows a reader can start selected: a leaf at each depth. */
export const SELECTED_CHOICES = [NONE, 'app', 'button', 'readme'] as const

export interface TreeListValues {
  ariaLabel: string
  header: string
  guides: boolean
  defaultExpandedIds: keyof typeof EXPANDED
  defaultSelectedId: (typeof SELECTED_CHOICES)[number]
}

export const TREE_DEFAULTS: TreeListValues = {
  ariaLabel: 'Project files',
  header: '',
  guides: true,
  defaultExpandedIds: 'src, components',
  defaultSelectedId: NONE,
}

const list = (ids: readonly string[]) => `{[${ids.map((id) => `'${id}'`).join(', ')}]}`

/** The code for what the preview shows: the data, then the tree with what changed. */
export function treeListCode(values: TreeListValues) {
  const expanded = EXPANDED[values.defaultExpandedIds]
  const element = jsxElement('TreeList', [
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
    values.header && stringAttribute('header', values.header),
    'items={files}',
    !values.guides && 'guides={false}',
    expanded.length > 0 && `defaultExpandedIds=${list(expanded)}`,
    values.defaultSelectedId !== NONE && `defaultSelectedId="${values.defaultSelectedId}"`,
  ])
  return `${FILES_CODE}\n\n${element}`
}
