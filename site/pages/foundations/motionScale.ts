/**
 * The Motion page's numbers. `motionScale.test.ts` reads `theme.css` and fails
 * if a duration or the easing curve stops matching, so the page can't go stale
 * against the tokens.
 */

export interface Duration {
  /** `--transition-duration-${token}`, `duration-${token}`. */
  token: string
  ms: number
}

export const DURATIONS: readonly Duration[] = [
  { token: 'fast-min', ms: 130 },
  { token: 'fast', ms: 175 },
  { token: 'fast-max', ms: 230 },
  { token: 'medium-min', ms: 310 },
  { token: 'medium', ms: 410 },
  { token: 'medium-max', ms: 550 },
  { token: 'slow-min', ms: 730 },
  { token: 'slow', ms: 975 },
  { token: 'slow-max', ms: 1300 },
]

/** The longest bar, at `slow-max`, as the frame draws it. Every other bar is in proportion. */
export const BAR_MAX_PX = 360
export const barPx = (ms: number) =>
  Math.round((ms / DURATIONS[DURATIONS.length - 1].ms) * BAR_MAX_PX)

const ms = (token: string) => DURATIONS.find((d) => d.token === token)!.ms

export interface Tier {
  tier: 'fast' | 'medium' | 'slow'
  min: number
  value: number
  max: number
}

export const TIERS: readonly Tier[] = (['fast', 'medium', 'slow'] as const).map((tier) => ({
  tier,
  min: ms(`${tier}-min`),
  value: ms(tier),
  max: ms(`${tier}-max`),
}))

/** `--ease-standard`, the one curve. */
export const EASE_STANDARD = [0.24, 1, 0.4, 1] as const
export const easeCss = `cubic-bezier(${EASE_STANDARD.join(', ')})`
