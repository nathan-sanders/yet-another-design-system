import { jsxBlock } from '../../docs/jsxCode'
/**
 * The AspectRatio playground's state and the code it writes, as plain data so
 * `aspectRatioCode.test.ts` can check it without a browser.
 */

/** The five named ratios, then one number: Figma's `Custom`, here anamorphic film. */
export const RATIOS = ['1/1', '5/4', '4/5', '16/9', '9/16', '2.35'] as const
export const NONE = 'None'
export const FITS = [NONE, 'cover', 'contain', 'center'] as const
export const SHAPES = ['rectangle', 'ellipse'] as const

export interface AspectRatioValues {
  ratio: (typeof RATIOS)[number]
  fit: (typeof FITS)[number]
  shape: (typeof SHAPES)[number]
}

/** `fit` is unset by default in the component; the playground starts on cover, as the story does. */
export const ASPECT_DEFAULTS: AspectRatioValues = {
  ratio: '16/9',
  fit: 'cover',
  shape: 'rectangle',
}

/** A named ratio is a string; anything else is the number it reads as. */
export const ratioValue = (ratio: AspectRatioValues['ratio']) =>
  ratio.includes('/') ? (ratio as Exclude<typeof ratio, '2.35'>) : Number(ratio)

/** The code for what the preview shows, with the component's defaults left out. */
export function aspectRatioCode(values: AspectRatioValues) {
  return jsxBlock(
    'AspectRatio',
    [
      values.ratio !== '16/9' &&
        (values.ratio.includes('/') ? `ratio="${values.ratio}"` : `ratio={${values.ratio}}`),
      values.fit !== NONE && `fit="${values.fit}"`,
      values.shape !== 'rectangle' && `shape="${values.shape}"`,
      'className="bg-surface-background-primary"',
    ],
    '<img src={photo} alt="" />',
  )
}
