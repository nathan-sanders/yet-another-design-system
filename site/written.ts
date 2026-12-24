import type { SitePage } from './paths'
import { Agents } from './pages/Agents'
import { GettingStarted } from './pages/GettingStarted'
import { Home } from './pages/Home'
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

/*
 * Which file draws which page. Two things read it: the router (`main.tsx`) and
 * the build's written-out copies (`plain/entry.tsx`).
 */

/** The pages written so far, besides the component pages below. */
export const written: Record<string, () => React.JSX.Element> = {
  '/': Home,
  '/docs/getting-started': GettingStarted,
  '/customize': Customize,
  '/docs/theming': Theming,
  '/docs/agents': Agents,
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

/** The file for a component or chart page, or undefined for any other page. */
export function componentFile(page: SitePage) {
  if (!page.group || page.group === 'Foundations') return undefined
  return componentFiles[`./pages/components/${page.title}.tsx`]
}
