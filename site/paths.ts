/**
 * Every page on the doc site, in nav order: what the router renders, what the
 * search finds, and what the build writes a folder for (`vite.config.ts`).
 * Plain data, no JSX, because the Vite config imports it too.
 *
 * The pages follow the Figma page `↪ Doc site` (`40006666:8405`), section by
 * section. A page with a `storybook` id is designed in Figma but not written
 * here yet: it renders a short page that says so and links to the same thing
 * in Storybook, so the nav can already be the whole site.
 */
export interface SitePage {
  path: string
  title: string
  /** The nav group a page sits under: Foundations, Components or Data Viz. */
  group?: SiteGroup
  /** A Storybook story id, for a page that is not written yet. */
  storybook?: string
  /**
   * What the page is, for search results, link previews and `llms.txt`. Only
   * for a page with no words of its own to take it from: every other page's is
   * its own opening sentence (`plain/entry.tsx`).
   */
  description?: string
  /** An old address that sends people on. Left out of the sitemap and `llms.txt`. */
  moved?: boolean
}

export type SiteGroup = 'Foundations' | 'Components' | 'Data Viz'

export const pages: readonly SitePage[] = [
  { path: '/', title: 'Home' },
  {
    path: '/customize',
    title: 'Customize',
    description:
      'Preview fonts, neutral ramps, primary color and radius on real components, then copy the theme.css that matches.',
  },
  { path: '/docs/getting-started', title: 'Getting started' },
  { path: '/docs/theming', title: 'Theming' },
  { path: '/docs/agents', title: 'Build with an agent' },
  // The old coming-soon page, which now sends people to the app.
  { path: '/yet-order', title: 'Yet Order', moved: true },

  // `Docs · Foundations` (40006772:103786)
  { path: '/docs/foundations/all-tokens', title: 'All tokens', group: 'Foundations' },
  { path: '/docs/foundations/color', title: 'Color', group: 'Foundations' },
  { path: '/docs/foundations/elevation', title: 'Elevation', group: 'Foundations' },
  { path: '/docs/foundations/icons', title: 'Icons', group: 'Foundations' },
  { path: '/docs/foundations/motion', title: 'Motion', group: 'Foundations' },
  { path: '/docs/foundations/radius', title: 'Radius', group: 'Foundations' },
  { path: '/docs/foundations/spacing', title: 'Spacing', group: 'Foundations' },
  { path: '/docs/foundations/typography', title: 'Typography', group: 'Foundations' },

  // `Docs · Components` (40006772:103787). One page per component folder, titled
  // as it is imported; the file is `pages/components/{title}.tsx`, exporting
  // `{title}Page` (see `main.tsx`).
  { path: '/docs/components/accordion', title: 'Accordion', group: 'Components' },
  { path: '/docs/components/alert-dialog', title: 'AlertDialog', group: 'Components' },
  { path: '/docs/components/app-shell', title: 'AppShell', group: 'Components' },
  { path: '/docs/components/aspect-ratio', title: 'AspectRatio', group: 'Components' },
  { path: '/docs/components/autocomplete', title: 'Autocomplete', group: 'Components' },
  { path: '/docs/components/avatar', title: 'Avatar', group: 'Components' },
  { path: '/docs/components/badge', title: 'Badge', group: 'Components' },
  { path: '/docs/components/banner', title: 'Banner', group: 'Components' },
  { path: '/docs/components/bento-grid', title: 'BentoGrid', group: 'Components' },
  { path: '/docs/components/breadcrumbs', title: 'Breadcrumbs', group: 'Components' },
  { path: '/docs/components/button', title: 'Button', group: 'Components' },
  { path: '/docs/components/calendar', title: 'Calendar', group: 'Components' },
  { path: '/docs/components/card', title: 'Card', group: 'Components' },
  { path: '/docs/components/carousel', title: 'Carousel', group: 'Components' },
  { path: '/docs/components/chat', title: 'Chat', group: 'Components' },
  { path: '/docs/components/checkbox', title: 'Checkbox', group: 'Components' },
  { path: '/docs/components/code', title: 'Code', group: 'Components' },
  { path: '/docs/components/code-block', title: 'CodeBlock', group: 'Components' },
  { path: '/docs/components/combobox', title: 'Combobox', group: 'Components' },
  { path: '/docs/components/content-block', title: 'ContentBlock', group: 'Components' },
  { path: '/docs/components/context-menu', title: 'ContextMenu', group: 'Components' },
  { path: '/docs/components/dialog', title: 'Dialog', group: 'Components' },
  { path: '/docs/components/divider', title: 'Divider', group: 'Components' },
  { path: '/docs/components/drag-and-drop', title: 'DragAndDrop', group: 'Components' },
  { path: '/docs/components/drawer', title: 'Drawer', group: 'Components' },
  { path: '/docs/components/field', title: 'Field', group: 'Components' },
  { path: '/docs/components/file-input', title: 'FileInput', group: 'Components' },
  { path: '/docs/components/form', title: 'Form', group: 'Components' },
  { path: '/docs/components/icon', title: 'Icon', group: 'Components' },
  { path: '/docs/components/input', title: 'Input', group: 'Components' },
  { path: '/docs/components/kbd', title: 'Kbd', group: 'Components' },
  { path: '/docs/components/link', title: 'Link', group: 'Components' },
  { path: '/docs/components/menu', title: 'Menu', group: 'Components' },
  { path: '/docs/components/nav', title: 'Nav', group: 'Components' },
  { path: '/docs/components/number-input', title: 'NumberInput', group: 'Components' },
  { path: '/docs/components/otp-input', title: 'OTPInput', group: 'Components' },
  { path: '/docs/components/outline', title: 'Outline', group: 'Components' },
  { path: '/docs/components/pagination', title: 'Pagination', group: 'Components' },
  { path: '/docs/components/panel', title: 'Panel', group: 'Components' },
  { path: '/docs/components/popover', title: 'Popover', group: 'Components' },
  { path: '/docs/components/progress-bar', title: 'ProgressBar', group: 'Components' },
  { path: '/docs/components/questionnaire', title: 'Questionnaire', group: 'Components' },
  { path: '/docs/components/radio', title: 'Radio', group: 'Components' },
  { path: '/docs/components/resize', title: 'Resize', group: 'Components' },
  { path: '/docs/components/segmented-control', title: 'SegmentedControl', group: 'Components' },
  { path: '/docs/components/select', title: 'Select', group: 'Components' },
  { path: '/docs/components/skeleton', title: 'Skeleton', group: 'Components' },
  { path: '/docs/components/slider', title: 'Slider', group: 'Components' },
  { path: '/docs/components/stepper', title: 'Stepper', group: 'Components' },
  { path: '/docs/components/switch', title: 'Switch', group: 'Components' },
  { path: '/docs/components/table', title: 'Table', group: 'Components' },
  { path: '/docs/components/tabs', title: 'Tabs', group: 'Components' },
  { path: '/docs/components/text', title: 'Text', group: 'Components' },
  { path: '/docs/components/text-area', title: 'TextArea', group: 'Components' },
  { path: '/docs/components/theme-control', title: 'ThemeControl', group: 'Components' },
  { path: '/docs/components/toast', title: 'Toast', group: 'Components' },
  { path: '/docs/components/token', title: 'Token', group: 'Components' },
  { path: '/docs/components/tooltip', title: 'Tooltip', group: 'Components' },
  { path: '/docs/components/top-bar', title: 'TopBar', group: 'Components' },
  { path: '/docs/components/tree-list', title: 'TreeList', group: 'Components' },

  // `Docs · Data Viz` (40006772:103788)
  { path: '/docs/data-viz/choosing-a-chart', title: 'Choosing a chart', group: 'Data Viz' },
  { path: '/docs/data-viz/area-series', title: 'AreaSeries', group: 'Data Viz' },
  { path: '/docs/data-viz/chart', title: 'Chart', group: 'Data Viz' },
  { path: '/docs/data-viz/donut', title: 'Donut', group: 'Data Viz' },
  { path: '/docs/data-viz/gauge', title: 'Gauge', group: 'Data Viz' },
  { path: '/docs/data-viz/heat-map', title: 'HeatMap', group: 'Data Viz' },
  { path: '/docs/data-viz/horizontal-bar', title: 'HorizontalBar', group: 'Data Viz' },
  { path: '/docs/data-viz/line-series', title: 'LineSeries', group: 'Data Viz' },
  { path: '/docs/data-viz/metric', title: 'Metric', group: 'Data Viz' },
  { path: '/docs/data-viz/radar', title: 'Radar', group: 'Data Viz' },
  { path: '/docs/data-viz/radial', title: 'Radial', group: 'Data Viz' },
  { path: '/docs/data-viz/sankey', title: 'Sankey', group: 'Data Viz' },
  { path: '/docs/data-viz/scatter', title: 'Scatter', group: 'Data Viz' },
  { path: '/docs/data-viz/spark', title: 'Spark', group: 'Data Viz' },
  { path: '/docs/data-viz/stacked-bar', title: 'StackedBar', group: 'Data Viz' },
  { path: '/docs/data-viz/tree-map', title: 'TreeMap', group: 'Data Viz' },
  { path: '/docs/data-viz/vertical-bar', title: 'VerticalBar', group: 'Data Viz' },
]

export const SITE = 'https://yet-ds.com'

export const STORYBOOK = 'https://yet-ds.com/storybook/'
export const FIGMA_COMMUNITY =
  'https://www.figma.com/community/file/1677462869180640981/yet-another-design-system'
export const GITHUB = 'https://github.com/nathan-sanders/yet-another-design-system'
export const APPS = 'https://yet-ds.com/apps/'

/** Where the build puts the design skill (`plain/prerender.ts`). A file, not a page. */
export const DESIGN_SKILL = '/skills/yads-design/SKILL.md'

/** A Storybook story, opened at its own page in the published Storybook. */
export function storybookStory(id: string) {
  return `${STORYBOOK}?path=/story/${id}`
}
