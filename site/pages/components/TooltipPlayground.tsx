import { useState } from 'react'
import { Link } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Tooltip } from '../../../src/components/Tooltip'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { ALIGNS, SIDES, TOOLTIP_DEFAULTS, tooltipCode, type TooltipValues } from './tooltipCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: a live Tooltip round a Button, the code for it, and a
 * table of every prop with a control that sets it.
 */
export function TooltipPlayground() {
  const [values, setValues] = useState(TOOLTIP_DEFAULTS)
  const set =
    <K extends keyof TooltipValues>(key: K) =>
    (value: TooltipValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'ReactNode',
      description: 'The tooltip’s text. Required. It describes the trigger; it does not name it.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'side',
      type: union(SIDES),
      description: 'Preferred side. Defaults to top, and flips when it would leave the viewport.',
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
      description: 'Alignment along that side. Defaults to center.',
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
      description: 'Gap between the trigger and the popup, in pixels. Defaults to 4.',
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
      name: 'delay',
      type: 'number',
      description:
        'How long to hover before it opens, in milliseconds. Base UI’s default is 600. Focus opens it at once.',
      control: <TextControl label="delay" value={values.delay} onChange={set('delay')} numeric />,
    },
    {
      name: 'closeDelay',
      type: 'number',
      description: 'How long to wait before it closes, in milliseconds. Defaults to 0.',
      control: (
        <TextControl
          label="closeDelay"
          value={values.closeDelay}
          onChange={set('closeDelay')}
          numeric
        />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Turns the tooltip off without unmounting the trigger.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <Tooltip
          label={values.label}
          side={values.side}
          align={values.align}
          sideOffset={typedNumber(values.sideOffset)}
          delay={typedNumber(values.delay)}
          closeDelay={typedNumber(values.closeDelay)}
          disabled={values.disabled}
        >
          <Button appearance="secondary" startIcon={Link}>
            Copy link
          </Button>
        </Tooltip>
      }
      code={tooltipCode(values)}
      rows={rows}
      note={
        <>
          <Code>children</Code> is the trigger: one element that takes a ref, such as a Button,
          Avatar or Badge. <Code>className</Code> goes to the popup. <Code>Tooltip.Provider</Code>{' '}
          and the raw <Code>Root</Code>, <Code>Trigger</Code>, <Code>Portal</Code>,{' '}
          <Code>Positioner</Code> and <Code>Popup</Code> are Base UI’s, for a controlled tooltip or
          one anchored to something else.
        </>
      }
    />
  )
}
