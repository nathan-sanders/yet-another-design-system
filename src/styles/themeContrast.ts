import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Token contrast for node tests: resolve a semantic token to the primitive it
 * paints in light and in dark by reading the generated `theme.css`, then
 * measure two primitives by WCAG 2.1. A component's `contrast.test.ts` holds its
 * pairs with these (ProgressBar, Stepper), so a token that moves at source
 * moves the measurement too. Node only: it reads the file from disk.
 *
 * `nav-contrast.test.ts` and `primary-contrast.test.ts` resolve across every
 * mode of their own collection and keep their own copies of the color math.
 */

const THEME = readFileSync(join(import.meta.dirname, 'theme.css'), 'utf8')

/** `--color-blue-50: oklch(97% 0.014 254.604)` → the literal, by name. */
const primitives = new Map(
  [...THEME.matchAll(/^\s*--color-([a-z0-9-]+):\s*(oklch\([^)]*\));/gm)].map(
    ([, name, value]) => [name, value] as const,
  ),
)

/**
 * OKLCH → linear sRGB, via OKLab. The inverse of what `generate.py` emits, and
 * the same function `nav-contrast.test.ts` uses.
 *
 * The matrix already lands in *linear* sRGB, so there is no gamma decode to do
 * afterwards — running one anyway inflates every ratio and would quietly turn
 * this test into a rubber stamp. `oklch(100% 0 none)` is real (white and black
 * carry no hue), and `none` has to become 0 rather than NaN.
 */
function linearRgb(oklch: string): [number, number, number] {
  const [lRaw, c, hDeg] = oklch
    .slice('oklch('.length, -1)
    .split(/\s+/)
    .map((part) => (part === 'none' ? 0 : Number.parseFloat(part)))
  const l = oklch.includes('%') ? lRaw / 100 : lRaw
  const h = (hDeg * Math.PI) / 180
  const a = c * Math.cos(h)
  const b = c * Math.sin(h)

  const lms = [
    (l + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    (l - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    (l - 0.0894841775 * a - 1.291485548 * b) ** 3,
  ]
  return [
    4.0767416621 * lms[0] - 3.3077115913 * lms[1] + 0.2309699292 * lms[2],
    -1.2684380046 * lms[0] + 2.6097574011 * lms[1] - 0.3413193965 * lms[2],
    -0.0041960863 * lms[0] - 0.7034186147 * lms[1] + 1.707614701 * lms[2],
  ]
}

/** WCAG 2.1 relative luminance. */
function luminance(primitive: string): number {
  const oklch = primitives.get(primitive)
  if (!oklch) throw new Error(`--color-${primitive} is not in theme.css`)
  const [r, g, b] = linearRgb(oklch).map((channel) => Math.min(Math.max(channel, 0), 1))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

export type Themed = { light: string; dark: string }

/**
 * The semantic tokens the component paints, resolved to primitives by reading
 * `theme.css` rather than by copying `tokens/semantic.json` — so a token that
 * moves at source moves here too.
 *
 * `--surface-border: var(--neutral-200)` in `:root` and `var(--neutral-700)` in
 * `.dark`, and the neutral tier is nine ramps deep. `Stone` is the default, and
 * it is the one the stories render, so it is the one measured. The other eight
 * are the same eleven steps of a different hue at near-identical lightness —
 * which is the property that makes the tier swappable at all.
 */
export function resolve(token: string): Themed {
  const block = (selector: RegExp): string => {
    const match = THEME.match(selector)
    if (!match) throw new Error(`no block matched ${selector}`)
    return match[1]
  }

  /**
   * Follow the aliases down to a primitive. A semantic can point at another
   * semantic (`--feedback-warning-highlight: var(--decorative-yellow-highlight)`),
   * at the neutral tier (`var(--neutral-200)`), at the primary theme
   * (`var(--primary-background-light)`), or straight at a ramp
   * (`var(--color-yellow-600)`), so all four cases have to be walked.
   */
  const toPrimitive = (body: string, name: string): string => {
    if (name.startsWith('color-')) return name.slice('color-'.length)
    // The tier, not a ramp — `--neutral-200` is whichever of nine `data-neutral`
    // currently says. Stone is the default and the one the stories render.
    if (name.startsWith('neutral-')) return `stone-${name.slice('neutral-'.length)}`

    // The primary theme, at its default. Its values live in their own `:root`
    // block; `primary-contrast.test.ts` holds the other thirty-five modes to
    // this same track.
    if (name.startsWith('primary-') && body !== primaryBlock) {
      return toPrimitive(primaryBlock, name)
    }

    const match = body.match(new RegExp(`--${name}:\\s*var\\(--([a-z0-9-]+)\\);`))
    if (!match) throw new Error(`--${name} does not name a variable in that block`)
    return toPrimitive(body, match[1])
  }

  const primaryBlock = block(/:root\s*\{\s*\n(\s*--primary-[\s\S]*?)\n\}/)
  const lightBlock = block(/:root,\s*\[data-neutral\]\s*\{\s*\n(\s*--surface-canvas:[\s\S]*?)\n\}/)
  const darkBlock = block(/\.dark \[data-neutral\]\s*\{\s*\n(\s*--surface-canvas:[\s\S]*?)\n\}/)

  return { light: toPrimitive(lightBlock, token), dark: toPrimitive(darkBlock, token) }
}
