import { useRef } from 'react'

import { Button } from '../../../src/components/Button'
import { Card } from '../../../src/components/Card'
import { Carousel, type CarouselHandle } from '../../../src/components/Carousel'
import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { CarouselPlayground, Slide } from './CarouselPlayground'
import { CAROUSEL_DEFAULTS, FEATURES, carouselCode } from './carouselCode'
import { jsxBlock } from '../../docs/jsxCode'

const heroCode = carouselCode({ ...CAROUSEL_DEFAULTS, ariaLabel: 'Product photos' })

const stripCode = carouselCode({
  ...CAROUSEL_DEFAULTS,
  ariaLabel: 'Feature cards',
  layout: 'hug',
  gap: '3',
})

const loopCode = jsxBlock('Carousel', ['aria-label="Looping slides"', 'hasLoop'], '{slides}')

const bareCode = jsxBlock(
  'Carousel',
  ['aria-label="Without pagination"', 'hasPagination={false}'],
  '{slides}',
)

const handleCode = `const handle = useRef<CarouselHandle>(null)

<Carousel aria-label="Gallery photos" handleRef={handle}>
  {slides}
</Carousel>
<div className="flex gap-2">
  {[0, 1, 2, 3].map((index) => (
    <Button
      key={index}
      appearance="secondary"
      size="small"
      onClick={() => handle.current?.scrollTo(index)}
    >
      {\`Go to \${index + 1}\`}
    </Button>
  ))}
</div>`

/** The four numbered stand-in slides the stories use. */
const SLIDES = [1, 2, 3, 4].map((n) => <Slide key={n} n={n} />)

/** The `InContext` story: jump buttons driving the carousel through its handle. */
function Gallery() {
  const handle = useRef<CarouselHandle>(null)
  return (
    <div className="flex w-100 max-w-full flex-col gap-4">
      <Carousel aria-label="Gallery photos" handleRef={handle}>
        {SLIDES}
      </Carousel>
      <div className="flex gap-2">
        {[0, 1, 2, 3].map((index) => (
          <Button
            key={index}
            appearance="secondary"
            size="small"
            onClick={() => handle.current?.scrollTo(index)}
          >
            {`Go to ${index + 1}`}
          </Button>
        ))}
      </div>
    </div>
  )
}

