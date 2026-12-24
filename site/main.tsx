import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'

import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource-variable/geist-mono'
import './site.css'

import { pages, type SitePage } from './paths'
import { NotFound } from './pages/NotFound'
import { NotWritten } from './pages/NotWritten'
import { PageError } from './pages/PageError'
import { loadPage } from './shell/loadPage'
import { SiteShell } from './shell/SiteShell'
import { componentFile, written } from './written'

function componentRoute(page: SitePage) {
  const file = componentFile(page)
  if (!file) return null
  return {
    path: page.path,
    lazy: async () => {
      const module = await loadPage(file, page.path, () => destination(page.path))
      return { Component: module[`${page.title}Page`] }
    },
  }
}

/**
 * The URL the router is on its way to, with its search and hash. Null when that
 * is no longer `path`, because the reader clicked something else meanwhile.
 */
function destination(path: string) {
  // On a first load nothing is navigating, and the address bar has it.
  const { pathname, search, hash } = router.state.navigation.location ?? window.location
  return pathname.replace(/(.)\/$/, '$1') === path ? pathname + search + hash : null
}

// Real paths (`/docs/theming`), not the apps' `#/` hashes: the build writes an
// `index.html` into each page's folder, so each one is a real file on Pages.
const router = createBrowserRouter([
  {
    element: <SiteShell />,
    children: [
      {
        // Its own route, so an error replaces the page and leaves the shell up.
        errorElement: <PageError />,
        children: [
          ...pages.map((page) => {
            const Page = written[page.path]
            if (!Page) {
              const lazy = componentRoute(page)
              if (lazy) return lazy
            }
            return { path: page.path, element: Page ? <Page /> : <NotWritten page={page} /> }
          }),
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
