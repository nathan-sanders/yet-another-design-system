import { describe, expect, it } from 'vitest'

import { contrast, resolve } from '../../styles/themeContrast'

/**
 * A progress bar is read by seeing where the fill stops, so the boundary between
 * the fill and the bare track is "visual information required to identify … the
 * state of a user interface component" under WCAG 1.4.11 — 3:1, in both themes.
 *
 * Nothing else in the suite can catch this. axe measures text against its
 * background and does not attempt non-text contrast, and a story renders a
 * failing pair just as happily as a passing one: the bar looks fine, it is only
 * *low contrast*, which is exactly the class of bug that reaches production.
 *
 * Same shape as `src/styles/nav-contrast.test.ts` — read the generated file,
 * resolve the OKLCH literals, hold each pair to what it owes.
 *
 * **This test found two shortfalls, and they were fixed in Figma rather than
 * excused here.** `ProgressBar` is the first component to paint
 * `Feedback/…/Highlight` as a large fill — everywhere else it is a 1px invalid
 * border against a page background (`Radio`, `Checkbox`, `Input`), which is a
 * different pairing — so it was the first thing to ask a `Highlight` for 3:1
 * against a neutral. Two could not give it, because they were the same step in
 * both themes while the track is not:
 *
 * - `Decorative/Yellow/Highlight` was Yellow/600 in both, and yellow is
 *   intrinsically light: 2.33:1 on a Stone/200 track. Now **Yellow/700 light,
 *   Yellow/600 dark** — 3.92 and 3.51.
 * - `Decorative/Red/Highlight` was Red/600 in both, and the dark track is a
 *   fairly light Stone/700: 2.16:1. Now **Red/600 light, Red/400 dark** — 3.79
 *   and 3.55.
 *
 * Neither is a new idea in that ramp. `Decorative/Green/Highlight` was already
 * Green/700 light and Green/600 dark, for exactly the reason Yellow now is, and
 * `Content/Danger` already steps Red/700 → Red/500 the way Red's highlight now
 * steps 600 → 400. What was new was a component asking the question.
 *
 * The change is at source — the two Figma variables, then `tokens/semantic.json`
 * and `python3 generate.py`. `Badge` does not move with them (it binds
 * `Background` and `Foreground`, never `Highlight`); the invalid borders on
 * `Checkbox`, `Radio` and `Input` do, and only in dark, where Red/400 on
 * `Input/Background` measures 6.05:1 against Red/600's 3.67.
 *
 * Lowering the threshold was never the alternative: it would have weakened all
 * eight pairs to excuse two.
 */

/** The trough every fill is drawn on. */
const TRACK = 'surface-border'

/** Each `type`, and the token its fill binds. */
const FILLS: { type: string; token: string }[] = [
  { type: 'default', token: 'input-selected' },
  { type: 'success', token: 'feedback-success-highlight' },
  { type: 'warning', token: 'feedback-warning-highlight' },
  { type: 'danger', token: 'feedback-danger-highlight' },
]

describe('ProgressBar fill contrast', () => {
  it('the mark tick clears 3:1 on the surfaces it overhangs onto', () => {
    // The tick is drawn behind the track and only its 2px overhang is visible,
    // so what it owes contrast against is the page, not the fill. That is the
    // whole reason it is not drawn on top of the bar as Astryx draws it — see
    // the `markTick` recipe.
    const tick = resolve('content-primary')
    for (const surface of ['surface-canvas', 'surface-background-primary']) {
      const against = resolve(surface)
      expect(contrast(tick.light, against.light)).toBeGreaterThanOrEqual(3)
      expect(contrast(tick.dark, against.dark)).toBeGreaterThanOrEqual(3)
    }
  })

  it('every fill clears 3:1 against the track', () => {
    const track = resolve(TRACK)
    const failures: string[] = []

    for (const { type, token } of FILLS) {
      const fill = resolve(token)

      for (const theme of ['light', 'dark'] as const) {
        const ratio = contrast(fill[theme], track[theme])
        if (ratio >= 3) continue
        failures.push(
          `  ${type} in ${theme}: ${token} (${fill[theme]}) on ` +
            `${TRACK} (${track[theme]}) is ${ratio.toFixed(2)}:1, needs 3:1`,
        )
      }
    }

    expect(
      failures,
      'A fill this close to its track cannot be read as a value. Fix the token ' +
        'in Figma and re-run `python3 generate.py` rather than lowering the bar ' +
        `here — the note at the top of this file is the worked example:\n${failures.join('\n')}`,
    ).toEqual([])
  })
})
