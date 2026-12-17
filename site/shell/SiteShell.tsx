import { useEffect, useRef, type ReactNode } from 'react'
import { Link as RouterLink, Outlet, useLocation } from 'react-router'
import {
  ArrowUpRight,
  ChartNoAxesColumnIncreasing,
  Diamond,
  House,
  Layers,
  Megaphone,
  Moon,
  Palette,
  Rocket,
  SquareKanban,
  Sun,
  SwatchBook,
  type LucideIcon,
} from 'lucide-react'

import { useDocumentTheme } from '../../apps/shared/theme'
import { AppShell } from '../../src/components/AppShell'
import { Icon } from '../../src/components/Icon'
import { MobileNav, NavItem, SideNav } from '../../src/components/Nav'
import { SegmentedControl } from '../../src/components/SegmentedControl'
import { TopBar } from '../../src/components/TopBar'
import { APPS, FIGMA_COMMUNITY, GITHUB, pages, STORYBOOK, type SiteGroup } from '../paths'
import { FigmaIcon, GitHubIcon, StorybookIcon } from './BrandIcons'
import { HomeLogo } from './Logo'
import { ShellScrollContext } from './scroll'
import { SiteSearch } from './SiteSearch'

const icons: Record<string, LucideIcon> = {
  '/': House,
  '/customize': Palette,
  '/docs/getting-started': Rocket,
  '/docs/theming': SwatchBook,
}

const groups: { label: SiteGroup; icon: LucideIcon }[] = [
  { label: 'Foundations', icon: Layers },
  { label: 'Components', icon: Diamond },
  { label: 'Data Viz', icon: ChartNoAxesColumnIncreasing },
]

/** The arrow Figma puts on a row that leaves the site. */
const external = <Icon icon={ArrowUpRight} size="small" />

/**
 * The frame every page sits in, from the Doc site's `App Shell` frames
 * (`40006691:13096` and its siblings): the contained shell, the rail on the
 * canvas, and the page a bordered panel holding a top bar of search and the
 * light/dark switch.
 *
 * The rail is `Home` and `Customize`, then Docs (Getting started, Theming,
 * and the Foundations / Components / Data Viz groups), then Built with YADS,
 * the mock apps. Yet Order is in the file but not built, so it is not here.
 * GitHub, the Figma Community file and Storybook sit at the foot.
 */
export function SiteShell() {
  const location = useLocation()
  const [theme, setTheme] = useDocumentTheme({ storageKey: 'yads-site-theme' })
  const content = useRef<HTMLElement>(null)

  // The page's `<main>` is the one scroller, so a new page starts at its top
  // rather than wherever the last one was left; a `#heading` link still lands.
  useEffect(() => {
    if (!location.hash) content.current?.scrollTo({ top: 0 })
  }, [location.pathname, location.hash])

  // Pages serves a page's folder as `/docs/theming/`, so drop a trailing slash.
  const pathname = location.pathname.replace(/(.)\/$/, '$1')
  const page = pages.find((p) => p.path === pathname)
  useEffect(() => {
    document.title =
      page && page.path !== '/'
        ? `${page.title} · Yet Another Design System`
        : 'Yet Another Design System'
  }, [page])

  const item = (path: string, label: string, icon?: LucideIcon): ReactNode => (
    <NavItem
      key={path}
      startIcon={icon}
      selected={page?.path === path}
      render={<RouterLink to={path} />}
    >
      {label}
    </NavItem>
  )

  const group = ({ label, icon }: (typeof groups)[number]) => {
    const members = pages.filter((p) => p.group === label)
    return (
      <SideNav.Group
        key={label}
        label={label}
        startIcon={icon}
        defaultOpen={members.some((p) => p.path === page?.path)}
      >
        {members.map((p) => item(p.path, p.title))}
      </SideNav.Group>
    )
  }

  const outbound = (href: string, label: string, start: ReactNode, startIcon?: LucideIcon) => (
    <NavItem key={href} href={href} start={start} startIcon={startIcon} end={external}>
      {label}
    </NavItem>
  )

  /** The navigation, written once for the rail and the phone sheet. */
  const sections = (
    <>
      <SideNav.Section>
        {item('/', 'Home', icons['/'])}
        {item('/customize', 'Customize', icons['/customize'])}
      </SideNav.Section>
      <SideNav.Section header="Docs">
        {item('/docs/getting-started', 'Getting started', icons['/docs/getting-started'])}
        {item('/docs/theming', 'Theming', icons['/docs/theming'])}
        {groups.map(group)}
      </SideNav.Section>
      <SideNav.Section header="Built with YADS">
        {outbound(`${APPS}social/`, 'Yet Social', undefined, Megaphone)}
        {outbound(`${APPS}project/`, 'Yet Project', undefined, SquareKanban)}
      </SideNav.Section>
    </>
  )

  const utilities = (
    <>
      {outbound(GITHUB, 'GitHub', <GitHubIcon />)}
      {outbound(FIGMA_COMMUNITY, 'Figma Community', <FigmaIcon />)}
      {outbound(STORYBOOK, 'Storybook', <StorybookIcon />)}
    </>
  )

  // Figma draws the theme switch as a Segment Control, sun and moon, with the
  // current theme pressed, rather than the library's one-icon ThemeControl.
  const themeControl = (
    <SegmentedControl
      aria-label="Theme"
      value={theme}
      onValueChange={(next) => setTheme(next === 'dark' ? 'dark' : 'light')}
    >
      <SegmentedControl.Item value="light" startIcon={Sun} aria-label="Light" />
      <SegmentedControl.Item value="dark" startIcon={Moon} aria-label="Dark" />
    </SegmentedControl>
  )

  return (
    <AppShell page="contained">
      <SideNav aria-label="Main" logo={<HomeLogo />} utilities={utilities}>
        {sections}
      </SideNav>

      <AppShell.Page>
        <TopBar
          start={
            // The ghost field goes in bare. TopBar.Search's wash is for a search
            // centered in the middle slot, where it shows the centering; on the
            // start side there is no center to show, so Figma passes it bare.
            <div className="w-full max-w-150">
              <SiteSearch />
            </div>
          }
          end={themeControl}
        />
        <AppShell.Content ref={content}>
          <ShellScrollContext.Provider value={content}>
            <Outlet />
          </ShellScrollContext.Provider>
        </AppShell.Content>
      </AppShell.Page>

      {/* The theme switch stays in the top bar, which a phone keeps, so the bar
        here does not repeat it. */}
      <MobileNav aria-label="Main" logo={<HomeLogo />}>
        {sections}
        <SideNav.Section header="Elsewhere">{utilities}</SideNav.Section>
      </MobileNav>
    </AppShell>
  )
}
