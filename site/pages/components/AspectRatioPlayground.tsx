import { useState } from 'react'

import { AspectRatio } from '../../../src/components/AspectRatio'
import sampleImage from '../../../src/components/AspectRatio/sample-image.svg'
import { Code } from '../../../src/components/Code'
import { ChoiceControl, Playground, capitalize, union, type PropRow } from '../../docs/Playground'
import {
  ASPECT_DEFAULTS,
  FITS,
  NONE,
  RATIOS,
  SHAPES,
  aspectRatioCode,
  ratioValue,
  type AspectRatioValues,
} from './aspectRatioCode'

/** The stories' placeholder art: 240×135, smaller than the boxes, so the fits differ. */
export function Sample({ alt = '' }: { alt?: string }) {
  return <img src={sampleImage} alt={alt} />
}

/**
 * The Properties tab: a live AspectRatio, the code for it, and a table of
 * every prop with a control that sets it.
 */
export function AspectRatioPlayground() {
  const [values, setValues] = useState(ASPECT_DEFAULTS)
  const set =
    <K extends keyof AspectRatioValues>(key: K) =>
    (value: AspectRatioValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'ratio',
      type: `${union(RATIOS.slice(0, 5))} | number`,
      description:
        'Width over height. Defaults to 16/9. Any number is taken as a custom ratio; 2.35 here is anamorphic film.',
      control: (
        <ChoiceControl
          label="ratio"
          value={values.ratio}
          options={RATIOS}
          onChange={set('ratio')}
        />
      ),
    },
    {
      name: 'fit',
      type: union(FITS.slice(1)),
      description:
        'How the child is sized inside the box: cover crops, contain letterboxes, center leaves it at its own size. Unset, the child is rendered as passed and styles itself.',
      control: (
        <ChoiceControl
          label="fit"
          value={values.fit}
          options={FITS}
          onChange={set('fit')}
          labelOf={(fit) => (fit === NONE ? NONE : capitalize(fit))}
        />
      ),
    },
    {
      name: 'shape',
      type: union(SHAPES),
      description:
        'Ellipse clips to an oval that bends with the box: a circle at 1/1. Defaults to rectangle.',
      control: (
        <ChoiceControl
          label="shape"
          value={values.shape}
          options={SHAPES}
          onChange={set('shape')}
          labelOf={capitalize}
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      preview={
        <div className="w-80 max-w-full">
          <AspectRatio
            ratio={ratioValue(values.ratio)}
            fit={values.fit === NONE ? undefined : values.fit}
            shape={values.shape}
            className="bg-surface-background-primary"
          >
            <Sample />
          </AspectRatio>
        </div>
      }
      code={aspectRatioCode(values)}
      rows={rows}
      nameWidth={88}
      typeWidth={230}
      note={
        <>
          The box takes its width from its parent, so it needs an ancestor with a definite width.
          Every other <Code>{'<div>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>style</Code>. The background here is the preview’s: the
          component paints nothing.
        </>
      }
    />
  )
}
