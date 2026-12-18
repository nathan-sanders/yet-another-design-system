import type { IconProps } from '../../../src/components/Icon'

/**
 * The Icons page's Sizes table. `iconSizes.test.ts` reads `Icon.tsx` and
 * `theme.css`, and fails if a size's utility or the stroke weight the page
 * describes stops matching.
 */
export interface IconSize {
  /** As Figma's Size property names it. */
  name: string
  prop: NonNullable<IconProps['size']>
  px: number
  utility: string
}

export const ICON_SIZES: readonly IconSize[] = [
  { name: 'Small', prop: 'small', px: 14, utility: 'size-3.5' },
  { name: 'Base', prop: 'base', px: 16, utility: 'size-4' },
  { name: 'Large', prop: 'large', px: 20, utility: 'size-5' },
  { name: 'X-Large', prop: 'x-large', px: 24, utility: 'size-6' },
]

export const STROKE_WEIGHT = 1.5
