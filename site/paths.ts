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
}

export type SiteGroup = 'Foundations' | 'Components' | 'Data Viz'

export const pages: readonly SitePage[] = [
  { path: '/', title: 'Home' },
  { path: '/customize', title: 'Customize', storybook: 'foundations-overview--overview' },
  { path: '/docs/getting-started', title: 'Getting started' },
  { path: '/docs/theming', title: 'Theming' },

  // `Docs · Foundations` (40006772:103786)
  {
    path: '/docs/foundations/all-tokens',
    title: 'All tokens',
    group: 'Foundations',
    storybook: 'foundations-overview--overview',
  },
  {
    path: '/docs/foundations/color',
    title: 'Color',
    group: 'Foundations',
    storybook: 'foundations-color--primitives',
  },
  {
    path: '/docs/foundations/elevation',
    title: 'Elevation',
    group: 'Foundations',
    storybook: 'foundations-elevation--shadows',
  },
  {
    path: '/docs/foundations/icons',
    title: 'Icons',
    group: 'Foundations',
    storybook: 'components-icon--playground',
  },
  {
    path: '/docs/foundations/motion',
    title: 'Motion',
    group: 'Foundations',
    storybook: 'foundations-motion--durations',
  },
  {
    path: '/docs/foundations/radius',
    title: 'Radius',
    group: 'Foundations',
    storybook: 'foundations-shape--radius',
  },
  {
    path: '/docs/foundations/spacing',
    title: 'Spacing',
    group: 'Foundations',
    storybook: 'foundations-space--spacing',
  },
  {
    path: '/docs/foundations/typography',
    title: 'Typography',
    group: 'Foundations',
    storybook: 'foundations-typography--typography',
  },

  // `Docs · Components` (40006772:103787)
  {
    path: '/docs/components/button',
    title: 'Button',
    group: 'Components',
    storybook: 'components-button--playground',
  },

  // `Docs · Data Viz` (40006772:103788)
  {
    path: '/docs/data-viz/choosing-a-chart',
    title: 'Choosing a chart',
    group: 'Data Viz',
    storybook: 'data-viz-chart--swatches',
  },
  {
    path: '/docs/data-viz/radial',
    title: 'Radial',
    group: 'Data Viz',
    storybook: 'data-viz-radial--playground',
  },
]

export const pagePaths = pages.map((page) => page.path)

export const STORYBOOK = 'https://yet-ds.com/storybook/'
export const FIGMA_COMMUNITY =
  'https://www.figma.com/community/file/1677462869180640981/yet-another-design-system'
export const GITHUB = 'https://github.com/nathan-sanders/yet-another-design-system'
export const APPS = 'https://yet-ds.com/apps/'

/** A Storybook story, opened at its own page in the published Storybook. */
export function storybookStory(id: string) {
  return `${STORYBOOK}?path=/story/${id}`
}
