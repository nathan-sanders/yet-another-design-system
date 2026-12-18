/**
 * The Radius page's two tables. `radiusScale.test.ts` reads `theme.css` and
 * fails if a step's value or a role's step in any mode stops matching, so the
 * tables can't go stale against the tokens.
 */

export interface RadiusStep {
  /** The step's name: `--radius-${step}`, `rounded-${step}`. */
  step: string
  /** In px, as Figma shows it. */
  px: number
  /**
   * The sample's one rounded corner, written out whole so Tailwind finds it.
   * One corner rather than four, so even `full` reads as a curve.
   */
  sample: string
}

export const RADIUS_SCALE: readonly RadiusStep[] = [
  { step: 'none', px: 0, sample: 'rounded-tl-none' },
  { step: '2xs', px: 2, sample: 'rounded-tl-2xs' },
  { step: 'xs', px: 4, sample: 'rounded-tl-xs' },
  { step: 'sm', px: 6, sample: 'rounded-tl-sm' },
  { step: 'md', px: 8, sample: 'rounded-tl-md' },
  { step: 'lg', px: 12, sample: 'rounded-tl-lg' },
  { step: 'xl', px: 16, sample: 'rounded-tl-xl' },
  { step: '2xl', px: 24, sample: 'rounded-tl-2xl' },
  { step: '3xl', px: 32, sample: 'rounded-tl-3xl' },
  { step: '4xl', px: 40, sample: 'rounded-tl-4xl' },
  { step: 'full', px: 9999, sample: 'rounded-tl-full' },
]

export const RADIUS_MODES = ['default', 'soft', 'round', 'sharp'] as const
export type RadiusMode = (typeof RADIUS_MODES)[number]

export interface RadiusRole {
  /** The role as Figma names it. */
  name: string
  /** `--shape-${token}`, `rounded-${token}`. */
  token: string
  /** The step each mode points the role at. */
  steps: Record<RadiusMode, string>
}

export const RADIUS_ROLES: readonly RadiusRole[] = [
  {
    name: 'Button',
    token: 'button',
    steps: { default: 'md', soft: 'lg', round: '2xl', sharp: 'xs' },
  },
  {
    name: 'Input',
    token: 'input',
    steps: { default: 'md', soft: 'lg', round: '2xl', sharp: 'xs' },
  },
  {
    name: 'Input Inner',
    token: 'input-inner',
    steps: { default: 'sm', soft: 'md', round: 'xl', sharp: '2xs' },
  },
  {
    name: 'Input Checkbox',
    token: 'input-checkbox',
    steps: { default: 'sm', soft: 'sm', round: 'sm', sharp: '2xs' },
  },
  {
    name: 'Container Outer',
    token: 'container-outer',
    steps: { default: 'lg', soft: 'xl', round: '2xl', sharp: 'xs' },
  },
  {
    name: 'Container Inner',
    token: 'container-inner',
    steps: { default: 'md', soft: 'lg', round: 'xl', sharp: '2xs' },
  },
  {
    name: 'Bubble',
    token: 'bubble',
    steps: { default: 'xl', soft: '2xl', round: '2xl', sharp: 'xs' },
  },
  {
    name: 'Bubble Tip',
    token: 'bubble-tip',
    steps: { default: 'xs', soft: 'sm', round: 'sm', sharp: 'none' },
  },
]

/** A step's px, for the Roles table: `md` is 8. */
export const stepPx = (step: string) => RADIUS_SCALE.find((s) => s.step === step)?.px
