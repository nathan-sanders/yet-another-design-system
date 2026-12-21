/**
 * The TopBar playground's state and the code it writes, as plain data so
 * `topBarCode.test.ts` can check it without a browser.
 *
 * Each slot is a choice of what the stories put in it. A slot holds JSX, so
 * the code is written out here rather than through `jsxElement`: one
 * attribute a line, each value indented under its name.
 */

/** A slot's empty choice: the prop left out. */
export const NONE = 'None'

export const START_CHOICES = [NONE, 'search', 'breadcrumbs'] as const
export const MIDDLE_CHOICES = [NONE, 'search'] as const
export const END_CHOICES = [NONE, 'actions'] as const

/** The stories' recent searches. */
export const RECENT = [
  { value: 'annual report', label: 'annual report' },
  { value: 'brand guidelines', label: 'brand guidelines' },
  { value: 'design tokens', label: 'design tokens' },
]

export const RECENT_CODE = `const recent = [
${RECENT.map((item) => `  { value: "${item.value}", label: "${item.label}" },`).join('\n')}
]`

export const SEARCH_CODE = `<Autocomplete
  items={recent}
  placeholder="Search…"
  appearance="ghost"
  aria-label="Search"
/>`

export const TRAIL_CODE = `<Breadcrumbs>
  <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
  <Breadcrumbs.Item>Atlas</Breadcrumbs.Item>
</Breadcrumbs>`

export const ACTIONS_CODE = `<>
  <Button appearance="ghost" startIcon={Share} aria-label="Share" />
  <ThemeControl />
</>`

export interface TopBarValues {
  start: (typeof START_CHOICES)[number]
  middle: (typeof MIDDLE_CHOICES)[number]
  end: (typeof END_CHOICES)[number]
}

/** The stories' Playground: no trail, so the search takes the start. */
export const TOP_BAR_DEFAULTS: TopBarValues = {
  start: 'search',
  middle: NONE,
  end: 'actions',
}

const indent = (code: string) => code.replace(/\n/g, '\n  ')

/** `name={…}` with a multi-line JSX value, as Prettier writes it. */
const slot = (name: string, code: string) => `${name}={\n  ${indent(code)}\n}`

/** The middle's search wears `TopBar.Search`, the file's wash. */
const WASHED_SEARCH = `<TopBar.Search>\n  ${indent(SEARCH_CODE)}\n</TopBar.Search>`

export function topBarCode(values: TopBarValues) {
  const slots = [
    values.start === 'search' && slot('start', SEARCH_CODE),
    values.start === 'breadcrumbs' && slot('start', TRAIL_CODE),
    values.middle === 'search' && slot('middle', WASHED_SEARCH),
    values.end === 'actions' && slot('end', ACTIONS_CODE),
  ].filter(Boolean) as string[]

  if (slots.length === 0) return '<TopBar />'
  return `<TopBar\n${slots.map((line) => `  ${indent(line)}`).join('\n')}\n/>`
}
