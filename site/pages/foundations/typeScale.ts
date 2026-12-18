/**
 * The Typography page's Scale table: each step Figma carries, with its size
 * and line height in px as `theme.css` sets them. `typeScale.test.ts` reads
 * `theme.css` and fails when a number here stops matching it, so the table
 * cannot drift from the tokens it documents.
 */
export interface TypeStep {
  /** The utility, which is also the token's name: `text-base` sets `--text-base`. */
  token: string
  size: number
  lineHeight: number
  /** What the specimen says: shorter as the step grows, so it fits the column. */
  specimen: string
  /** The specimen's classes. Written out whole, so Tailwind finds them. */
  className: string
}

const SENTENCE = 'The quick brown fox jumps'
const SHORTER = 'The quick brown fox'
const SHORTEST = 'Quick fox'

/*
 * From 3xl up, Figma's text styles carry −2% letter spacing. theme.css sets it
 * as --text-*--letter-spacing beside the size, so the text-* class alone
 * tracks the specimen.
 */
export const TYPE_SCALE: readonly TypeStep[] = [
  { token: 'text-xs', size: 10, lineHeight: 16, specimen: SENTENCE, className: 'text-xs' },
  { token: 'text-sm', size: 12, lineHeight: 20, specimen: SENTENCE, className: 'text-sm' },
  { token: 'text-base', size: 14, lineHeight: 24, specimen: SENTENCE, className: 'text-base' },
  { token: 'text-lg', size: 16, lineHeight: 28, specimen: SENTENCE, className: 'text-lg' },
  { token: 'text-xl', size: 18, lineHeight: 32, specimen: SENTENCE, className: 'text-xl' },
  { token: 'text-2xl', size: 24, lineHeight: 32, specimen: SENTENCE, className: 'text-2xl' },
  {
    token: 'text-3xl',
    size: 30,
    lineHeight: 36,
    specimen: SHORTER,
    className: 'text-3xl',
  },
  {
    token: 'text-4xl',
    size: 36,
    lineHeight: 40,
    specimen: SHORTER,
    className: 'text-4xl',
  },
  {
    token: 'text-5xl',
    size: 48,
    lineHeight: 48,
    specimen: SHORTEST,
    className: 'text-5xl',
  },
  {
    token: 'text-6xl',
    size: 60,
    lineHeight: 60,
    specimen: SHORTEST,
    className: 'text-6xl',
  },
]
