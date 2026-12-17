import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { DEFAULTS, FONT_FILES, FONTS, type Settings } from './options'

interface CustomizeState {
  settings: Settings
  set: (next: Partial<Settings>) => void
  replace: (next: Settings) => void
  /** Whether the Customize panel is open beside the page. */
  panelOpen: boolean
  setPanelOpen: (open: boolean) => void
}

const CustomizeContext = createContext<CustomizeState | null>(null)

/**
 * Holds the Customize panel's settings for the whole site, so the shell (which
 * draws the frame, the page and the nav) and the page (which draws the panel's
 * cards) read the same values, and coming back to Customize finds them as you
 * left them.
 *
 * The settings only show on the Customize page itself: `active` says when.
 * There they go onto `<html>`, so the rail, the top bar and every card take
 * them; leaving takes them off again. It's a preview, as the Theming page's
 * tokens are, not a setting for the rest of the site.
 */
export function CustomizeProvider({ active, children }: { active: boolean; children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULTS)
  // Open beside the page from 768px, where Panel sits beside it. Under that
  // it stacks under the page and would take half a phone, so it waits for
  // the top bar's Customize button.
  const [panelOpen, setPanelOpen] = useState(
    () => typeof window === 'undefined' || window.matchMedia('(min-width: 768px)').matches,
  )

  useEffect(() => {
    if (!active) return
    const html = document.documentElement
    const attributes: Record<string, string | null> = {
      'data-neutral': settings.neutral === DEFAULTS.neutral ? null : settings.neutral,
      'data-primary-theme': settings.primary === DEFAULTS.primary ? null : settings.primary,
      'data-nav-theme': settings.nav === DEFAULTS.nav ? null : settings.nav,
      'data-radius': settings.radius === DEFAULTS.radius ? null : settings.radius,
    }
    for (const [name, value] of Object.entries(attributes)) {
      if (value) html.setAttribute(name, value)
      else html.removeAttribute(name)
    }
    const font = FONTS.find((f) => f.key === settings.font) ?? FONTS[0]
    void FONT_FILES[font.key]?.()
    if (font.sans) html.style.setProperty('--font-sans', font.sans)
    else html.style.removeProperty('--font-sans')
    if (font.mono) html.style.setProperty('--font-mono', font.mono)
    else html.style.removeProperty('--font-mono')
    return () => {
      for (const name of Object.keys(attributes)) html.removeAttribute(name)
      html.style.removeProperty('--font-sans')
      html.style.removeProperty('--font-mono')
    }
  }, [active, settings])

  const value = useMemo<CustomizeState>(
    () => ({
      settings,
      set: (next) => setSettings((current) => ({ ...current, ...next })),
      replace: setSettings,
      panelOpen,
      setPanelOpen,
    }),
    [settings, panelOpen],
  )

  return <CustomizeContext.Provider value={value}>{children}</CustomizeContext.Provider>
}

export function useCustomize() {
  const state = useContext(CustomizeContext)
  if (!state) throw new Error('useCustomize needs a CustomizeProvider (SiteShell has one)')
  return state
}

/**
 * Every block in the generated stylesheet whose selectors all pick one mode
 * (`:root[data-neutral="mauve"]`, `[data-neutral="mauve"]`), as their bodies.
 */
function modeBlocks(css: string, attribute: string, value: string) {
  const wanted = new Set([`:root[${attribute}="${value}"]`, `[${attribute}="${value}"]`])
  const bodies: string[] = []
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selectors = selector
      .split(',')
      .map((s) => s.replace(/\/\*[^]*?\*\//g, '').trim())
      .filter(Boolean)
    if (selectors.length && selectors.every((s) => wanted.has(s))) bodies.push(body.trim())
  }
  return bodies
}

/**
 * What the Copy buttons put on the clipboard: a theme.css to load after the
 * library's own, which makes the picked modes the defaults. Each mode in the
 * generated stylesheet is a block of variables behind an attribute; this
 * copies the picked blocks and declares them on `:root` instead, so no
 * attribute is needed. Defaults are left out, as they need nothing. The
 * stylesheet's text is fetched only when you copy.
 */
export async function themeCss(settings: Settings, dark: boolean) {
  const { default: css } = await import('../../src/styles/theme.css?raw')
  const picks: [string, string, string][] = [
    ['Base', 'data-neutral', settings.neutral],
    ['Primary', 'data-primary-theme', settings.primary],
    ['Navigation', 'data-nav-theme', settings.nav],
    ['Radius', 'data-radius', settings.radius],
  ]
  const sections = picks
    .filter(([, attribute, value]) => value !== DEFAULTS[KEYS[attribute]])
    .map(([label, attribute, value]) => {
      const body = modeBlocks(css, attribute, value).join('\n  ')
      return `/* ${label}: ${value} */\n:root {\n  ${body}\n}`
    })
  const font = FONTS.find((f) => f.key === settings.font) ?? FONTS[0]
  if (font.sans || font.mono) {
    const vars = [
      font.sans && `--font-sans: ${font.sans};`,
      font.mono && `--font-mono: ${font.mono};`,
    ]
      .filter(Boolean)
      .join('\n  ')
    sections.push(`/* Font: ${font.label} (load the fonts too) */\n:root {\n  ${vars}\n}`)
  }
  const notes = [
    dark && 'UI: dark. Add class="dark" to <html>.',
    settings.page !== DEFAULTS.page && `Page: <AppShell page="${settings.page}">.`,
    !settings.frame && 'App frame: off. <AppShell frame={false}>.',
    settings.navFloating && 'Navigation: floating. <SideNav floating>.',
  ].filter(Boolean)
  const header = [
    "/* theme.css: load after the library's theme.css. Made on yet-ds.com/customize. */",
    ...notes.map((note) => `/* ${note} */`),
  ].join('\n')
  return sections.length
    ? `${header}\n\n${sections.join('\n\n')}\n`
    : `${header}\n\n/* Every option is at its default: the library's theme.css is all you need. */\n`
}

const KEYS: Record<string, 'neutral' | 'primary' | 'nav' | 'radius'> = {
  'data-neutral': 'neutral',
  'data-primary-theme': 'primary',
  'data-nav-theme': 'nav',
  'data-radius': 'radius',
}
