import { jsxElement } from '../../docs/jsxCode'

/**
 * The Divider playground's state and the code it writes, as plain data so
 * `dividerCode.test.ts` can check it without a browser.
 */
export const ORIENTATIONS = ['horizontal', 'vertical'] as const
export const LINE_STYLES = ['solid', 'dashed'] as const
export const EMPHASES = ['default', 'emphasized'] as const

export interface DividerValues {
  orientation: (typeof ORIENTATIONS)[number]
  lineStyle: (typeof LINE_STYLES)[number]
  emphasis: (typeof EMPHASES)[number]
}

export const DIVIDER_DEFAULTS: DividerValues = {
  orientation: 'horizontal',
  lineStyle: 'solid',
  emphasis: 'default',
}

/** The code for what the preview shows, with every default left out. */
export function dividerCode(values: DividerValues) {
  return jsxElement('Divider', [
    values.orientation !== DIVIDER_DEFAULTS.orientation && `orientation="${values.orientation}"`,
    values.lineStyle !== DIVIDER_DEFAULTS.lineStyle && `lineStyle="${values.lineStyle}"`,
    values.emphasis !== DIVIDER_DEFAULTS.emphasis && `emphasis="${values.emphasis}"`,
  ])
}
