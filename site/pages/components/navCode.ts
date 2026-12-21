import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Nav playground's state and the code it writes, as plain data so
 * `navCode.test.ts` can check it without a browser. The playground drives
 * `SideNav`, the family's main bar; the other parts are composed in the
 * Overview's examples.
 */

/** The empty choice for a slot. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'

/** What `children` can be: the sectioned rail the stories draw, or a flat one. */
export const CHILDREN = ['sections', 'flat'] as const

/** The rail's sections and a collapsible group, as `SideNav`'s Playground story has them. */
export const SECTIONS_CODE = `<SideNav.Section header="Workspace">
  <NavItem href="/" startIcon={House} selected>Home</NavItem>
  <NavItem href="/inbox" startIcon={Inbox} end={<Badge>3</Badge>}>Inbox</NavItem>
  <NavItem href="/reports" startIcon={ChartNoAxesColumn}>Reports</NavItem>
</SideNav.Section>
<SideNav.Section header="Projects">
  <SideNav.Group label="Atlas" startIcon={Folder} defaultOpen>
    <NavItem href="/atlas">Overview</NavItem>
    <NavItem href="/atlas/tasks">Tasks</NavItem>
  </SideNav.Group>
  <NavItem href="/team" startIcon={Users}>Team</NavItem>
</SideNav.Section>`

/** The `Flat` story: no headers and no groups, which is what a small app wants. */
export const FLAT_CODE = `<NavItem href="/" startIcon={House} selected>Home</NavItem>
<NavItem href="/inbox" startIcon={Inbox}>Inbox</NavItem>`

export const CHILDREN_CODE: Record<(typeof CHILDREN)[number], string> = {
  sections: SECTIONS_CODE,
  flat: FLAT_CODE,
}

/** The slot controls' one non-empty choice each, by the name the menu shows. */
export const LOGO = 'Logo'
export const UTILITIES = 'Help and account'
export const TOP = 'Search'
export const BOTTOM = 'What’s new'

export const UTILITIES_CODE = `<>
  <NavItem href="/help" startIcon={CircleHelp}>Help</NavItem>
  <NavItem href="/notifications" startIcon={Bell} newIndicator>
    Notifications
  </NavItem>
  <NavItem
    href="/account"
    start={<Avatar name="Alex Kim" size="x-small" surface="nav" />}
  >
    Alex Kim
  </NavItem>
</>`

export const TOP_CODE = `<NavItem startIcon={Search} end={<Kbd keys="mod+k" />}>Search</NavItem>`

export const BOTTOM_CODE = `<NavItem href="/whats-new" startIcon={Sparkles}>What’s new</NavItem>`

export interface NavValues {
  children: (typeof CHILDREN)[number]
  ariaLabel: string
  logo: string
  utilities: string
  top: string
  bottom: string
  defaultCollapsed: boolean
  floating: boolean
  resizable: boolean
  /** As typed: empty, or not a number, means the prop is left out. */
  defaultWidth: string
  minWidth: string
  maxWidth: string
}

/** `SideNav`'s own defaults: 224 drawn, 192 to 400 when resized. */
export const WIDTH = 224
export const MIN_WIDTH = 192
export const MAX_WIDTH = 400

export const NAV_DEFAULTS: NavValues = {
  children: 'sections',
  ariaLabel: 'Main',
  logo: LOGO,
  utilities: UTILITIES,
  top: NONE,
  bottom: NONE,
  defaultCollapsed: false,
  floating: false,
  resizable: false,
  defaultWidth: String(WIDTH),
  minWidth: String(MIN_WIDTH),
  maxWidth: String(MAX_WIDTH),
}

/** A JSX value that spans lines, indented under its attribute. */
const block = (name: string, code: string) => `${name}={${code}}`

/** A number prop, written only when it is set and differs from the default. */
const numberAttribute = (name: string, value: string, fallback: number) => {
  const number = typedNumber(value)
  return number !== undefined && number !== fallback && `${name}={${number}}`
}

/**
 * The code for what the preview shows. `aria-label` is always written: the
 * type requires it. Everything else only when it differs from the default,
 * slots that are on included.
 */
export function navCode(values: NavValues) {
  return jsxElement(
    'SideNav',
    [
      stringAttribute('aria-label', values.ariaLabel),
      values.logo !== NONE && 'logo={<Logo />}',
      values.top !== NONE && block('top', TOP_CODE),
      values.bottom !== NONE && block('bottom', BOTTOM_CODE),
      values.utilities !== NONE && block('utilities', UTILITIES_CODE),
      values.defaultCollapsed && 'defaultCollapsed',
      values.floating && 'floating',
      values.resizable && 'resizable',
      numberAttribute('defaultWidth', values.defaultWidth, WIDTH),
      numberAttribute('minWidth', values.minWidth, MIN_WIDTH),
      numberAttribute('maxWidth', values.maxWidth, MAX_WIDTH),
    ],
    // `jsxElement` indents the first line of the children; the rest follow it.
    CHILDREN_CODE[values.children].replace(/\n/g, '\n  '),
  )
}
