import { describe, expect, it } from 'vitest'

import { SKELETON_DEFAULTS, skeletonCode } from './skeletonCode'

describe('skeletonCode', () => {
  it('leaves every default out but the size, which the caller always sets', () => {
    expect(skeletonCode(SKELETON_DEFAULTS)).toBe('<Skeleton className="h-6 w-40" />')
  })

  it('writes the props a caller changed, in the order the table lists them', () => {
    expect(skeletonCode({ appearance: 'subtle', inverse: true, shape: 'Avatar' })).toBe(
      '<Skeleton appearance="subtle" inverse className="size-9 rounded-full" />',
    )
  })
})
