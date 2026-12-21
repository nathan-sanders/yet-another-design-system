import { jsxBlock, jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Panel playground's state and the code it writes, as plain data so
 * `panelCode.test.ts` can check it without a browser.
 */
export const SIDES = ['right', 'left'] as const
export const HEADING_LEVELS = ['2', '3', '4', '5', '6'] as const

export interface PanelValues {
  ariaLabel: string
  open: boolean
  side: (typeof SIDES)[number]
  resizable: boolean
  /** Off is what the preview's contained shell gives it; on writes the prop. */
  floating: boolean
  headingLevel: (typeof HEADING_LEVELS)[number]
  /** `Panel.Header`'s ×. */
  closeButton: boolean
}

export const PANEL_DEFAULTS: PanelValues = {
  ariaLabel: 'Details',
  open: false,
  side: 'right',
  resizable: false,
  floating: false,
  headingLevel: '2',
  closeButton: true,
}

/** The page beside the panel in every preview: its toggle, and a line of text. */
export function pageCode(label: string) {
  return `<AppShell.Page>
  {/* In an app, a TopBar and AppShell.Content. */}
  <div className="flex flex-col items-end gap-2 p-4">
    <Button
      appearance="ghost"
      startIcon={PanelRight}
      ${stringAttribute('aria-label', label)}
      aria-pressed={open}
      onClick={() => setOpen(!open)}
    />
    <Text color="subtle">
      The panel pushes this page over rather than covering it.
    </Text>
  </div>
</AppShell.Page>`
}

/** What the playground's panel holds under its header. */
export const DETAILS_BODY_CODE = `<Panel.Body className="flex flex-col gap-4">
  <Field label="Name">
    <Input defaultValue="Q3 engagement report" />
  </Field>
  <Field label="Owner">
    <Input defaultValue="Nathan Sanders" />
  </Field>
</Panel.Body>`

/**
 * The code for what the preview shows: a shell, the page, and the panel on a
 * `useState`, written after the page for `right` and before it for `left`, as
 * DOM order is layout order. Every default is left out.
 */
export function panelCode(values: PanelValues) {
  const header = jsxElement(
    'Panel.Header',
    ['icon={Info}', !values.closeButton && 'closeButton={false}'],
    'Details',
  )
  const panel = jsxBlock(
    'Panel',
    [
      stringAttribute('aria-label', values.ariaLabel),
      'open={open}',
      'onOpenChange={setOpen}',
      values.side !== PANEL_DEFAULTS.side && `side="${values.side}"`,
      values.resizable && 'resizable',
      values.floating && 'floating',
      values.headingLevel !== PANEL_DEFAULTS.headingLevel &&
        `headingLevel={${values.headingLevel}}`,
    ],
    `${header}\n${DETAILS_BODY_CODE}`,
  )
  const page = pageCode(values.ariaLabel)
  const row = values.side === 'right' ? `${page}\n${panel}` : `${panel}\n${page}`
  const state = `const [open, setOpen] = useState(${values.open})`
  return `${state}\n\n${jsxBlock('AppShell', [], row)}`
}
