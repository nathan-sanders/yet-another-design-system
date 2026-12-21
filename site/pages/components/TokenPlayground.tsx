import { useState } from 'react'
import { CircleDot, Smile, Tag, User, type LucideIcon } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Token } from '../../../src/components/Token'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { NONE, RADII, SIZES, TOKEN_DEFAULTS, tokenCode, type TokenValues } from './tokenCode'

/** The glyphs the icon control offers: the ones the stories reach for. */
const ICONS: Record<string, LucideIcon> = { Tag, User, CircleDot, Smile }

const ICON_CHOICES = [NONE, ...Object.keys(ICONS)]

/** The Properties tab: a live Token, the code for it, and a control per prop. */
export function TokenPlayground() {
  const [values, setValues] = useState(TOKEN_DEFAULTS)
  const [removed, setRemoved] = useState(false)
  const set =
    <K extends keyof TokenValues>(key: K) =>
    (value: TokenValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: 'The label. It truncates rather than widening its container.',
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'Defaults to default, 24px. Small is 20px, for a small field.',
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
      name: 'radius',
      type: union(RADII),
      description:
        'Defaults to md, a token standing on its own. sm is for a token nested inside a field, which Combobox passes for its chips.',
      control: (
        <ChoiceControl
          label="radius"
          value={values.radius}
          options={RADII}
          onChange={set('radius')}
        />
      ),
    },
    {
      name: 'startIcon',
      type: 'LucideIcon | ReactElement',
      description:
        'A 14px glyph before the label: a Lucide component, or an element for a mark that is not one, such as a logo.',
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
      name: 'avatar',
      type: 'ReactNode',
      description: (
        <>
          A person before the label. Put a <Code>Token.Avatar</Code> in it, which sizes itself to
          the token.
        </>
      ),
      control: <ToggleControl label="avatar" checked={values.avatar} onChange={set('avatar')} />,
    },
    {
      name: 'onRemove',
      type: 'MouseEventHandler<HTMLButtonElement>',
      description:
        'Passing it draws the remove button and gives the token its hover shadow. The caller takes the token away.',
      control: (
        <ToggleControl
          label="onRemove"
          checked={values.removable}
          onChange={(checked) => {
            set('removable')(checked)
            setRemoved(false)
          }}
        />
      ),
    },
    {
      name: 'removeLabel',
      type: 'string',
      description: 'The remove button’s name. Defaults to “Remove” and the label.',
      control: (
        <TextControl
          label="removeLabel"
          value={values.removeLabel}
          onChange={set('removeLabel')}
          placeholder={`Remove ${values.children}`}
        />
      ),
    },
    {
      name: 'labelHidden',
      type: 'boolean',
      description:
        'Shows only the icon or avatar and keeps the label for screen readers. Needs a glyph to show.',
      control: (
        <ToggleControl
          label="labelHidden"
          checked={values.labelHidden}
          onChange={set('labelHidden')}
        />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades it to 40% and disables the buttons inside it.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        removed ? (
          <Button appearance="secondary" size="small" onClick={() => setRemoved(false)}>
            Bring it back
          </Button>
        ) : (
          <Token
            size={values.size}
            radius={values.radius}
            startIcon={ICONS[values.startIcon]}
            avatar={values.avatar ? <Token.Avatar name="Sarah Chen" /> : undefined}
            onRemove={values.removable ? () => setRemoved(true) : undefined}
            removeLabel={values.removeLabel || undefined}
            labelHidden={values.labelHidden}
            disabled={values.disabled}
          >
            {values.children}
          </Token>
        )
      }
      code={tokenCode(values)}
      rows={rows}
      nameWidth={130}
      typeWidth={200}
      note={
        <>
          <Code>onClick</Code> or <Code>href</Code> makes the whole pill a button or a link;{' '}
          <Code>action</Code> makes it the trigger of a menu or popover, through{' '}
          <Code>Token.Action</Code>. <Code>endSlot</Code> takes a node after the label.{' '}
          <Code>interactive</Code> turns the hover on for a chip whose remove button comes from
          Combobox. Other <Code>{'<span>'}</Code> attributes, <Code>className</Code> and{' '}
          <Code>ref</Code> pass through.
        </>
      }
    />
  )
}
