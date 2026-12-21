import { treeMapData } from '../../../src/components/Chart/sample-data'
import { contrastRatio } from '../../docs/contrast'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The TreeMap playground's state and the code it writes, as plain data so
 * `treeMapCode.test.ts` can check it without a browser. Also the arithmetic
 * behind the plate's contrast table, which Sankey's page shares.
 */

/** The stories' three channels: eleven tiles in three groups. */
export const CHANNELS = treeMapData()

/** The Long tail story: small tiles that lose their labels. */
export const LONG_TAIL = [
  {
    key: 'organic',
    label: 'Organic',
    tiles: [
      { name: 'Search', value: 5200 },
      { name: 'Direct', value: 900 },
      { name: 'Referral', value: 220 },
      { name: 'Email', value: 110 },
      { name: 'Feed', value: 60 },
    ],
  },
  {
    key: 'paid',
    label: 'Paid',
    tiles: [
      { name: 'Display', value: 1800 },
      { name: 'Video', value: 300 },
      { name: 'Retarget', value: 120 },
      { name: 'Affiliate', value: 70 },
    ],
  },
]

export const DATASETS = { channels: CHANNELS, longTail: LONG_TAIL } as const

export type TreeMapDataset = keyof typeof DATASETS

export const CHANNELS_CODE = `const channels = [
${CHANNELS.map(
  (group) => `  {
    key: "${group.key}",
    label: "${group.label}",
    tiles: [
${group.tiles.map((tile) => `      { name: "${tile.name}", value: ${tile.value} },`).join('\n')}
    ],
  },`,
).join('\n')}
]`

export const LEGENDS = ['horizontal', 'vertical', 'false'] as const

export interface TreeMapValues {
  data: TreeMapDataset
  label: string
  height: string
  legend: (typeof LEGENDS)[number]
  showValues: boolean
}

export const TREE_MAP_DEFAULTS: TreeMapValues = {
  data: 'channels',
  label: 'Sessions by channel',
  height: '320',
  legend: 'horizontal',
  showValues: false,
}

/**
 * The code for what the preview shows. `groups` and `label` are required and
 * always written; the rest only when they differ from the default.
 */
export function treeMapCode(values: TreeMapValues) {
  const height = typedNumber(values.height)
  return jsxElement('TreeMap', [
    `groups={${values.data}}`,
    stringAttribute('label', values.label),
    height !== undefined && height !== 320 && `height={${height}}`,
    values.legend !== 'horizontal' &&
      (values.legend === 'false' ? 'legend={false}' : `legend="${values.legend}"`),
    values.showValues && 'showValues',
  ])
}

/** The twelve categorical tokens, which a group or a node takes in order. */
export const CATEGORICAL = Array.from(
  { length: 12 },
  (_, i) => `data-viz-categorical-${String(i + 1).padStart(2, '0')}`,
)

/** An opaque `#RRGGBB` laid at `alpha` over another, as the screen mixes them. */
export function blend(top: string, alpha: number, base: string): string {
  const channel = (hex: string, i: number) => parseInt(hex.replace('#', '').slice(i, i + 2), 16)
  return `#${[0, 2, 4]
    .map((i) =>
      Math.round(channel(top, i) * alpha + channel(base, i) * (1 - alpha))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`
}

/**
 * The lowest contrast of a plate's text over every ground it can sit on: the
 * plate is translucent, so the text is measured against the plate laid over
 * each ground in turn. Returns the ratio and which ground (its index) gave it.
 */
export function worstOver(text: string, plate: string, grounds: readonly string[]) {
  return grounds.reduce(
    (worst, ground, index) => {
      const ratio = contrastRatio(text, plate, ground)
      return ratio < worst.ratio ? { ratio, index } : worst
    },
    { ratio: Infinity, index: -1 },
  )
}
