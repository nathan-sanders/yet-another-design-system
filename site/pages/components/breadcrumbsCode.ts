import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Breadcrumbs playground's state and the code it writes, as plain data so
 * `breadcrumbsCode.test.ts` can check it without a browser.
 */
export const SEPARATORS = ['slash', 'chevron', 'arrow', 'dot'] as const

/** The trail every story starts with. The last crumb has no href: it is the page you are on. */
export const CRUMBS = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: undefined, label: 'My Project' },
] as const

/** Breadcrumbs' own landmark name. */
export const DEFAULT_LABEL = 'Breadcrumb'

export interface BreadcrumbsValues {
  separator: (typeof SEPARATORS)[number]
  ariaLabel: string
  /** `Breadcrumbs.Item`'s: a house on the first crumb, as the stories put it. */
  startIcon: boolean
  /** `Breadcrumbs.Item`'s: the middle crumb disabled. */
  disabled: boolean
}

export const BREADCRUMBS_DEFAULTS: BreadcrumbsValues = {
  separator: 'slash',
  ariaLabel: DEFAULT_LABEL,
  startIcon: false,
  disabled: false,
}

/** One crumb's line, as the playground renders it. */
function crumbCode(index: number, values: BreadcrumbsValues) {
  const crumb = CRUMBS[index]
  return jsxElement(
    'Breadcrumbs.Item',
    [
      crumb.href && `href="${crumb.href}"`,
      index === 0 && values.startIcon && 'startIcon={House}',
      index === 1 && values.disabled && 'disabled',
    ],
    crumb.label,
  )
}

/**
 * The whole trail: the root with its changed props, then one crumb a line.
 * `separator` and `aria-label` are left out at their defaults.
 */
export function breadcrumbsCode(values: BreadcrumbsValues) {
  const open = jsxElement('Breadcrumbs', [
    values.separator !== 'slash' && `separator="${values.separator}"`,
    values.ariaLabel !== DEFAULT_LABEL && stringAttribute('aria-label', values.ariaLabel),
  ])
    // jsxElement writes a self-closing tag; this one holds the crumbs.
    .replace(/ \/>$/, '>')
    .replace(/\n\/>$/, '\n>')
  const crumbs = CRUMBS.map((_, index) => `  ${crumbCode(index, values)}`).join('\n')
  return `${open}\n${crumbs}\n</Breadcrumbs>`
}