/** The tokens the dots, arrows and ring paint with (`Carousel.tsx`). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Dot',
    foreground: 'surface-border-emphasized',
    background: 'surface-canvas',
    against: 'A dot’s Border Emphasized outline on the canvas.',
    minimum: 3,
  },
  {
    part: 'Current dot',
    foreground: 'surface-background-emphasized',
    background: 'surface-canvas',
    against: 'The current slide’s pill, filled Background Emphasized, on the canvas.',
    minimum: 3,
  },
  {
    part: 'Arrow',
    foreground: 'action-ghost-foreground',
    background: 'surface-canvas',
    against: 'The ghost Button’s arrow on the canvas.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring on the track, a dot or an arrow, on the canvas.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          storybook="components-carousel--playground"
          code={heroCode}
          description="A gallery, one slide per view, with dots and arrows below the track. Swipe it, click a dot or an arrow, or focus the track and use the arrow keys."
          preview={
            <div className="w-100 max-w-full">
              <Carousel aria-label="Product photos">{SLIDES}</Carousel>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Carousel" registry="carousel">
          Carousel steps through a set of items horizontally: one per screen, or a strip of narrower
          ones. Use it for content that is browsable rather than essential, since everything past
          the first item stays hidden until someone moves. It never advances on its own. When every
          item matters, lay them out in a grid or a list instead.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-strip" title="Carousel — A strip" subtitle="Several items in view">
              <ExampleCard
                surface="primary"
                storybook="components-carousel--multiple-visible"
                code={stripCode}
                description="With layout set to hug, each child keeps keep its own width, so a 400px track shows two cards and part of a third. Each still snaps to the start edge, and the dots follow the leftmost card in view."
                preview={
                  <div className="w-100 max-w-full">
                    <Carousel aria-label="Feature cards" layout="hug" gap={3}>
                      {FEATURES.map((title) => (
                        <Card key={title} className="w-50">
                          <Text render={<span />} weight="semibold" color="emphasized">
                            {title}
                          </Text>
                        </Card>
                      ))}
                    </Carousel>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-loop"
              title="Carousel — Looping"
              subtitle="Wraps around at the ends"
            >
              <ExampleCard
                surface="primary"
                storybook="components-carousel--looping"
                code={loopCode}
                description="hasLoop takes next on the last slide back to the first, and previous on the first to the last, so neither arrow disables. For a small set like a photo gallery."
                preview={
                  <div className="w-100 max-w-full">
                    <Carousel aria-label="Looping slides" hasLoop>
                      {SLIDES}
                    </Carousel>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-bare"
              title="Carousel — Without pagination"
              subtitle="A bare track"
            >
              <ExampleCard
                surface="primary"
                storybook="components-carousel--all-variants"
                code={bareCode}
                description="hasPagination={false} drops the dots and arrows. The track still snaps and pans by trackpad and keyboard, with nothing drawn to say so: only for when something else on the page does the pointing."
                preview={
                  <div className="w-100 max-w-full">
                    <Carousel aria-label="Without pagination" hasPagination={false}>
                      {SLIDES}
                    </Carousel>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-handle"
              title="Carousel — Driven from outside"
              subtitle="The imperative handle"
            >
              <ExampleCard
                surface="primary"
                storybook="components-carousel--in-context"
                code={handleCode}
                description="handleRef gives a ref with scrollTo, scrollNext and scrollPrev. The dots stay right, because they follow what is on screen rather than what was last asked for."
                preview={<Gallery />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Track',
                'The scroll container. It takes focus, clips what is out of view, and snaps each item to its start edge.',
              ],
              [
                'Slide',
                'A wrapper round each child: the carousel’s width with fill, the child’s own with hug.',
              ],
              [
                'Dots',
                'One per item, 12px, the current one a 24px pill. Hovering an unselected dot fills it and lifts it.',
              ],
              ['Arrows', 'Ghost icon Buttons, at the right of the dot row.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Carousel/CLAUDE.md.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use a carousel when the content is browsable rather than essential. Everything past the first item is hidden until somebody moves, and not everybody will.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Name what is inside — Featured products, Team members — not the component. That
                  name is what a screen reader announces alongside the role. In code it is{' '}
                  <Code>aria-label</Code>, and the types require it.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Decide whether a slide fills the view or hugs its content. One item per screen is
                  a gallery; several narrower ones are a strip, and it is the same component either
                  way. In code that is <Code>{'layout="fill" | "hug"'}</Code>.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Reach for wrap-around on a small, cyclable set like a photo gallery, where coming
                  back round to the first item feels natural. In code that is <Code>hasLoop</Code>.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Keep the item width and the gap consistent, so the track reads as a decision rather than as content overflowing by accident.',
            },
            {
              kind: 'dont',
              text: 'Do not put anything every reader must see behind it. Critical content goes above the fold, not one slide to the right.',
            },
            {
              kind: 'dont',
              text: 'Do not advance it on a timer. There is no property for it, and adding one would take the pace away from the person reading.',
            },
            {
              kind: 'dont',
              text: 'Do not nest one inside another. Two scrolling tracks fighting for the same arrow keys is not navigable from a keyboard.',
            },
            {
              kind: 'dont',
              text: 'Do not turn the pagination off unless something else on the page is doing the pointing. A track with no affordance is the carousel people complain about.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            There is no key handler. The track is a tab stop and the browser pans it, and the dots
            and arrows are native buttons.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves to the track, then each dot, then the arrows. A disabled arrow is skipped.',
              ],
              [
                '← / →',
                'On the focused track, pans it. With snapping on, it settles on the next item.',
              ],
              [
                'Enter / Space',
                'On a dot, goes to that slide. On an arrow, to the previous or next.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Carousel',
                <>
                  <Code>role="region"</Code> with <Code>aria-roledescription="carousel"</Code>,
                  named by the required <Code>aria-label</Code>.
                </>,
              ],
              [
                'Slide',
                <>
                  Each item is wrapped in a <Code>role="group"</Code> with{' '}
                  <Code>aria-roledescription="slide"</Code>, named “Slide 2 of 4”.
                </>,
              ],
              [
                'Dots',
                <>
                  Buttons named “Slide 1”, “Slide 2”, and so on. The current one has{' '}
                  <Code>aria-current="true"</Code>, not <Code>aria-selected</Code>: they are not
                  tabs.
                </>,
              ],
              [
                'Arrows',
                '“Previous slide” and “Next slide”, disabled at the ends unless the carousel loops.',
              ],
              [
                'Motion',
                'There is no live region and no autoplay: the carousel moves only when the reader moves it. The arrows and dots glide to a slide, and jump instead under reduced motion.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. The dots, arrows and focus ring identify controls, so each needs 3:1 (WCAG
            2.2 AA, 1.4.11). A disabled arrow is exempt. What is on the slides is yours.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Carousel`, built from the Button template: Overview, Properties, Accessibility. */
export function CarouselPage() {
  return (
    <ComponentPage
      title="Carousel"
      source="src/components/Carousel"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <CarouselPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
