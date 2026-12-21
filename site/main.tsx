import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'

import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource-variable/geist-mono'
import './site.css'

import { pages, type SitePage } from './paths'
import { GettingStarted } from './pages/GettingStarted'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { NotWritten } from './pages/NotWritten'
import { Customize } from './pages/Customize'
import { Theming } from './pages/Theming'
import { YetOrder } from './pages/YetOrder'
import { AllTokens } from './pages/foundations/AllTokens'
import { Color } from './pages/foundations/Color'
import { Elevation } from './pages/foundations/Elevation'
import { Icons } from './pages/foundations/Icons'
import { Motion } from './pages/foundations/Motion'
import { Radius } from './pages/foundations/Radius'
import { Spacing } from './pages/foundations/Spacing'
import { Typography } from './pages/foundations/Typography'
import { ChoosingAChart } from './pages/ChoosingAChart'
import { SiteShell } from './shell/SiteShell'

/** The pages written so far, besides the component pages below. */
const written: Record<string, () => React.JSX.Element> = {
  '/': Home,
  '/docs/getting-started': GettingStarted,
  '/customize': Customize,
  '/docs/theming': Theming,
  '/yet-order': YetOrder,
  '/docs/foundations/all-tokens': AllTokens,
  '/docs/foundations/color': Color,
  '/docs/foundations/typography': Typography,
  '/docs/foundations/elevation': Elevation,
  '/docs/foundations/icons': Icons,
  '/docs/foundations/motion': Motion,
  '/docs/foundations/radius': Radius,
  '/docs/foundations/spacing': Spacing,
  '/docs/data-viz/choosing-a-chart': ChoosingAChart,
}

/**
 * Component and chart pages, one file each: `pages/components/Input.tsx`
 * exports `InputPage`. There are seventy-odd, so each loads only when it is
 * opened; React Router resolves a lazy route before it renders, so a
 * navigation never flashes an empty page.
 */
const componentFiles = import.meta.glob<Record<string, () => React.JSX.Element>>(
  './pages/components/*.tsx',
)

function componentRoute(page: SitePage) {
  const file = componentFiles[`./pages/components/${page.title}.tsx`]
  if (!page.group || page.group === 'Foundations' || !file) return null
  return {
    path: page.path,
    lazy: async () => ({ Component: (await file())[`${page.title}Page`] }),
  }
}

// Real paths (`/docs/theming`), not the apps' `#/` hashes: the build writes an
// `index.html` into each page's folder, so each one is a real file on Pages.
const router = createBrowserRouter([
  {
    element: <SiteShell />,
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
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
