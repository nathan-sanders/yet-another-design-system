import { useState } from 'react'
import { Archive, ChevronDown, Copy, FolderInput, Pencil, Trash } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Menu } from '../../../src/components/Menu'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { ALIGNS, MENU_DEFAULTS, SIDES, menuCode, type MenuValues } from './menuCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: a live Menu behind its trigger, the code for the whole
 * composition, and a table of the root's and the popup's props with a
 * control for each.
 */
export function MenuPlayground() {
  const [values, setValues] = useState(MENU_DEFAULTS)
  const set =
    <K extends keyof MenuValues>(key: K) =>
    (value: MenuValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'side',
      type: union(SIDES),
      description: (
        <>
          On <Code>Menu.Popup</Code>. Preferred side, defaults to bottom, and flips when it would
          leave the viewport.
        </>
      ),
      control: (
        <ChoiceControl
          label="side"
          value={values.side}
          options={SIDES}
          onChange={set('side')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'align',
      type: union(ALIGNS),
      description: (
        <>
          On <Code>Menu.Popup</Code>. Alignment along that side. Defaults to start, so the menu
          lines up with its trigger’s leading edge.
        </>
      ),
      control: (
        <ChoiceControl
          label="align"
          value={values.align}
          options={ALIGNS}
          onChange={set('align')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'sideOffset',
      type: 'number',
      description: (
        <>
          On <Code>Menu.Popup</Code>. Gap between the trigger and the menu, in pixels. Defaults to
          4.
        </>
      ),
      control: (
        <TextControl
          label="sideOffset"
          value={values.sideOffset}
          onChange={set('sideOffset')}
          numeric
        />
      ),
    },
    {
      name: 'alignOffset',
      type: 'number',
      description: (
        <>
          On <Code>Menu.Popup</Code>. Shift along the alignment axis, in pixels. Defaults to 0.
        </>
      ),
      control: (
        <TextControl
          label="alignOffset"
          value={values.alignOffset}
          onChange={set('alignOffset')}
          numeric
        />
      ),
    },
    {
      name: 'modal',
      type: 'boolean',
      description: (
        <>
          On <Code>Menu</Code>. While open, the page is scroll-locked and the rest of it can’t be
          clicked. Defaults to true.
        </>
      ),
      control: <ToggleControl label="modal" checked={values.modal} onChange={set('modal')} />,
    },
    {
      name: 'loopFocus',
      type: 'boolean',
      description: (
        <>
          On <Code>Menu</Code>. Whether the arrow keys wrap from the last row to the first. Defaults
          to true.
        </>
      ),
      control: (
        <ToggleControl label="loopFocus" checked={values.loopFocus} onChange={set('loopFocus')} />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: (
        <>
          On <Code>Menu</Code>. Disables the trigger, so the menu can’t open.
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
        <Menu modal={values.modal} loopFocus={values.loopFocus} disabled={values.disabled}>
          <Menu.Trigger
            render={
              <Button appearance="secondary" endIcon={ChevronDown}>
                Actions
              </Button>
            }
          />
          <Menu.Popup
            side={values.side}
            align={values.align}
            sideOffset={typedNumber(values.sideOffset)}
            alignOffset={typedNumber(values.alignOffset)}
          >
            <Menu.Group>
              <Menu.Item startIcon={Pencil}>Rename</Menu.Item>
              <Menu.Item startIcon={Copy}>Duplicate</Menu.Item>
              <Menu.Item startIcon={FolderInput} disabled>
                Move to folder
              </Menu.Item>
            </Menu.Group>
            <Menu.Group>
              <Menu.Item startIcon={Archive}>Archive</Menu.Item>
              <Menu.Item startIcon={Trash} destructive>
                Delete
              </Menu.Item>
            </Menu.Group>
          </Menu.Popup>
        </Menu>
      }
      code={menuCode(values)}
      rows={rows}
      nameWidth={132}
      note={
        <>
          The root also takes Base UI’s <Code>open</Code>, <Code>defaultOpen</Code>,{' '}
          <Code>onOpenChange</Code> and <Code>closeParentOnEsc</Code>. The rows’ own props, from{' '}
          <Code>Menu.Item</Code> to <Code>Menu.RadioItem</Code>, are under Parts on the Overview
          tab.
        </>
      }
    />
  )
}
