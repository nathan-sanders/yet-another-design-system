/**
 * The Spacing page's Scale table. Spacing is one token, `--spacing`, and
 * every step is a multiple of it, so a step's value is worked out here
 * rather than written down; `spacingScale.test.ts` fails if `theme.css`'s
 * base stops being the 4px this assumes.
 */
export const SPACING_BASE_PX = 4

export interface SpacingStep {
  /** The multiplier, as the utility writes it: `1.5` in `p-1.5`. */
  step: string
  /**
   * The bar's width, which is the step itself, so the bar moves if the scale
   * does. Written out whole, so Tailwind finds it.
   */
  bar: string
}

export const SPACING_SCALE: readonly SpacingStep[] = [
  { step: '0.5', bar: 'w-0.5' },
  { step: '1', bar: 'w-1' },
  { step: '1.5', bar: 'w-1.5' },
  { step: '2', bar: 'w-2' },
  { step: '2.5', bar: 'w-2.5' },
  { step: '3', bar: 'w-3' },
  { step: '4', bar: 'w-4' },
  { step: '5', bar: 'w-5' },
  { step: '6', bar: 'w-6' },
  { step: '8', bar: 'w-8' },
  { step: '10', bar: 'w-10' },
  { step: '12', bar: 'w-12' },
  { step: '16', bar: 'w-16' },
  { step: '20', bar: 'w-20' },
  { step: '24', bar: 'w-24' },
]

/** A step in px: `2.5` is 10. */
export const px = (step: string) => Number(step) * SPACING_BASE_PX

/** Figma names the variable after the utility, with a dash for the point: `spacing/2-5`. */
export const figmaVariable = (step: string) => `spacing/${step.replace('.', '-')}`
