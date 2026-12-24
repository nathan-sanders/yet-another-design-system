import { escapeHtml } from './write.ts'

/** What one page's `index.html` needs that the built one does not say. */
export interface PageHead {
  /** Its address with the trailing slash Pages serves it at. */
  url: string
  title: string
  description: string
  /** The page's Markdown file. */
  markdown: string
  image: string
  imageAlt: string
  /** An old address: keep it out of search. */
  moved: boolean
  /** The page's words, for a reader with no JavaScript. */
  html: string
}

/** Swap exactly one match, or stop the build: a template that moved must not fail quietly. */
function swap(html: string, pattern: RegExp, replacement: string) {
  if (!pattern.test(html)) throw new Error(`site/index.html has nothing matching ${pattern}`)
  // A function, so a `$` in the text is only a `$`.
  return html.replace(pattern, () => replacement)
}

/** The built `index.html` as one page's own: its title, its description, its previews, its words. */
export function pageHtml(template: string, head: PageHead) {
  const e = escapeHtml
  const property = (name: string, value: string) =>
    `<meta property="${name}" content="${e(value)}" />`
  const tags = [
    `<title>${e(head.title)}</title>`,
    ...(head.moved
      ? ['<meta name="robots" content="noindex" />']
      : [
          `<link rel="canonical" href="${e(head.url)}" />`,
          `<link rel="alternate" type="text/markdown" href="${e(head.markdown)}" />`,
        ]),
    property('og:type', 'website'),
    property('og:site_name', 'Yet Another Design System'),
    property('og:title', head.title),
    property('og:description', head.description),
    property('og:url', head.url),
    property('og:image', head.image),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    property('og:image:alt', head.imageAlt),
    '<meta name="twitter:card" content="summary_large_image" />',
  ]
  let html = swap(template, /<title>[^<]*<\/title>/, tags.join('\n    '))
  html = swap(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${e(head.description)}" />`,
  )
  return swap(
    html,
    /<div id="root"><\/div>/,
    `<div id="root"><article data-plain>\n${head.html}\n</article></div>`,
  )
}

export function sitemap(urls: readonly string[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join('\n')}
</urlset>
`
}
