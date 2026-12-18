/**
 * The All tokens page's numbers. `tokenCollections.test.ts` reads `tokens/*.json`,
 * `theme.css` and the code that uses them, and fails if a count, a mode, a
 * switch value or a claim on the page stops holding.
 */

export interface Collection {
  /** As Figma names the variable collection. */
  name: string
  /** The `tokens/*.json` export it lands in. Neutral Palette has none: generate.py derives it. */
  file?: string
  variables: number
  /** Modes in Figma. */
  figmaModes: number
  /** Modes in code, where the Figma plan holds fewer than code ships. */
  codeModes?: number
  /** The Modes cell, in the frame's words. */
  modes: string
}

export const COLLECTIONS: readonly Collection[] = [
  { name: 'Semantic Theme', file: 'semantic', variables: 199, figmaModes: 2, modes: 'Light, Dark' },
  { name: 'Tailwind Colors', file: 'primitives', variables: 288, figmaModes: 1, modes: '1' },
  { name: 'Design Tokens', file: 'dimensions', variables: 273, figmaModes: 1, modes: '1' },
  { name: 'Neutral Palette', variables: 11, figmaModes: 9, modes: '9' },
  {
    name: 'Primary Theme',
    file: 'primary',
    variables: 10,
    figmaModes: 10,
    codeModes: 36,
    modes: '10 (plan cap; 36 in code)',
  },
  {
    name: 'Navigation Theme',
    file: 'navigation',
    variables: 7,
    figmaModes: 9,
    codeModes: 37,
    modes: '9 (plan-limited; 37 in code)',
  },
  {
    name: 'Border Radius',
    file: 'radius',
    variables: 8,
    figmaModes: 4,
    modes: 'Default, Soft, Round, Sharp',
  },
]

/** `data-neutral`'s values, default first, in the frame's order. */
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

export const RADIUS_MODES = ['default', 'soft', 'round', 'sharp'] as const

/** The theme switches that also work on a section, not only on `<html>`. */
export const SECTION_SWITCHES = ['dark', 'data-neutral', 'data-primary-theme', 'data-radius']
/** And the one that is read at the root only. */
export const ROOT_ONLY_SWITCHES = ['data-nav-theme']

/** Tokens the page's examples name, which must exist. */
export const EXAMPLE_TOKENS = [
  '--color-surface-border',
  '--color-content-subtle',
  '--radius-container-outer',
  '--shadow-low',
  '--spacing',
]
