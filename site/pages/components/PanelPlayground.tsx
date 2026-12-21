import { useState, type ReactNode } from 'react'
import { Info, PanelRight } from 'lucide-react'

import { AppShell } from '../../../src/components/AppShell'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Input } from '../../../src/components/Input'
import { Panel, type PanelHeadingLevel } from '../../../src/components/Panel'
import { Text } from '../../../src/components/Text'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { HEADING_LEVELS, PANEL_DEFAULTS, SIDES, panelCode, type PanelValues } from './panelCode'

/**
 * A small shell for a preview: a Panel is a region of an AppShell, beside
 * the page, so it can't be shown on its own. 480 tall in place of the
 * shell's full viewport, and the page is a plain `div` rather than a TopBar
 * and `AppShell.Content`, which would put a second `<header>` and `<main>`
 * inside this page's own. `pageCode` writes the page part.
 */
export function PreviewShell({
  label = 'Details',
  side = 'right',
  open,
  onOpenChange,
  children,
}: {
  label?: string
  side?: 'right' | 'left'
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The Panel. */
  children: ReactNode
}) {
  const page = (
    <AppShell.Page>
      <div className="flex flex-col items-end gap-2 p-4">
        <Button
          appearance="ghost"
          startIcon={PanelRight}
          aria-label={label}
          aria-pressed={open}
          onClick={() => onOpenChange(!open)}
        />
        <Text color="subtle">The panel pushes this page over rather than covering it.</Text>
      </div>
    </AppShell.Page>
  )
  return (
    <AppShell className="h-120 rounded-container-inner">
      {side === 'left' && children}
      {page}
      {side === 'right' && children}
    </AppShell>
  )
}

/** The playground's form, as `DETAILS_BODY_CODE` writes it. */
export function DetailsBody() {
  return (
    <Panel.Body className="flex flex-col gap-4">
      <Field label="Name">
        <Input defaultValue="Q3 engagement report" />
      </Field>
      <Field label="Owner">
        <Input defaultValue="Nathan Sanders" />
      </Field>
    </Panel.Body>
  )
}

/**
 * The Properties tab: a small shell with the real Panel in it, the code for
 * the whole composition, and a table of the props a reader sets.
 */
export function PanelPlayground() {
  const [values, setValues] = useState(PANEL_DEFAULTS)
  const set =
    <K extends keyof PanelValues>(key: K) =>
    (value: PanelValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))
  const label = values.ariaLabel

  const rows: PropRow[] = [
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Required. Names the landmark and the resize handle (“Resize Details”), so say what the panel holds.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'open',
      type: 'boolean',
      description: (
        <>
          Whether it is open. Controlled; pair it with <Code>onOpenChange</Code>, which Escape and
          the × call. Closed, it renders nothing. <Code>defaultOpen</Code> starts it open and takes
          no focus.
        </>
      ),
      control: <ToggleControl label="open" checked={values.open} onChange={set('open')} />,
    },
    {
      name: 'side',
      type: union(SIDES),
      description:
        'The edge it enters from. Defaults to right. Write it after the page for right and before it for left: DOM order is layout order.',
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
      name: 'resizable',
      type: 'boolean',
      description:
        'Draws a handle on the seam to drag it between 320 and 640 wide (160 and 560 tall on a phone).',
      control: (
        <ToggleControl label="resizable" checked={values.resizable} onChange={set('resizable')} />
      ),
    },
    {
      name: 'floating',
      type: 'boolean',
      description:
        'Lifts the card with the low shadow. Defaults to the shell’s: on in a floating framed shell, off otherwise, as here.',
      control: (
        <ToggleControl label="floating" checked={values.floating} onChange={set('floating')} />
      ),
    },
    {
      name: 'headingLevel',
      type: union(HEADING_LEVELS).replace(/'/g, ''),
      description: 'The heading Panel.Header renders. Defaults to 2.',
      control: (
        <ChoiceControl
          label="headingLevel"
          value={values.headingLevel}
          options={HEADING_LEVELS}
          onChange={set('headingLevel')}
        />
      ),
    },
    {
      name: 'closeButton',
      type: 'boolean',
      description: (
        <>
          On <Code>Panel.Header</Code>. The ghost × at the end of the title row. On by default.
        </>
      ),
      control: (
        <ToggleControl
          label="closeButton"
          checked={values.closeButton}
          onChange={set('closeButton')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <PreviewShell
          label={label}
          side={values.side}
          open={values.open}
          onOpenChange={set('open')}
        >
          <Panel
            aria-label={label}
            open={values.open}
            onOpenChange={set('open')}
            side={values.side}
            resizable={values.resizable}
            floating={values.floating || undefined}
            headingLevel={Number(values.headingLevel) as PanelHeadingLevel}
          >
            <Panel.Header icon={Info} closeButton={values.closeButton}>
              Details
            </Panel.Header>
            <DetailsBody />
          </Panel>
        </PreviewShell>
      }
      code={panelCode(values)}
      rows={rows}
      nameWidth={136}
      note={
        <>
          The size props are pixels: <Code>width</Code> or <Code>defaultWidth</Code> (384),{' '}
          <Code>minWidth</Code> and <Code>maxWidth</Code>, and below 768px <Code>height</Code> or{' '}
          <Code>defaultHeight</Code> (320), <Code>minHeight</Code> and <Code>maxHeight</Code>, with{' '}
          <Code>onWidthChange</Code> and <Code>onHeightChange</Code>. <Code>initialFocus</Code> and{' '}
          <Code>finalFocus</Code> take a ref. A panel written inside another one stacks, and ignores
          its own side, size and <Code>resizable</Code>. Every other <Code>{'<aside>'}</Code>{' '}
          attribute passes through. <Code>Panel.Header</Code> also takes <Code>icon</Code>,{' '}
          <Code>titleSlot</Code> and <Code>actions</Code>.
        </>
      }
    />
  )
}
