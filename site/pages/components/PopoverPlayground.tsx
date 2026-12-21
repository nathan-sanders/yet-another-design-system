import { useState } from 'react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Popover } from '../../../src/components/Popover'
import {
  ChoiceControl,
  Playground,
  TextControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  ALIGNS,
  MODALS,
  POPOVER_DEFAULTS,
  SIDES,
  modalValue,
  popoverCode,
  type PopoverValues,
} from './popoverCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: a live Popover behind its trigger, the code for the
 * whole composition, and a table of the popup's and the root's props with a
 * control for each.
 */
export function PopoverPlayground() {
  const [values, setValues] = useState(POPOVER_DEFAULTS)
  const set =
    <K extends keyof PopoverValues>(key: K) =>
    (value: PopoverValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'width',
      type: 'number',
      description: (
        <>
          On <Code>Popover.Popup</Code>. The panel’s width in pixels, border included. Defaults to
          324.
        </>
      ),
      control: <TextControl label="width" value={values.width} onChange={set('width')} numeric />,
    },
    {
      name: 'side',
      type: union(SIDES),
      description: (
        <>
          On <Code>Popover.Popup</Code>. Preferred side, defaults to bottom, and flips when it would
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
          On <Code>Popover.Popup</Code>. Alignment along that side. Defaults to start, so the panel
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
          On <Code>Popover.Popup</Code>. Gap between the trigger and the panel, in pixels. Defaults
          to 8, which keeps the panel’s shadow off its trigger.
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
          On <Code>Popover.Popup</Code>. Shift along the alignment axis, in pixels. Defaults to 0.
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
          On <Code>Popover.Popup</Code>. The dialog’s accessible name, for a popover with no{' '}
          <Code>Popover.Title</Code>. Prefer a Title, which shows the name to everybody.
        </>
      ),
      control: (
        <TextControl
          label="label"
          value={values.label}
          onChange={set('label')}
          placeholder="None"
        />
      ),
    },
    {
      name: 'modal',
      type: "boolean | 'trap-focus'",
      description: (
        <>
          On <Code>Popover</Code>. Defaults to false. True locks the page’s scroll and blocks clicks
          outside; trap-focus only holds focus inside. Either traps focus only when a{' '}
          <Code>Popover.Close</Code> is inside.
        </>
      ),
      control: (
        <ChoiceControl
          label="modal"
          value={values.modal}
          options={MODALS}
          onChange={set('modal')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <Popover modal={modalValue(values.modal)}>
          <Popover.Trigger render={<Button appearance="secondary">Share file</Button>} />
          <Popover.Popup
            width={typedNumber(values.width)}
            side={values.side}
            align={values.align}
            sideOffset={typedNumber(values.sideOffset)}
            alignOffset={typedNumber(values.alignOffset)}
            label={values.label || undefined}
          >
            <div className="flex items-center justify-between gap-2">
              <Popover.Title>Share this file</Popover.Title>
              <Popover.Close />
            </div>
            <Popover.Description>
              Anyone with the link can view it. You can revoke access at any time.
            </Popover.Description>
            <div className="flex justify-end gap-2">
              <Popover.Close render={<Button appearance="secondary">Cancel</Button>} />
              <Popover.Close render={<Button>Copy link</Button>} />
            </div>
          </Popover.Popup>
        </Popover>
      }
      code={popoverCode(values)}
      rows={rows}
      nameWidth={132}
      note={
        <>
          The root also takes Base UI’s <Code>open</Code>, <Code>defaultOpen</Code> and{' '}
          <Code>onOpenChange</Code>; the popup takes <Code>initialFocus</Code> and{' '}
          <Code>finalFocus</Code>. <Code>Popover.Title</Code>, <Code>Description</Code> and{' '}
          <Code>Close</Code> are under Parts on the Overview tab.
        </>
      }
    />
  )
}
