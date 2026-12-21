import { useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Check,
  Heart,
  Plus,
  Search,
  Settings,
  Star,
  Trash2,
  type LucideIcon,
} from 'lucide-react'

import { Code } from '../../../src/components/Code'
import { Icon } from '../../../src/components/Icon'
import { ChoiceControl, Playground, TextControl, union, type PropRow } from '../../docs/Playground'
import { DEFAULTS, GLYPHS, SIZES, SIZE_LABELS, iconCode, type Values } from './iconCode'

/** The control's glyphs, by the name the code imports them as. */
const ICONS: Record<Values['icon'], LucideIcon> = {
  Star,
  Plus,
  Search,
  Settings,
  Trash2,
  Heart,
  Bell,
  Check,
  ArrowRight,
  AlertTriangle,
}

/** The Properties tab: a live Icon, the code for it, and a control per prop. */
export function IconPlayground() {
  const [values, setValues] = useState(DEFAULTS)
  const set =
    <K extends keyof Values>(key: K) =>
    (value: Values[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'icon',
      type: 'LucideIcon',
      description: (
        <>
          Required. Any Lucide glyph: import it from <Code>lucide-react</Code> and pass the
          component itself, <Code>icon={'{Star}'}</Code>.
        </>
      ),
      control: (
        <ChoiceControl label="icon" value={values.icon} options={GLYPHS} onChange={set('icon')} />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'Defaults to base. The stroke is 1.5px at every size.',
      control: (
        <ChoiceControl
          label="size"
          value={values.size}
          options={SIZES}
          onChange={set('size')}
          labelOf={(size) => SIZE_LABELS[size]}
        />
      ),
    },
    {
      name: 'label',
      type: 'string',
      description: (
        <>
          An accessible name, for an icon that means something on its own. It sets{' '}
          <Code>role="img"</Code> and <Code>aria-label</Code>. Leave it out and the icon is hidden
          from screen readers.
        </>
      ),
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
  ]

  return (
    <Playground
      preview={
        <Icon icon={ICONS[values.icon]} size={values.size} label={values.label || undefined} />
      }
      code={iconCode(values)}
      rows={rows}
      note={
        <>
          The color is <Code>currentColor</Code>, inherited from the text around it; to set one,
          pass a text utility through <Code>className</Code>, such as{' '}
          <Code>text-content-danger</Code>. Every other SVG attribute passes through. It takes no{' '}
          <Code>ref</Code>.
        </>
      }
    />
  )
}
