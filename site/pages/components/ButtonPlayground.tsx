import { useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Download,
  Ellipsis,
  ExternalLink,
  Plus,
  Settings,
  type LucideIcon,
} from 'lucide-react'

import { Button, type ButtonProps } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { StayHere } from './LinkPlayground'
import { APPEARANCES, DEFAULTS, NONE, SIZES, TYPES, buttonCode, type Values } from './buttonCode'

/** The glyphs the icon controls offer: a few a button really reaches for. */
const ICONS: Record<string, LucideIcon> = {
  Plus,
  Download,
  Settings,
  Ellipsis,
  ArrowRight,
  ChevronDown,
  ExternalLink,
}

const ICON_CHOICES = [NONE, ...Object.keys(ICONS)]

/**
 * The Properties tab: a live Button, the code for it, and a table of every
 * prop with a control that sets it (`Components / Button · Properties`,
 * `40006706:17330`).
 */
export function ButtonPlayground() {
  const [values, setValues] = useState(DEFAULTS)
  const set =
    <K extends keyof Values>(key: K) =>
    (value: Values[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  // The preview renders whatever the controls say, including the one shape
  // the types refuse (no label, no icon); the code shows it as written.
  const props = {
    appearance: values.appearance,
    size: values.size,
    startIcon: ICONS[values.startIcon],
    endIcon: ICONS[values.endIcon],
    'aria-label': values.ariaLabel || undefined,
    href: values.href || undefined,
    type: values.type,
    disabled: values.disabled,
    children: values.children || undefined,
  } as ButtonProps

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description:
        'The label, and the button’s accessible name. Leave it out for an icon-only button.',
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'appearance',
      type: union(APPEARANCES),
      description: 'Visual style. Defaults to primary.',
      control: (
        <ChoiceControl
          label="appearance"
          value={values.appearance}
          options={APPEARANCES}
          onChange={set('appearance')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description:
        'Defaults to default. Small fits inside something, large is a page’s main action.',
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
      name: 'startIcon',
      type: 'LucideIcon',
      description: (
        <>
          An icon before the label. Pass the component itself: <Code>startIcon={'{Plus}'}</Code>.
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
      description: 'An icon after the label, such as an arrow or chevron.',
      control: (
        <ChoiceControl
          label="endIcon"
          value={values.endIcon}
          options={ICON_CHOICES}
          onChange={set('endIcon')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description: 'Required when there are no children. The props won’t compile without it.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'href',
      type: 'string',
      description: (
        <>
          Where the button goes. Makes it an <Code>{'<a>'}</Code>, so it can be middle-clicked and
          opened in a new tab.
        </>
      ),
      control: <TextControl label="href" value={values.href} onChange={set('href')} />,
    },
    {
      name: 'type',
      type: union(TYPES),
      description: 'Defaults to button, so it never submits a form by accident. Ignored on a link.',
      control: (
        <ChoiceControl label="type" value={values.type} options={TYPES} onChange={set('type')} />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: (
        <>
          Takes it out of the tab order and fades it to 40%. The native attribute on a button; a
          link becomes a <Code>{'<span>'}</Code> with no <Code>href</Code>.
        </>
      ),
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <StayHere>
          <Button {...props} />
        </StayHere>
      }
      code={buttonCode(values)}
      rows={rows}
      note={
        <>
          Every other native <Code>{'<button>'}</Code> attribute passes through, including{' '}
          <Code>onClick</Code>, <Code>className</Code> and <Code>ref</Code>. A link also takes{' '}
          <Code>target</Code>, <Code>rel</Code> and <Code>download</Code>, and <Code>render</Code>{' '}
          swaps in your router’s link: <Code>{'render={<RouterLink to="/start" />}'}</Code>.
        </>
      }
    />
  )
}
