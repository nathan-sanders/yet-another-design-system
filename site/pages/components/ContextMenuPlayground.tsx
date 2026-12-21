import { useState } from 'react'
import { ClipboardPaste, Copy, Scissors, Trash } from 'lucide-react'

import { Code } from '../../../src/components/Code'
import { ContextMenu } from '../../../src/components/ContextMenu'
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
  ALIGNS,
  AREA_CLASSES,
  AT_POINTER,
  CONTEXT_MENU_DEFAULTS,
  SIDES,
  contextMenuCode,
  type ContextMenuValues,
} from './contextMenuCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: an area to right-click, the code for the whole
 * composition, and a table of the root's and the popup's props with a
 * control for each.
 */
export function ContextMenuPlayground() {
  const [values, setValues] = useState(CONTEXT_MENU_DEFAULTS)
  const set =
    <K extends keyof ContextMenuValues>(key: K) =>
    (value: ContextMenuValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'side',
      type: union(SIDES.filter((side) => side !== AT_POINTER)),
      description: (
        <>
          On <Code>ContextMenu.Popup</Code>. Left out, the menu opens at the pointer. Set it and the
          menu sits beside the click point like an ordinary popup.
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
          On <Code>ContextMenu.Popup</Code>. Alignment along that side. Base UI uses start when it
          is left out.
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
          On <Code>ContextMenu.Popup</Code>. Gap from the pointer, in pixels. Left out, Base UI sets
          the numbers that hug the pointer.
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
          On <Code>ContextMenu.Popup</Code>. Shift along the alignment axis, in pixels.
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
      name: 'label',
      type: 'string',
      description: (
        <>
          On <Code>ContextMenu.Popup</Code>. The menu’s accessible name, announced when it opens.
          Defaults to Context menu; name it after the thing you right-clicked.
        </>
      ),
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'loopFocus',
      type: 'boolean',
      description: (
        <>
          On <Code>ContextMenu</Code>. Whether the arrow keys wrap from the last row to the first.
          Defaults to true.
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
          On <Code>ContextMenu</Code>. Right-click gets the browser’s own menu back.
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
        <ContextMenu loopFocus={values.loopFocus} disabled={values.disabled}>
          <ContextMenu.Trigger className={AREA_CLASSES}>Right-click this area</ContextMenu.Trigger>
          <ContextMenu.Popup
            side={values.side === AT_POINTER ? undefined : values.side}
            align={values.align}
            sideOffset={typedNumber(values.sideOffset)}
            alignOffset={typedNumber(values.alignOffset)}
            label={values.label}
          >
            <ContextMenu.Group>
              <ContextMenu.Item startIcon={Scissors}>Cut</ContextMenu.Item>
              <ContextMenu.Item startIcon={Copy}>Copy</ContextMenu.Item>
              <ContextMenu.Item startIcon={ClipboardPaste}>Paste</ContextMenu.Item>
            </ContextMenu.Group>
            <ContextMenu.Group>
              <ContextMenu.Item startIcon={Trash} destructive>
                Delete
              </ContextMenu.Item>
            </ContextMenu.Group>
          </ContextMenu.Popup>
        </ContextMenu>
      }
      code={contextMenuCode(values)}
      rows={rows}
      nameWidth={132}
      note={
        <>
          The trigger is a <Code>{'<div>'}</Code>, or your own element through <Code>render</Code>,
          which has to spread the props it is given. The root also takes Base UI’s <Code>open</Code>
          , <Code>onOpenChange</Code> and <Code>closeParentOnEsc</Code>. The rows are Menu’s, with
          the same props: see Parts on the Overview tab.
        </>
      }
    />
  )
}
