import { useEffect, useRef, type ReactNode } from 'react'
import { Link as RouterLink, Outlet, useLocation } from 'react-router'
import {
  ArrowUpRight,
  Copy,
  ChartNoAxesColumnIncreasing,
  Diamond,
  House,
  Layers,
  Megaphone,
  Moon,
  Palette,
  Rocket,
  ShoppingBag,
  SquareKanban,
  Sun,
  SwatchBook,
  type LucideIcon,
} from 'lucide-react'

import { useDocumentTheme } from '../../apps/shared/theme'
import { AppShell } from '../../src/components/AppShell'
import { Badge } from '../../src/components/Badge'
import { Button } from '../../src/components/Button'
import { Icon } from '../../src/components/Icon'
import { MobileNav, NavItem, SideNav } from '../../src/components/Nav'
import { SegmentedControl } from '../../src/components/SegmentedControl'
import { TopBar } from '../../src/components/TopBar'
import { CustomizePanel, useCopy } from '../customize/CustomizePanel'
import { CustomizeProvider, themeCss, useCustomize } from '../customize/state'
import { APPS, FIGMA_COMMUNITY, GITHUB, pages, STORYBOOK, type SiteGroup } from '../paths'
import { FigmaIcon, GitHubIcon, StorybookIcon } from './BrandIcons'
import { HomeLogo } from './Logo'
import { useHashScroll } from './hashScroll'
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
 * the mock apps. Yet Order is in the file but not built, so its row opens a
 * coming-soon page here rather than leaving the site.
 * GitHub, the Figma Community file and Storybook sit at the foot.
 */
export function SiteShell() {
  const location = useLocation()
  // Pages serves a page's folder as `/docs/theming/`, so drop a trailing slash.
  const pathname = location.pathname.replace(/(.)\/$/, '$1')
  return (
    <CustomizeProvider active={pathname === '/customize'}>
      <Shell />
    </CustomizeProvider>
  )
}

function Shell() {
  const location = useLocation()
  const [theme, setTheme] = useDocumentTheme({ storageKey: 'yads-site-theme' })
  const content = useRef<HTMLElement>(null)
  const customize = useCustomize()
  const copy = useCopy()

  // The page's `<main>` is the one scroller, so a new page starts at its top
  // rather than wherever the last one was left, and a `#heading` lands on it.
  useHashScroll(content, location)

  // Pages serves a page's folder as `/docs/theming/`, so drop a trailing slash.
  const pathname = location.pathname.replace(/(.)\/$/, '$1')
  // On Customize the panel's App frame, Page and floating-nav options draw
  // the shell itself; everywhere else it is the contained default.
  const customizing = pathname === '/customize'
  const { settings } = customize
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
        <NavItem
          key="/yet-order"
          startIcon={ShoppingBag}
          selected={page?.path === '/yet-order'}
          render={<RouterLink to="/yet-order" />}
          end={<Badge color="neutral">Soon</Badge>}
        >
          Yet Order
        </NavItem>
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
    <AppShell
      page={customizing ? settings.page : 'contained'}
      frame={customizing ? settings.frame : true}
    >
      <SideNav
        // Not "Main", which is what the Nav and AppShell pages' previews are named.
        aria-label="Site"
        logo={<HomeLogo />}
        utilities={utilities}
        floating={customizing && settings.navFloating ? true : undefined}
      >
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
          end={
            customizing ? (
              // Figma's Customize frame swaps the light/dark switch (the
              // panel's UI option sets it) for Copy and the panel's toggle.
              <>
                <Button
                  appearance="ghost"
                  startIcon={Copy}
                  aria-label={copy.done ? 'Copied theme.css' : 'Copy theme.css'}
                  onClick={() => void themeCss(settings, theme === 'dark').then(copy)}
                />
                <Button
                  appearance="ghost"
                  startIcon={Palette}
                  aria-pressed={customize.panelOpen}
                  onClick={() => customize.setPanelOpen(!customize.panelOpen)}
                >
                  Customize
                </Button>
              </>
            ) : (
              themeControl
            )
          }
        />
        <AppShell.Content ref={content}>
          <ShellScrollContext.Provider value={content}>
            <Outlet />
          </ShellScrollContext.Provider>
        </AppShell.Content>
      </AppShell.Page>

      {customizing && <CustomizePanel theme={theme} setTheme={setTheme} />}

      {/* The theme switch stays in the top bar, which a phone keeps, so the bar
        here does not repeat it. */}
      <MobileNav aria-label="Site" logo={<HomeLogo />}>
        {sections}
        <SideNav.Section header="Elsewhere">{utilities}</SideNav.Section>
      </MobileNav>
    </AppShell>
  )
}
