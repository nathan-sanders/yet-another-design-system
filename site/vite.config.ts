import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

import { pagePaths } from './paths.ts'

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
 * link works, a refresh works, and a search engine sees a 200. The copies are
 * identical; the router reads the path and renders the page.
 */
function pageFolders(): Plugin {
  return {
    name: 'yads-site-page-folders',
    apply: 'build',
    closeBundle() {
      const index = join(outDir, 'index.html')
      for (const path of pagePaths) {
        if (path === '/') continue
        const dir = join(outDir, path)
        mkdirSync(dir, { recursive: true })
        copyFileSync(index, join(dir, 'index.html'))
      }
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
