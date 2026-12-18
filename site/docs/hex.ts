/**
 * A computed CSS color as the hex Figma prints beside a swatch: `#RRGGBB`, or
 * `#RRGGBBAA` when it is not fully opaque.
 *
 * The browser hands back a computed color in whatever space it was written
 * in: `rgb()` for the few hex primitives, `oklch()` for Tailwind's palette,
 * `oklab()` for a `color-mix(in oklab, …)`, and `color(srgb …)` now and then.
 * Reading it off a canvas would flatten all of them, but a canvas stores
 * premultiplied alpha, so a 10% overlay comes back a shade off and a
 * transparent color loses its hue (`--syntax-diff-header`, `#FFFFFF00`). So
 * the four forms are converted here, by the OKLab matrices, and clamped into
 * sRGB, as Figma's hex is. (A `color-mix(…, X 0%, transparent)` is another
 * matter: the browser itself computes it as `oklab(0 0 0 / 0)`, so
 * `--surface-canvas-transparent` reads `#00000000` here where Figma, which
 * keeps the mix's color, prints `#F5F5F500`.)
 */
export function toHex(css: string): string | null {
  const rgba = toRgba(css)
  if (!rgba) return null
  const [r, g, b, a] = rgba
  const channels = [r, g, b].map((v) => byte(v))
  if (a < 1) channels.push(byte(a))
  return `#${channels.map((v) => v.toString(16).padStart(2, '0')).join('')}`.toUpperCase()
}

/** sRGB channels and alpha, each 0–1. */
type Rgba = [number, number, number, number]

const FUNCTION = /^(rgba?|oklch|oklab|color)\((.*)\)$/i

function toRgba(css: string): Rgba | null {
  const match = FUNCTION.exec(css.trim())
  if (!match) return null
  const name = match[1].toLowerCase()
  // Both syntaxes: `rgb(1, 2, 3, 0.5)` and `oklch(0.5 0.1 20 / 0.5)`.
  const [body, slashAlpha] = match[2].split('/')
  const parts = body.trim().split(/[\s,]+/)
  if (name === 'color') {
    if (parts.shift() !== 'srgb') return null
  }
  const commaAlpha = name.startsWith('rgb') && parts.length === 4 ? parts.pop() : undefined
  const alphaText = slashAlpha ?? commaAlpha
  const alpha = alphaText === undefined ? 1 : number(alphaText, 1)
  if (parts.length !== 3) return null

  if (name === 'rgb' || name === 'rgba') {
    const [r, g, b] = parts.map((p) => number(p, 255) / 255)
    return [r, g, b, alpha]
  }
  if (name === 'color') {
    const [r, g, b] = parts.map((p) => number(p, 1))
    return [r, g, b, alpha]
  }
  const L = number(parts[0], 1)
  let a: number
  let b: number
  if (name === 'oklch') {
    const chroma = number(parts[1], 0.4)
    const hue = (number(parts[2], 1) * Math.PI) / 180
    a = chroma * Math.cos(hue)
    b = chroma * Math.sin(hue)
  } else {
    a = number(parts[1], 0.4)
    b = number(parts[2], 0.4)
  }
  return [...oklabToSrgb(L, a, b), alpha]
}

/**
 * One channel as a number. `none` is 0. A percentage is a share of `full`,
 * which is what 100% means for that channel: 1 for lightness and alpha, 0.4
 * for OKLab's a, b and chroma, 255 for `rgb()`.
 */
function number(text: string, full: number): number {
  if (text === 'none') return 0
  if (text.endsWith('%')) return (parseFloat(text) / 100) * full
  return parseFloat(text)
}

function oklabToSrgb(L: number, a: number, b: number): [number, number, number] {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(gamma) as [number, number, number]
}

/** Linear light to sRGB's transfer curve. */
function gamma(v: number) {
  const abs = Math.abs(v)
  return abs <= 0.0031308 ? 12.92 * v : Math.sign(v) * (1.055 * abs ** (1 / 2.4) - 0.055)
}

function byte(v: number) {
  return Math.round(Math.min(1, Math.max(0, v)) * 255)
}
