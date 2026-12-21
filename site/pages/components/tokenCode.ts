import { jsxElement, stringAttribute, textChildren } from '../../docs/jsxCode'

/**
 * The Token playground's state and the code it writes, as plain data so
 * `tokenCode.test.ts` can check it without a browser.
 */
export const SIZES = ['default', 'small'] as const
export const RADII = ['md', 'sm'] as const

/** The icon control's empty choice. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'

/** The avatar the `avatar` control puts in, as the code writes it. */
export const AVATAR_CODE = 'avatar={<Token.Avatar name="Sarah Chen" />}'

export interface TokenValues {
  children: string
  size: (typeof SIZES)[number]
  radius: (typeof RADII)[number]
  startIcon: string
  avatar: boolean
  removable: boolean
  removeLabel: string
  labelHidden: boolean
  disabled: boolean
}

export const TOKEN_DEFAULTS: TokenValues = {
  children: 'Design',
  size: 'default',
  radius: 'md',
  startIcon: NONE,
  avatar: false,
  removable: true,
  removeLabel: '',
  labelHidden: false,
  disabled: false,
}

/** The code for what the preview shows, with every default left out. */
export function tokenCode(values: TokenValues) {
  return jsxElement(
    'Token',
    [
      values.size !== TOKEN_DEFAULTS.size && `size="${values.size}"`,
      values.radius !== TOKEN_DEFAULTS.radius && `radius="${values.radius}"`,
      values.startIcon !== NONE && `startIcon={${values.startIcon}}`,
      values.avatar && AVATAR_CODE,
      values.removable && 'onRemove={() => remove(token)}',
      values.removable && values.removeLabel && stringAttribute('removeLabel', values.removeLabel),
      values.labelHidden && 'labelHidden',
      values.disabled && 'disabled',
    ],
    values.children ? textChildren(values.children) : undefined,
  )
}
