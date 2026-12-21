import { jsxBlock, stringAttribute } from '../../docs/jsxCode'

/**
 * The Carousel playground's state and the code it writes, as plain data so
 * `carouselCode.test.ts` can check it without a browser.
 */
export const LAYOUTS = ['fill', 'hug'] as const
export const GAPS = ['0', '1', '2', '3', '4'] as const

/** The `MultipleVisible` story's cards, for a strip. */
export const FEATURES = ['Design system', 'Documentation', 'Sandbox', 'Library', 'Contributing']

export interface CarouselValues {
  ariaLabel: string
  hasPagination: boolean
  hasSnap: boolean
  hasLoop: boolean
  layout: (typeof LAYOUTS)[number]
  gap: (typeof GAPS)[number]
}

export const CAROUSEL_DEFAULTS: CarouselValues = {
  ariaLabel: 'Sample slides',
  hasPagination: true,
  hasSnap: true,
  hasLoop: false,
  layout: 'fill',
  gap: '2',
}

/** Four numbered slides at Figma's 4:5, as the stories draw them. */
export const SLIDES_CODE = `{[1, 2, 3, 4].map((n) => (
  <AspectRatio
    key={n}
    ratio="4/5"
    fit="center"
    className="rounded-lg border border-surface-border bg-surface-background-primary"
  >
    <Text size="xl" weight="semibold" color="subtle">{n}</Text>
  </AspectRatio>
))}`

/** Five 200px cards, which a `hug` strip shows two and a bit of. */
export const CARDS_CODE = `{features.map((title) => (
  <Card key={title} className="w-50">
    <Text weight="semibold" color="emphasized">{title}</Text>
  </Card>
))}`

/**
 * The code for what the preview shows. `aria-label` is always written: it is
 * required. A gallery fills with slides, a strip hugs cards.
 */
export function carouselCode(values: CarouselValues) {
  const d = CAROUSEL_DEFAULTS
  return jsxBlock(
    'Carousel',
    [
      stringAttribute('aria-label', values.ariaLabel),
      !values.hasPagination && 'hasPagination={false}',
      !values.hasSnap && 'hasSnap={false}',
      values.hasLoop && 'hasLoop',
      values.layout !== d.layout && `layout="${values.layout}"`,
      values.gap !== d.gap && `gap={${values.gap}}`,
    ],
    values.layout === 'fill' ? SLIDES_CODE : CARDS_CODE,
  )
}
