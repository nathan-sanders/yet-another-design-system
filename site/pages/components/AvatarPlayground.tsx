import { useState } from 'react'

import { Avatar, type AvatarProps } from '../../../src/components/Avatar'
import samplePhoto from '../../../src/components/Avatar/sample-photo.png'
import { Code } from '../../../src/components/Code'
import { cn } from '../../../src/lib/cn'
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
  AVATAR_DEFAULTS,
  NONE,
  SIZES,
  STATUSES,
  SURFACES,
  avatarCode,
  typedCount,
  type AvatarValues,
} from './avatarCode'

/** The fill each `surface` names, so the preview sits on the surface it claims. */
const SURFACE_FILL: Record<(typeof SURFACES)[number], string> = {
  canvas: 'bg-surface-canvas',
  'card-primary': 'bg-surface-background-primary',
  'card-subtle': 'bg-surface-background-subtle',
  'card-emphasized': 'bg-surface-background-emphasized',
  nav: 'bg-nav-background',
}

const STATUS_CHOICES = [NONE, ...STATUSES] as const

/**
 * The Properties tab: a live Avatar, the code for it, and a control per prop.
 * AvatarGroup's props are on the Overview, under Parts.
 */
export function AvatarPlayground() {
  const [values, setValues] = useState(AVATAR_DEFAULTS)
  const set =
    <K extends keyof AvatarValues>(key: K) =>
    (value: AvatarValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const status = values.status === NONE ? undefined : values.status

  const props = {
    name: values.name || undefined,
    src: values.src ? samplePhoto : undefined,
    initials: values.initials || undefined,
    count: typedCount(values.count),
    size: values.size,
    status,
    statusLabel: status && values.statusLabel ? values.statusLabel : undefined,
    surface: values.surface,
  } as AvatarProps

  const rows: PropRow[] = [
    {
      name: 'name',
      type: 'string',
      description:
        'Who it is. Gives the initials and the accessible name. Always pass one, in case the photo fails.',
      control: <TextControl label="name" value={values.name} onChange={set('name')} />,
    },
    {
      name: 'src',
      type: 'string',
      description: 'A photo URL. While it loads, or if it fails, the initials show instead.',
      control: <ToggleControl label="src" checked={values.src} onChange={set('src')} />,
    },
    {
      name: 'initials',
      type: 'string',
      description: 'Overrides the initials taken from name, which are the first and last word’s.',
      control: <TextControl label="initials" value={values.initials} onChange={set('initials')} />,
    },
    {
      name: 'count',
      type: 'number',
      description: (
        <>
          Draws <Code>+N</Code> instead of a person, read as “N more”. In a group, use{' '}
          <Code>AvatarGroup.Overflow</Code>.
        </>
      ),
      control: <TextControl label="count" value={values.count} onChange={set('count')} numeric />,
    },
    {
      name: 'size',
      type: `${union(SIZES)} | number`,
      description:
        '20, 24, 36, 40 or 128px. Defaults to base, 36. A number of pixels is an escape hatch for a box something else owns.',
      control: (
        <ChoiceControl
          label="size"
          value={values.size}
          options={SIZES}
          onChange={set('size')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'status',
      type: union(STATUSES),
      description:
        'A presence dot in the corner. Each status has its own shape as well as its color.',
      control: (
        <ChoiceControl
          label="status"
          value={values.status}
          options={STATUS_CHOICES}
          onChange={set('status')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'statusLabel',
      type: 'string',
      description: 'What the dot is called out loud. Defaults to Online, Offline or Unavailable.',
      control: (
        <TextControl
          label="statusLabel"
          value={values.statusLabel}
          onChange={set('statusLabel')}
          placeholder={status ? capitalize(status) : ''}
        />
      ),
    },
    {
      name: 'surface',
      type: union(SURFACES),
      description:
        'The fill behind the avatar, which the status ring is painted in. Defaults to canvas; inside a Card, card-primary.',
      control: (
        <ChoiceControl
          label="surface"
          value={values.surface}
          options={SURFACES}
          onChange={set('surface')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div
          className={cn(
            'flex items-center justify-center rounded-container-inner p-6',
            SURFACE_FILL[values.surface],
          )}
        >
          <Avatar {...props} />
        </div>
      }
      code={avatarCode(values)}
      rows={rows}
      nameWidth={130}
      typeWidth={200}
      note={
        <>
          <Code>alt</Code> names the photo (it defaults to <Code>name</Code>),{' '}
          <Code>fallbackDelay</Code> holds the initials back while a fast photo loads, and{' '}
          <Code>badge</Code> with <Code>badgeLabel</Code> puts a mark in the corner instead of a
          status. <Code>href</Code> or <Code>onClick</Code> makes it a link or a button, which then
          needs <Code>name</Code> or <Code>alt</Code>. Other <Code>{'<span>'}</Code> attributes,{' '}
          <Code>className</Code> and <Code>ref</Code> pass through.
        </>
      }
    />
  )
}
