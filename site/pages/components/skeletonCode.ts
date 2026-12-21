import { jsxElement } from '../../docs/jsxCode'

/**
 * The Skeleton playground's state and the code it writes, as plain data so
 * `skeletonCode.test.ts` can check it without a browser.
 */
export const APPEARANCES = ['default', 'subtle'] as const

/**
 * Size and shape are `className`, as in shadcn: the shapes the stories draw,
 * by what each one stands in for.
 */
export const SHAPES = {
  'Text line': 'h-6 w-40',
  Avatar: 'size-9 rounded-full',
  Pill: 'h-8 w-24 rounded-full',
  Block: 'h-24 w-40 rounded-lg',
} as const

export type SkeletonShape = keyof typeof SHAPES

export interface SkeletonValues {
  appearance: (typeof APPEARANCES)[number]
  inverse: boolean
  shape: SkeletonShape
}

export const SKELETON_DEFAULTS: SkeletonValues = {
  appearance: 'default',
  inverse: false,
  shape: 'Text line',
}

/** The code for what the preview shows, with every default left out. */
export function skeletonCode(values: SkeletonValues) {
  return jsxElement('Skeleton', [
    values.appearance !== SKELETON_DEFAULTS.appearance && `appearance="${values.appearance}"`,
    values.inverse && 'inverse',
    `className="${SHAPES[values.shape]}"`,
  ])
}
