import { useState } from 'react'
import { Check, Circle, Clock, Star, X, type LucideIcon } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import {
  ChoiceControl,
  Playground,
  TextControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { BADGE_DEFAULTS, COLORS, NONE, badgeCode, type BadgeValues } from './badgeCode'

/** The glyphs the icon controls offer: the ones the stories reach for. */
const ICONS: Record<string, LucideIcon> = { Check, X, Circle, Clock, Star }

const ICON_CHOICES = [NONE, ...Object.keys(ICONS)]

/** The Properties tab: a live Badge, the code for it, and a control per prop. */
export function BadgePlayground() {
  const [values, setValues] = useState(BADGE_DEFAULTS)
  const set =
    <K extends keyof BadgeValues>(key: K) =>
    (value: BadgeValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: 'The label. A word or two: the pill is one 20px line.',
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'color',
      type: union(COLORS),
      description:
        'One of the 18 Decorative hues. Defaults to neutral, which follows the page’s neutral ramp.',
      control: (
        <ChoiceControl
          label="color"
          value={values.color}
          options={COLORS}
          onChange={set('color')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'startIcon',
      type: 'LucideIcon',
      description: (
        <>
          An icon before the label, at 14px. Pass the component itself:{' '}
          <Code>startIcon={'{Check}'}</Code>.
        </>
      ),
      control: (
        <ChoiceControl
          label="startIcon"
          value={values.startIcon}
          options={ICON_CHOICES}
          onChange={set('startIcon')}
        />
      ),
    },
    {
      name: 'endIcon',
      type: 'LucideIcon',
      description: 'An icon after the label, at 14px.',
      control: (
        <ChoiceControl
          label="endIcon"
          value={values.endIcon}
          options={ICON_CHOICES}
          onChange={set('endIcon')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <Badge
          color={values.color}
          startIcon={ICONS[values.startIcon]}
          endIcon={ICONS[values.endIcon]}
        >
          {values.children || undefined}
        </Badge>
      }
      code={badgeCode(values)}
      rows={rows}
      nameWidth={120}
      typeWidth={200}
      note={
        <>
          Every other <Code>{'<span>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>. There is no size, state or click handler: a
          badge is static.
        </>
      }
    />
  )
}
