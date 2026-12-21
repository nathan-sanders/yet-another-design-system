import { useState } from 'react'

import { AspectRatio } from '../../../src/components/AspectRatio'
import { Card } from '../../../src/components/Card'
import { Carousel, type CarouselGap } from '../../../src/components/Carousel'
import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  CAROUSEL_DEFAULTS,
  FEATURES,
  GAPS,
  LAYOUTS,
  carouselCode,
  type CarouselValues,
} from './carouselCode'

/** A numbered stand-in slide at Figma's 4:5, as the stories draw it. */
export function Slide({ n }: { n: number }) {
  return (
    <AspectRatio
      ratio="4/5"
      fit="center"
      className="rounded-lg border border-surface-border bg-surface-background-primary"
    >
      <Text render={<span />} size="xl" weight="semibold" color="subtle">
        {n}
      </Text>
    </AspectRatio>
  )
}

const SLIDES = [1, 2, 3, 4].map((n) => <Slide key={n} n={n} />)

/**
 * The Properties tab: a live Carousel, the code for it, and a table of every
 * prop with a control that sets it.
 */
export function CarouselPlayground() {
  const [values, setValues] = useState(CAROUSEL_DEFAULTS)
  const set =
    <K extends keyof CarouselValues>(key: K) =>
    (value: CarouselValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Required. Names what is inside, such as “Featured products”, and is announced with the role.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'hasPagination',
      type: 'boolean',
      description: 'The dots and the previous and next buttons below the track. Defaults to true.',
      control: (
        <ToggleControl
          label="hasPagination"
          checked={values.hasPagination}
          onChange={set('hasPagination')}
        />
      ),
    },
    {
      name: 'hasSnap',
      type: 'boolean',
      description:
        'Snaps each item to the start edge. Defaults to true. Off, the track pans freely.',
      control: <ToggleControl label="hasSnap" checked={values.hasSnap} onChange={set('hasSnap')} />,
    },
    {
      name: 'hasLoop',
      type: 'boolean',
      description:
        'Wraps around from the last item to the first and back, so the arrows never disable.',
      control: <ToggleControl label="hasLoop" checked={values.hasLoop} onChange={set('hasLoop')} />,
    },
    {
      name: 'layout',
      type: union(LAYOUTS),
      description:
        'Fill makes each item the carousel’s width, a gallery. Hug keeps each child’s own width, a strip. Defaults to fill.',
      control: (
        <ChoiceControl
          label="layout"
          value={values.layout}
          options={LAYOUTS}
          onChange={set('layout')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'gap',
      type: GAPS.join(' | '),
      description: 'Space between items, as a spacing step. Defaults to 2 (8px).',
      control: (
        <ChoiceControl label="gap" value={values.gap} options={GAPS} onChange={set('gap')} />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      preview={
        <div className="w-100 max-w-full">
          <Carousel
            aria-label={values.ariaLabel || 'Sample slides'}
            hasPagination={values.hasPagination}
            hasSnap={values.hasSnap}
            hasLoop={values.hasLoop}
            layout={values.layout}
            gap={Number(values.gap) as CarouselGap}
          >
            {values.layout === 'fill'
              ? SLIDES
              : FEATURES.map((title) => (
                  <Card key={title} className="w-50">
                    <Text render={<span />} weight="semibold" color="emphasized">
                      {title}
                    </Text>
                  </Card>
                ))}
          </Carousel>
        </div>
      }
      code={carouselCode(values)}
      rows={rows}
      nameWidth={144}
      note={
        <>
          <Code>handleRef</Code> takes a ref to drive the carousel from outside it, with{' '}
          <Code>scrollNext</Code>, <Code>scrollPrev</Code>, <Code>scrollTo(index)</Code>,{' '}
          <Code>canScrollNext</Code> and <Code>canScrollPrev</Code>. Every other{' '}
          <Code>{'<div>'}</Code> attribute passes through to the root, including{' '}
          <Code>className</Code>.
        </>
      }
    />
  )
}
