import { describe, expect, it } from 'vitest'

import { contrast, resolve } from '../../styles/themeContrast'

/**
 * An upcoming step's number is 12px text on its gray badge, so it owes 4.5:1
 * (WCAG 1.4.3) in both themes, at rest and on the hover step-up.
 *
 * axe renders light only, so this is the one place dark is held. It is why the
 * number moved off `Content/Subtle` (2026-12-21): on `Surface/Border` that was
 * 6.0:1 in light and 3.9:1 in dark. The doc site's live contrast table found it.
 */

/** The badge's fill at rest, and the step-up it takes under the hover wash. */
const BADGES = ['surface-border', 'action-secondary-border']

/** What `badge({ filled: false })` paints the number in. Keep in step with `Stepper.tsx`. */
const UPCOMING_NUMBER = 'content-primary'

describe('Stepper upcoming badge contrast', () => {
  it('the number clears 4.5:1 on its badge, in both themes', () => {
    const number = resolve(UPCOMING_NUMBER)
    const failures: string[] = []
    for (const badge of BADGES) {
      const fill = resolve(badge)
      for (const theme of ['light', 'dark'] as const) {
        const ratio = contrast(number[theme], fill[theme])
        if (ratio < 4.5) {
          failures.push(`${UPCOMING_NUMBER} on ${badge} in ${theme}: ${ratio.toFixed(2)}:1`)
        }
      }
    }
    expect(failures).toEqual([])
  })

  it('the recipe paints the number in the token held above', async () => {
    const { readFileSync } = await import('node:fs')
    const { join } = await import('node:path')
    const source = readFileSync(join(import.meta.dirname, 'Stepper.tsx'), 'utf8')
    const unfilled = source.match(/false: '(bg-surface-border [^']*)'/)?.[1] ?? ''
    expect(unfilled).toContain(`text-${UPCOMING_NUMBER}`)
  })
})
