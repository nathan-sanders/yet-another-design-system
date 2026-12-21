import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Avatar playground's state and the code it writes, as plain data so
 * `avatarCode.test.ts` can check it without a browser.
 */
export const SIZES = ['x-small', 'small', 'base', 'large', 'x-large'] as const
export const STATUSES = ['online', 'offline', 'unavailable'] as const
export const SURFACES = ['canvas', 'card-primary', 'card-subtle', 'card-emphasized', 'nav'] as const

/** The status control's empty choice. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'

/** What the code writes for the photo: the preview shows the stories' sample photo. */
export const PHOTO_URL = '/avatars/nathan-sanders.png'

export interface AvatarValues {
  name: string
  /** Whether a photo is passed. */
  src: boolean
  initials: string
  /** As typed: empty leaves the prop out. */
  count: string
  size: (typeof SIZES)[number]
  status: (typeof STATUSES)[number] | typeof NONE
  statusLabel: string
  surface: (typeof SURFACES)[number]
}

export const AVATAR_DEFAULTS: AvatarValues = {
  name: 'Nathan Sanders',
  src: true,
  initials: '',
  count: '',
  size: 'base',
  status: 'online',
  statusLabel: '',
  surface: 'canvas',
}

/** A typed whole number, or nothing when the field is empty or not one. */
export const typedCount = (value: string) => {
  const number = Number(value)
  return value.trim() !== '' && Number.isInteger(number) && number >= 0 ? number : undefined
}

/** The code for what the preview shows, with every default left out. */
export function avatarCode(values: AvatarValues) {
  const count = typedCount(values.count)
  return jsxElement('Avatar', [
    values.name && stringAttribute('name', values.name),
    values.src && `src="${PHOTO_URL}"`,
    values.initials && stringAttribute('initials', values.initials),
    count !== undefined && `count={${count}}`,
    values.size !== AVATAR_DEFAULTS.size && `size="${values.size}"`,
    values.status !== NONE && `status="${values.status}"`,
    values.status !== NONE &&
      values.statusLabel &&
      stringAttribute('statusLabel', values.statusLabel),
    values.surface !== AVATAR_DEFAULTS.surface && `surface="${values.surface}"`,
  ])
}
