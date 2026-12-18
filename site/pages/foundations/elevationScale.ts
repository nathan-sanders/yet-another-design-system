/**
 * The Elevation page's tables. `elevationScale.test.ts` reads `theme.css` and
 * fails if a shadow's offset or blur, or a blur step, stops matching, so the
 * tables can't go stale against the tokens.
 */

export interface Shadow {
  /** `--shadow-${token}`, `shadow-${token}`. */
  token: string
  /** The Figma effect style under `Elevation/Drop Shadow`. */
  figma: string
  x: number
  y: number
  blur: number
  /** The components that use it, as the frame lists them. Empty for none yet. */
  usedIn: string
  /** The demo tile's class, written out whole so Tailwind finds it. */
  className: string
}

export const SHADOWS: readonly Shadow[] = [
  {
    token: 'extra-low',
    figma: 'Extra Low',
    x: 0,
    y: 1,
    blur: 2,
    usedIn: 'Kbd',
    className: 'shadow-extra-low',
  },
  {
    token: 'low',
    figma: 'Low',
    x: 0,
    y: 2,
    blur: 4,
    usedIn:
      'App Shell, Calendar, Card, Carousel, Chat, Content Block, Nav, Panel, Segmented Control, Token, Tooltip',
    className: 'shadow-low',
  },
  {
    token: 'low-top',
    figma: 'Low - Top',
    x: 0,
    y: -2,
    blur: 4,
    usedIn: '',
    className: 'shadow-low-top',
  },
  {
    token: 'medium',
    figma: 'Medium',
    x: 0,
    y: 8,
    blur: 16,
    usedIn:
      'Autocomplete, Banner, Calendar, Chart, Chat, Combobox, Dialog, Drag and Drop, Menu, Popover, Select, Toast',
    className: 'shadow-medium',
  },
  {
    token: 'medium-top',
    figma: 'Medium - Top',
    x: 0,
    y: -8,
    blur: 16,
    usedIn: '',
    className: 'shadow-medium-top',
  },
  {
    token: 'high',
    figma: 'High',
    x: 0,
    y: 16,
    blur: 32,
    usedIn: 'Dialog',
    className: 'shadow-high',
  },
  {
    token: 'high-top',
    figma: 'High - Top',
    x: 0,
    y: -16,
    blur: 32,
    usedIn: 'Bottom Drawer, mobile navigation',
    className: 'shadow-high-top',
  },
  {
    token: 'high-right',
    figma: 'High - Right',
    x: 16,
    y: 0,
    blur: 32,
    usedIn: 'Drawer from the left',
    className: 'shadow-high-right',
  },
  {
    token: 'high-left',
    figma: 'High - Left',
    x: -16,
    y: 0,
    blur: 32,
    usedIn: 'Drawer from the right',
    className: 'shadow-high-left',
  },
]

/** The demo's two rows: the four heights, then the directional variants. */
export const HEIGHTS = ['extra-low', 'low', 'medium', 'high']
export const DIRECTIONAL = ['low-top', 'medium-top', 'high-top', 'high-right', 'high-left']

export interface InsetShadow {
  /** `--inset-shadow-${side}`, `inset-shadow-${side}`. */
  side: string
  className: string
}

export const INSET_SHADOWS: readonly InsetShadow[] = [
  { side: 'top', className: 'inset-shadow-top' },
  { side: 'bottom', className: 'inset-shadow-bottom' },
  { side: 'left', className: 'inset-shadow-left' },
  { side: 'right', className: 'inset-shadow-right' },
]

export interface BlurStep {
  step: string
  px: number
}

export const BLUR_SCALE: readonly BlurStep[] = [
  { step: 'xs', px: 4 },
  { step: 'sm', px: 8 },
  { step: 'md', px: 12 },
  { step: 'lg', px: 16 },
  { step: 'xl', px: 24 },
  { step: '2xl', px: 40 },
  { step: '3xl', px: 64 },
]
