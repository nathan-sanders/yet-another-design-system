import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { createServer } from 'vite'

import { APPS, DESIGN_SKILL, SITE } from '../paths.ts'
import { pageHtml, sitemap } from './head.ts'

/** The shape `entry.tsx` exports. Restated, because this file is Node's and that one is the app's. */
interface Entry {
  writePages(): Promise<{
    llms: string
    pages: {
      path: string
      title: string
      description: string
      html: string
      markdown: string
      moved: boolean
    }[]
  }>
  markdownPath(path: string): string
}

const NAME = 'Yet Another Design System'

/** The skill as the repo keeps it. The site serves a copy, so there is one to edit. */
const skillDir = fileURLToPath(new URL('../../.claude/skills/yads-design', import.meta.url))

/**
 * Writes the built site out for whatever cannot run it: per page an
 * `index.html` with its own head and words and a Markdown file beside it, then
 * `llms.txt`, `sitemap.xml` and the design skill.
 *
 * It renders the real pages through a Vite server that never listens, so
 * `import.meta.glob`, `?raw` and the aliases mean what they mean in the app.
 */
export async function prerender({ configFile, outDir }: { configFile: string; outDir: string }) {
  const server = await createServer({
    configFile,
    server: { middlewareMode: true, ws: false },
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  try {
    const entry = (await server.ssrLoadModule('/plain/entry.tsx')) as unknown as Entry
    const { pages, llms } = await entry.writePages()
    const template = readFileSync(join(outDir, 'index.html'), 'utf8')
    const write = (path: string, contents: string) => {
      const file = join(outDir, path)
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, contents)
    }
    const urlOf = (path: string) => (path === '/' ? `${SITE}/` : `${SITE}${path}/`)

    for (const page of pages) {
      write(
        join(page.path, 'index.html'),
        pageHtml(template, {
          url: urlOf(page.path),
          title: page.path === '/' ? NAME : `${page.title} · ${NAME}`,
          description: page.description,
          markdown: SITE + entry.markdownPath(page.path),
          image: `${SITE}/share.png`,
          imageAlt: 'Yet Another Design System: Human designed. Agent built.',
          moved: page.moved,
          html: page.html,
        }),
      )
      if (!page.moved) write(entry.markdownPath(page.path), page.markdown)
    }

    write('llms.txt', llms)
    cpSync(skillDir, join(outDir, dirname(DESIGN_SKILL)), { recursive: true })
    write(
      'sitemap.xml',
      sitemap([
        ...pages.filter((page) => !page.moved).map((page) => urlOf(page.path)),
        APPS,
        ...['social', 'project', 'order'].map((app) => `${APPS}${app}/`),
      ]),
    )
    return pages.length
  } finally {
    await server.close()
  }
}
