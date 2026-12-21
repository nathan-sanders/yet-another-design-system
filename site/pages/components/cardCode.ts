import { jsxBlock, textChildren } from '../../docs/jsxCode'

/**
 * The Card playground's state and the code it writes, as plain data so
 * `cardCode.test.ts` can check it without a browser.
 */
export const EMPHASES = ['default', 'subtle', 'accent'] as const
/** The spacing steps `padding` takes, as strings for the Select. */
export const PADDINGS = ['0', '2', '3', '4'] as const

export interface CardValues {
  /** The title line inside the card, standing in for whatever its children are. */
  title: string
  emphasis: (typeof EMPHASES)[number]
  floating: boolean
  padding: (typeof PADDINGS)[number]
  selected: boolean
}

export const CARD_DEFAULTS: CardValues = {
  title: 'Weekly digest',
  emphasis: 'default',
  floating: false,
  padding: '3',
  selected: false,
}

/** The line under the title in every sample card. */
export const CARD_BODY = 'Twelve new posts and three replies since Monday.'

/**
 * The card's two lines. On the accent surface the body inherits the card's
 * inverse foreground: Content/Subtle is drawn for the light surfaces.
 */
export function cardChildren(title: string, emphasis: CardValues['emphasis']) {
  return [
    `<Text weight="semibold" color="inherit">${textChildren(title)}</Text>`,
    `<Text color="${emphasis === 'accent' ? 'inherit' : 'subtle'}">${CARD_BODY}</Text>`,
  ].join('\n')
}

/** The code for what the preview shows, with every default left out. */
export function cardCode(values: CardValues) {
  return jsxBlock(
    'Card',
    [
      values.emphasis !== CARD_DEFAULTS.emphasis && `emphasis="${values.emphasis}"`,
      values.floating && 'floating',
      values.padding !== CARD_DEFAULTS.padding && `padding={${values.padding}}`,
      values.selected && 'selected',
    ],
    cardChildren(values.title, values.emphasis),
  )
}
