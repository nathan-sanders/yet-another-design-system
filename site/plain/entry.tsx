import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router'

import { PlainContext } from '../docs/plain'
import {
  APPS,
  DESIGN_SKILL,
  FIGMA_COMMUNITY,
  GITHUB,
  pages,
  SITE,
  STORYBOOK,
  type SitePage,
} from '../paths'
import { componentFile, written } from '../written'
import { parse } from './tree'
import { blocksOf, plainText, toHtml, toMarkdown, type Block, type Inline } from './write'

/** A page as the build writes it: `prerender.ts` turns each into its files. */
export interface PlainPage {
  path: string
  title: string
  description: string
  /** The page's words as plain markup, for the page's own `index.html`. */
  html: string
  markdown: string
  /** An old address that sends people on. */
  moved: boolean
}

const text = (value: string): Inline[] => [{ kind: 'text', text: value }]
const link = (label: string, href: string): Inline => ({ kind: 'link', href, inline: text(label) })

/** `/docs/theming` as its Markdown file; an address off the site as it is. */
export function markdownUrl(href: string) {
  if (href.startsWith('#')) return href
  if (!href.startsWith('/')) return href
  const [, path, rest] = /^([^?#]*)(.*)$/.exec(href)!
  const page = pages.find((p) => p.path === path.replace(/(.)\/$/, '$1'))
  if (!page) return SITE + href
  // A `?tab=` means nothing in one document; a heading still does.
  const hash = rest.includes('#') ? rest.slice(rest.indexOf('#')) : ''
  return `${SITE}${markdownPath(page.path)}${hash}`
}

export const markdownPath = (path: string) => (path === '/' ? '/index.md' : `${path}.md`)

async function blocksFor(page: SitePage): Promise<Block[]> {
  const file = componentFile(page)
  const Page = file ? (await file())[`${page.title}Page`] : written[page.path]
  if (!Page) throw new Error(`No page to write out for ${page.path}`)
  return blocksOf(
    parse(
      renderToStaticMarkup(
        <PlainContext.Provider value={true}>
          <StaticRouter location={page.path}>
            <Page />
          </StaticRouter>
        </PlainContext.Provider>,
      ),
    ),
  )
}

/** The mono line under a title, which says where the source is: `… · src/components/Badge`. */
const isMeta = (words: string) =>
  /^(yet-another-design-system|src\/\S+|tokens\/\S*)( |$)/.test(words)

/**
 * What a page is, in its own words: a component's Usage paragraph, or any other
 * page's opening line. Whole sentences up to about what a search result shows.
 */
function describe(page: SitePage, blocks: Block[]) {
  if (page.description) return page.description
  const usage = blocks.findIndex((b) => b.kind === 'heading' && b.id === 'usage')
  const first = blocks
    .slice(usage + 1)
    .find((b) => b.kind === 'paragraph' && !isMeta(plainText(b.inline)))
  if (first?.kind !== 'paragraph') throw new Error(`Nothing describes ${page.path}`)
  const sentences = plainText(first.inline).split(/(?<=[.!?])\s+(?=[A-Z])/)
  let description = sentences[0]
  for (const sentence of sentences.slice(1)) {
    if (description.length + sentence.length > 160) break
    description += ` ${sentence}`
  }
  return description
}

const SUMMARY =
  'React components you copy into your project with the shadcn CLI, themed by design tokens that come from Figma. React 19, TypeScript, Tailwind CSS v4 and Base UI.'

/** The whole site on one page: `/llms.txt`, and Home's words, since Home itself is mostly drawn. */
function index(list: readonly { page: SitePage; description: string }[]): Block[] {
  const section = (title: string, of: typeof list): Block[] => [
    { kind: 'heading', level: 2, inline: text(title) },
    {
      kind: 'list',
      ordered: false,
      items: of.map(({ page, description }) => [
        link(page.title, page.path),
        ...text(`: ${description}`),
      ]),
    },
  ]
  const others: [string, string, string][] = [
    [
      'Registry index',
      `${SITE}/r/registry.json`,
      'Every installable item, as shadcn registry JSON.',
    ],
    ['Storybook', STORYBOOK, 'Every story, running in the browser.'],
    ['Demo apps', APPS, 'Yet Social, Yet Project and Yet Order, built only from the library.'],
    ['GitHub', GITHUB, 'The source, the tokens and each component’s decision record.'],
    ['Figma Community file', FIGMA_COMMUNITY, 'The library in Figma, bound to variables.'],
  ]
  return [
    { kind: 'heading', level: 1, inline: text('Yet Another Design System') },
    { kind: 'quote', inline: text(SUMMARY) },
    {
      kind: 'paragraph',
      inline: [
        ...text('Install the theme once with '),
        { kind: 'code', text: 'npx shadcn@latest add @yads/theme -y' },
        ...text(', then a component with '),
        { kind: 'code', text: 'npx shadcn@latest add @yads/button' },
        ...text('. The '),
        { kind: 'code', text: '@yads' },
        ...text(' registry has to be in components.json first: see '),
        link('Getting started', '/docs/getting-started'),
        ...text('. Style with semantic token utilities such as '),
        { kind: 'code', text: 'bg-surface-background-primary' },
        ...text(', never a palette color, a hex or a '),
        { kind: 'code', text: 'dark:' },
        ...text(' color variant.'),
      ],
    },
    {
      kind: 'paragraph',
      inline: [
        ...text('To design a screen that has no mockup, read the '),
        link('design skill', DESIGN_SKILL),
        ...text(' first. It covers structure, hierarchy, density, choosing a pattern and wording.'),
      ],
    },
    ...section(
      'Docs',
      list.filter(({ page }) => !page.group),
    ),
    ...(['Foundations', 'Components', 'Data Viz'] as const).flatMap((group) =>
      section(
        group,
        list.filter(({ page }) => page.group === group),
      ),
    ),
    { kind: 'heading', level: 2, inline: text('Optional') },
    {
      kind: 'list',
      ordered: false,
      items: others.map(([label, href, what]) => [link(label, href), ...text(`: ${what}`)]),
    },
  ]
}

/** Every page, written out. */
export async function writePages(): Promise<{ pages: PlainPage[]; llms: string }> {
  const drawn: { page: SitePage; description: string; blocks: Block[] }[] = []
  for (const page of pages) {
    if (page.path === '/') continue
    // Customize is a tool to use, so what there is to read is what it does.
    const blocks: Block[] =
      page.path === '/customize'
        ? [
            { kind: 'heading', level: 1, inline: text(page.title) },
            { kind: 'paragraph', inline: text(page.description!) },
            {
              kind: 'paragraph',
              inline: [
                ...text('It runs in a browser. The attributes it sets are on '),
                link('Theming', '/docs/theming'),
                ...text('.'),
              ],
            },
          ]
        : await blocksFor(page)
    drawn.push({ page, description: describe(page, blocks), blocks })
  }

  const home = index(drawn.filter(({ page }) => !page.moved))
  const all = [{ page: pages[0], description: SUMMARY, blocks: home }, ...drawn]
  return {
    llms: toMarkdown(home, markdownUrl),
    pages: all.map(({ page, description, blocks }) => ({
      path: page.path,
      title: page.title,
      description,
      html: toHtml(blocks),
      markdown: toMarkdown(blocks, markdownUrl),
      moved: page.moved ?? false,
    })),
  }
}
