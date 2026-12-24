import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { pages } from '../paths'
import { pageHtml, sitemap, type PageHead } from './head'

const template = readFileSync(new URL('../index.html', import.meta.url), 'utf8')

const head: PageHead = {
  url: 'https://yet-ds.com/docs/components/badge/',
  title: 'Badge · Yet Another Design System',
  description: 'Says "live" for $1 & up.',
  markdown: 'https://yet-ds.com/docs/components/badge.md',
  image: 'https://yet-ds.com/share.png',
  imageAlt: 'Yet Another Design System',
  moved: false,
  html: '<h1>Badge</h1>',
}

describe("a page's own index.html", () => {
  // Reads the real template, so moving the title or #root in it fails here.
  it('replaces the title and description and fills #root', () => {
    const html = pageHtml(template, head)
    expect(html.match(/<title>/g)).toHaveLength(1)
    expect(html).toContain('<title>Badge · Yet Another Design System</title>')
    expect(html.match(/name="description"/g)).toHaveLength(1)
    expect(html).toContain('content="Says &quot;live&quot; for $1 &amp; up."')
    expect(html).toContain('<div id="root"><article data-plain>\n<h1>Badge</h1>\n</article></div>')
    expect(html).toContain(`<link rel="canonical" href="${head.url}" />`)
  })

  it('keeps an old address out of search', () => {
    const html = pageHtml(template, { ...head, moved: true })
    expect(html).toContain('noindex')
    expect(html).not.toContain('canonical')
  })

  it('stops when the template has nowhere to put something', () => {
    expect(() => pageHtml('<html></html>', head)).toThrow(/nothing matching/)
  })
})

it('lists addresses in the sitemap', () => {
  expect(sitemap(['https://yet-ds.com/'])).toContain('<url><loc>https://yet-ds.com/</loc></url>')
})

it('describes the one page with no words to describe it by', () => {
  expect(pages.find((page) => page.path === '/customize')?.description).toBeTruthy()
})
