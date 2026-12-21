import { useState } from 'react'
import { ListFilter } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Checkbox } from '../../../src/components/Checkbox'
import { Code } from '../../../src/components/Code'
import { Drawer } from '../../../src/components/Drawer'
import { Field } from '../../../src/components/Field'
import { Input } from '../../../src/components/Input'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { DRAWER_DEFAULTS, SIDES, drawerCode, type DrawerValues } from './drawerCode'
import { typedNumber } from '../../docs/jsxCode'

/** The trigger every example opens its drawer from, as `TRIGGER_CODE` writes it. */
export function FiltersTrigger({ label = 'Filters' }: { label?: string }) {
  return (
    <Drawer.Trigger
      render={
        <Button appearance="secondary" startIcon={ListFilter}>
          {label}
        </Button>
      }
    />
  )
}

/** The stories' Filters form, as `FILTERS_BODY_CODE` writes it. */
export function FiltersBody() {
  return (
    <Drawer.Body className="flex flex-col gap-4">
      <Field label="Search">
        <Input placeholder="Name or owner" />
      </Field>
      <Checkbox.Group aria-label="Status" defaultValue={['draft']}>
        <Checkbox name="draft" label="Draft" />
        <Checkbox name="review" label="In review" />
        <Checkbox name="published" label="Published" />
      </Checkbox.Group>
      <div className="flex justify-end gap-2">
        <Drawer.Close render={<Button appearance="secondary">Reset</Button>} />
        <Drawer.Close render={<Button>Apply</Button>} />
      </div>
    </Drawer.Body>
  )
}

/**
 * The Properties tab: a trigger that opens the real Drawer, the code for the
 * whole composition, and a table of the props a reader sets, each with a
 * control.
 */
export function DrawerPlayground() {
  const [values, setValues] = useState(DRAWER_DEFAULTS)
  const set =
    <K extends keyof DrawerValues>(key: K) =>
    (value: DrawerValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'side',
      type: union(SIDES),
      description:
        'The edge it slides in from and swipes back to. Defaults to right. Below 768px, right and left become bottom.',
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
      name: 'modal',
      type: "boolean | 'trap-focus'",
      description:
        'Defaults to true: a scrim, focus held inside, the page inert. False drops the scrim and leaves the page live.',
      control: <ToggleControl label="modal" checked={values.modal} onChange={set('modal')} />,
    },
    {
      name: 'disablePointerDismissal',
      type: 'boolean',
      description: (
        <>
          Stops a press outside from closing it. Pair it with <Code>modal={'{false}'}</Code>, or a
          click on the page closes the drawer.
        </>
      ),
      control: (
        <ToggleControl
          label="disablePointerDismissal"
          checked={values.disablePointerDismissal}
          onChange={set('disablePointerDismissal')}
        />
      ),
    },
    {
      name: 'width',
      type: 'number',
      description: (
        <>
          On <Code>Drawer.Popup</Code>. The width in pixels for right and left; a bottom sheet is
          the viewport’s width. Defaults to 384.
        </>
      ),
      control: <TextControl label="width" value={values.width} onChange={set('width')} numeric />,
    },
    {
      name: 'closeButton',
      type: 'boolean',
      description: (
        <>
          On <Code>Drawer.Header</Code>. The ghost × at the end of the title row. On by default.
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
        <Drawer
          side={values.side}
          modal={values.modal}
          disablePointerDismissal={values.disablePointerDismissal}
        >
          <FiltersTrigger />
          <Drawer.Popup width={typedNumber(values.width)}>
            <Drawer.Header closeButton={values.closeButton}>Filters</Drawer.Header>
            <FiltersBody />
          </Drawer.Popup>
        </Drawer>
      }
      code={drawerCode(values)}
      rows={rows}
      nameWidth={220}
      note={
        <>
          Base UI’s root props pass through <Code>Drawer</Code>: <Code>open</Code>,{' '}
          <Code>defaultOpen</Code>, <Code>onOpenChange</Code>, <Code>snapPoints</Code> and the rest,
          all but <Code>swipeDirection</Code>, which <Code>side</Code> sets.{' '}
          <Code>Drawer.Popup</Code> takes <Code>label</Code> for a drawer with no title, and Base
          UI’s <Code>initialFocus</Code> and <Code>finalFocus</Code>. <Code>Drawer.Header</Code>{' '}
          takes <Code>icon</Code>, <Code>titleSlot</Code>, <Code>actions</Code> and{' '}
          <Code>headingLevel</Code>.
        </>
      }
    />
  )
}
