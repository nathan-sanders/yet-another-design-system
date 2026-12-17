import { useEffect, useRef } from 'react'
import { Button } from '../../src/components/Button'
import { Heading } from '../../src/components/Text'
import { cn } from '../../src/lib/cn'
import { FIGMA_COMMUNITY, STORYBOOK } from '../paths'
import { FigmaIcon, StorybookIcon } from '../shell/BrandIcons'

/**
 * The four warped Yet wordmarks, where the Figma `Hero` frame
 * (`40006889:60966`, 1158 × 780) puts them, as insets in percent of the frame
 * (top, right, bottom, left). Each SVG is the frame's own export, untouched in
 * `public/home/`. It is a mask rather than an `<img>`, so the box under it
 * paints the shape with a token and the wordmarks follow dark mode.
 */
/** The Figma frame's width, which the headline block is drawn at. */
const FRAME_WIDTH = 1158

const WORDMARKS: readonly { file: string; inset: string; phone?: string }[] = [
  { file: 'hero-top.svg', inset: '3.21% 7.6% 70.38% 8.64%', phone: 'mask-top' },
  { file: 'hero-bottom.svg', inset: '70.51% 12.78% 3.21% 7.77%', phone: 'mask-bottom' },
  { file: 'hero-right.svg', inset: '2.95% 1.55% 5.64% 69.95%' },
  { file: 'hero-left.svg', inset: '3.45% 69.43% 2.93% 1.55%' },
]

/**
 * Home's hero, from the Figma `Hero` frame: the headline and two ways in,
 * framed by four wordmarks warped to the panel's edges.
 *
 * The panel and the marks are the decorative green pair the other way round
 * from the bento's Make it yours card: the panel is the pair's foreground
 * (green-950), the marks its background (green-300), and the headline
 * `content-inverse`. In dark mode all three flip together, so the hero
 * becomes a pale panel with dark marks, the way an inverse surface does.
 *
 * The layout follows the panel's own width (a container query), not the
 * window's, because the rail takes a share of the window. From 896px of panel
 * the whole Figma composition shows, the headline block scaled with the marks
 * as the Bento scales its canvas, so the two lines always fit between them.
 * Narrower, the side marks are dropped and the top and bottom marks frame the
 * headline alone, kept in proportion and pinned to the panel's edges.
 */
export function Hero() {
  const panel = useRef<HTMLDivElement>(null)

  // The scale the Figma frame is drawn at, for the headline block: the marks
  // scale by themselves, being percentages of the panel.
  useEffect(() => {
    const el = panel.current
    if (!el) return
    const ro = new ResizeObserver(() =>
      el.style.setProperty('--hero-scale', String(Math.min(1, el.clientWidth / FRAME_WIDTH))),
    )
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <section aria-labelledby="hero-title" className="@container">
      <div
        ref={panel}
        className="relative flex min-h-120 items-center justify-center overflow-clip rounded-xl bg-decorative-green-foreground @4xl:aspect-[1158/780] @4xl:min-h-0"
      >
        {WORDMARKS.map(({ file, inset, phone }) => (
          <div
            key={file}
            aria-hidden
            className={cn(
              'absolute bg-decorative-green-background mask-contain mask-no-repeat',
              '@4xl:mask-size-[100%_100%]',
              phone ?? 'hidden @4xl:block',
            )}
            style={{ inset, maskImage: `url(/home/${file})` }}
          />
        ))}
        <div className="relative flex flex-col items-center gap-8 px-6 @4xl:w-110 @4xl:scale-(--hero-scale) @4xl:px-0">
          <Heading
            id="hero-title"
            level={1}
            size="4xl"
            weight="bold"
            color="inverse"
            className="text-center tracking-[-0.02em] @4xl:text-5xl"
          >
            Human designed.
            <br />
            Agent built.
          </Heading>
          <div className="flex flex-wrap justify-center gap-3">
            {/* Button has no link form yet (site/FINDINGS.md 1), and its
              startIcon takes Lucide icons only, so the brand glyph goes in
              its children. */}
            <Button
              appearance="secondary"
              size="large"
              onClick={() => window.location.assign(FIGMA_COMMUNITY)}
            >
              <FigmaIcon />
              Open the Figma file
            </Button>
            <Button
              appearance="secondary"
              size="large"
              onClick={() => window.location.assign(STORYBOOK)}
            >
              <StorybookIcon />
              Browse the Storybook
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
