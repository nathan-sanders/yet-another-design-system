/**
 * WCAG 2.2 contrast between two colors as `toHex` prints them (`#RRGGBB` or
 * `#RRGGBBAA`). A translucent color is laid over what is under it first: the
 * foreground over the background, and a translucent background over `base`
 * (the canvas a component sits on), which is how the screen mixes them. An
 * opaque background ignores `base`.
 */
export function contrastRatio(foreground: string, background: string, base: string): number {
  const under = over(parse(background), parse(base))
  const top = over(parse(foreground), under)
  const [lighter, darker] = [luminance(top), luminance(under)].sort((a, b) => b - a)
  return (lighter + 0.05) / (darker + 0.05)
}

/** A ratio as the docs print it: one decimal, rounded down so 4.49 never reads as 4.5. */
export function formatRatio(ratio: number): string {
  return `${(Math.floor(ratio * 10) / 10).toFixed(1)}:1`
}

type Rgba = [number, number, number, number]

function parse(hex: string): Rgba {
  const value = hex.replace('#', '')
  const channel = (i: number) => parseInt(value.slice(i, i + 2), 16) / 255
  return [channel(0), channel(2), channel(4), value.length === 8 ? channel(6) : 1]
}

/** Source-over compositing onto an opaque color. */
function over([r, g, b, a]: Rgba, [R, G, B]: Rgba): Rgba {
  return [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a), 1]
}

function luminance([r, g, b]: Rgba) {
  const linear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}
