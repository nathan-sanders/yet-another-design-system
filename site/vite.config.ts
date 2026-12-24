import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

import { prerender } from './plain/prerender.ts'

// The doc site, served at the root of https://yet-ds.com. Its own Vite project,
// like `apps/`, with the library imported straight from `../src`.
const root = fileURLToPath(new URL('.', import.meta.url))
const outDir = fileURLToPath(new URL('../dist-site', import.meta.url))

/**
 * One `index.html` per page, so `/docs/theming` is a real file on GitHub Pages.
 *
 * The site routes with real paths rather than the apps' `#/` hashes, but Pages
 * has no server to send an unknown path to the app: it serves `404.html` with
 * a 404 status. A copy of the built page in each page's folder means every
 * link works, a refresh works, and a search engine sees a 200. Each copy has
 * its own title, description and words, and a Markdown file beside it, so a
 * reader that runs no JavaScript gets the page too (`plain/prerender.ts`).
 */
function pageFolders(): Plugin {
  return {
    name: 'yads-site-page-folders',
    apply: 'build',
    async closeBundle() {
      const count = await prerender({ configFile: fileURLToPath(import.meta.url), outDir })
      this.info(`wrote ${count} pages, their Markdown, llms.txt and sitemap.xml`)
    },
  }
}

export default defineConfig({
  root,
  base: '/',
  plugins: [react(), tailwindcss(), pageFolders()],
  // The library's public index under its own name, as the root and apps configs do.
  resolve: {
    alias: {
      'yet-another-design-system': fileURLToPath(new URL('../src/index.ts', import.meta.url)),
    },
  },
  server: { port: 5175 },
  build: { outDir, emptyOutDir: true },
})
