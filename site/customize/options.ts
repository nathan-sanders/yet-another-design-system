/**
 * Everything the Customize panel can set, and the values each option takes.
 * The modes mirror the generated stylesheet (`src/styles/theme.css`): nine
 * neutral ramps, 36 primary modes, 37 navigation modes and four radius sets.
 */

const HUES = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
] as const

export const NEUTRALS = [
  'stone',
  'taupe',
  'mauve',
  'mist',
  'olive',
  'slate',
  'gray',
  'zinc',
  'neutral',
] as const

/** Neutral first, then the hues around the wheel, each followed by its inverse. */
export const PRIMARIES = ['neutral', ...HUES].flatMap((hue) => [hue, `${hue}-inverse`])

/** Canvas (the default, which follows light and dark), then the same pairs. */
export const NAV_THEMES = ['canvas', ...PRIMARIES]

export const RADII = ['default', 'soft', 'round', 'sharp'] as const

export const PAGES = ['contained', 'floating'] as const
export type PageStyle = (typeof PAGES)[number]

/**
 * The font pairs on offer. The library ships one pair (Inter and Geist Mono);
 * the others load on the site only and are swapped in through `--font-sans`
 * and `--font-mono`, the two variables the type scale reads.
 */
export const FONTS = [
  { key: 'inter', label: 'Inter / Geist Mono', sans: null, mono: null },
  {
    key: 'geist',
    label: 'Geist / Geist Mono',
    sans: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
    mono: null,
  },
  {
    key: 'plex',
    label: 'IBM Plex Sans / Mono',
    sans: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  {
    key: 'system',
    label: 'System UI / ui-monospace',
    sans: 'system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },
] as const
export type FontKey = (typeof FONTS)[number]['key']

/**
 * The files a pair needs beyond the library's own, fetched the first time the
 * pair is picked, so a visitor who never picks it never downloads it. Inter's
 * three weights are the type scale's normal, semibold and bold.
 */
export const FONT_FILES: Partial<Record<FontKey, () => Promise<unknown>>> = {
  geist: () => import('@fontsource-variable/geist'),
  plex: () =>
    Promise.all([
      import('@fontsource/ibm-plex-sans/400.css'),
      import('@fontsource/ibm-plex-sans/600.css'),
      import('@fontsource/ibm-plex-sans/700.css'),
      import('@fontsource/ibm-plex-mono/400.css'),
      import('@fontsource/ibm-plex-mono/600.css'),
      import('@fontsource/ibm-plex-mono/700.css'),
    ]),
}

export interface Settings {
  font: FontKey
  neutral: string
  primary: string
  nav: string
  navFloating: boolean
  radius: string
  frame: boolean
  page: PageStyle
}

/** The library's defaults, which Figma's panel shows and Reset returns to. */
export const DEFAULTS: Settings = {
  font: 'inter',
  neutral: 'stone',
  primary: 'neutral',
  nav: 'canvas',
  navFloating: false,
  radius: 'default',
  frame: true,
  page: 'contained',
}

/** "blue-inverse" reads "Blue Inverse". */
export function title(value: string) {
  return value
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ')
}

function pick<T>(values: readonly T[]): T {
  return values[Math.floor(Math.random() * values.length)]
}

/** A random theme, every option at once. */
export function shuffle(): Settings {
  return {
    font: pick(FONTS).key,
    neutral: pick(NEUTRALS),
    primary: pick(PRIMARIES),
    nav: pick(NAV_THEMES),
    navFloating: Math.random() < 0.5,
    radius: pick(RADII),
    frame: Math.random() < 0.75,
    page: pick(PAGES),
  }
}
