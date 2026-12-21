import { jsxBlock, jsxElement, typedNumber } from '../../docs/jsxCode'

/**
 * The Drawer playground's state and the code it writes, as plain data so
 * `drawerCode.test.ts` can check it without a browser.
 */
export const SIDES = ['right', 'left', 'bottom'] as const

export interface DrawerValues {
  side: (typeof SIDES)[number]
  modal: boolean
  disablePointerDismissal: boolean
  /** `Drawer.Popup`'s width, as typed: empty, or the default, leaves it out. */
  width: string
  /** `Drawer.Header`'s ×. */
  closeButton: boolean
}

export const DRAWER_DEFAULTS: DrawerValues = {
  side: 'right',
  modal: true,
  disablePointerDismissal: false,
  width: '384',
  closeButton: true,
}

/** The trigger every example opens the drawer from. */
export const TRIGGER_CODE = jsxElement('Drawer.Trigger', [
  'render={<Button appearance="secondary" startIcon={ListFilter}>Filters</Button>}',
])

/** What the playground's drawer holds under its header: the stories' Filters form. */
export const FILTERS_BODY_CODE = `<Drawer.Body className="flex flex-col gap-4">
  <Field label="Search">
    <Input placeholder="Name or owner" />
  </Field>
  <Checkbox.Group aria-label="Status" defaultValue={["draft"]}>
    <Checkbox name="draft" label="Draft" />
    <Checkbox name="review" label="In review" />
    <Checkbox name="published" label="Published" />
  </Checkbox.Group>
  <div className="flex justify-end gap-2">
    <Drawer.Close render={<Button appearance="secondary">Reset</Button>} />
    <Drawer.Close render={<Button>Apply</Button>} />
  </div>
</Drawer.Body>`

/**
 * The code for what the preview shows: the whole composition, Root to Body,
 * with every default left out.
 */
export function drawerCode(values: DrawerValues) {
  const width = typedNumber(values.width)
  const header = jsxElement(
    'Drawer.Header',
    [!values.closeButton && 'closeButton={false}'],
    'Filters',
  )
  const popup = jsxBlock(
    'Drawer.Popup',
    [width !== undefined && width !== Number(DRAWER_DEFAULTS.width) && `width={${width}}`],
    `${header}\n${FILTERS_BODY_CODE}`,
  )
  return jsxBlock(
    'Drawer',
    [
      values.side !== DRAWER_DEFAULTS.side && `side="${values.side}"`,
      !values.modal && 'modal={false}',
      values.disablePointerDismissal && 'disablePointerDismissal',
    ],
    `${TRIGGER_CODE}\n${popup}`,
  )
}
