import { useMemo, useSyncExternalStore } from 'react'

import { toHex } from './hex'

/*
 * The Foundations frames print every color token's Light and Dark value side by
 * side. Here both are read off the real tokens, so they follow the neutral
 * ramp and primary theme the page is in, and never go stale against
 * `theme.css`.
 *
 * The catch is that one document cannot show both at once by itself. `.dark`
 * on `<html>` makes `.dark [data-neutral]` win everywhere below it, and the
 * theme has no light scope to opt back out with, so a "Light" column on a dark
 * page would read dark. A shadow root gets round it: the page's stylesheets do
 * not reach inside one, so it carries its own copy of `theme.css` and two
 * probes, `<div data-neutral>` and `<div class="dark" data-neutral>`, and each
 * resolves the semantic layer afresh. What crosses the boundary is
 * inheritance, which is the part we want: the primitives, the neutral tier and
 * the primary theme all come in from `<html>`, so the probes follow whatever
 * mode the page is in.
 *
 * Every color token is declared under `[data-neutral]` and `.dark
 * [data-neutral]`, so the two probes cover them all. A token is named here
 * without its `--color-` prefix (`surface-canvas`), because the `--color-*`
 * names are `@theme inline` aliases that the probe does not need.
 */

export type Mode = 'light' | 'dark'

type Probes = Record<Mode, HTMLElement>

let probes: Probes | null = null
let loading: Promise<void> | null = null
/** Bumped whenever a probe's answer may have changed; -1 until the probes exist. */
let version = -1
const listeners = new Set<() => void>()

function bump() {
  version += 1
  for (const listener of listeners) listener()
}

function start() {
  loading ??= import('../../src/styles/theme.css?raw').then(({ default: css }) => {
    const host = document.createElement('div')
    host.hidden = true
    host.dataset.colorProbes = ''
    const root = host.attachShadow({ mode: 'open' })
    const style = document.createElement('style')
    // `@import "tailwindcss"` is the build's business; the rest is plain CSS,
    // and the at-rules Tailwind owns (`@theme`, `@custom-variant`) are dropped
    // by the parser on their own.
    style.textContent = css.replace(/^@import[^;]*;/gm, '')
    const light = document.createElement('div')
    light.dataset.neutral = ''
    const dark = document.createElement('div')
    dark.dataset.neutral = ''
    dark.className = 'dark'
    root.append(style, light, dark)
    document.body.append(host)
    probes = { light, dark }

    // A ramp or a primary theme set on <html> changes what the probes inherit.
    new MutationObserver(bump).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-neutral', 'data-primary-theme'],
    })
    bump()
  })
}

function subscribe(listener: () => void) {
  start()
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** A token's value in one mode, as Figma prints it: `#RRGGBB`, or `#RRGGBBAA`. */
function resolve(token: string, mode: Mode): string | null {
  if (!probes) return null
  const swatch = document.createElement('i')
  swatch.style.backgroundColor = `var(--${token})`
  probes[mode].append(swatch)
  const value = toHex(getComputedStyle(swatch).backgroundColor)
  swatch.remove()
  return value
}

export type TokenValues = Record<string, Record<Mode, string | null>>

/**
 * Each token's Light and Dark value, or `null` until `theme.css` has loaded
 * (it is fetched once, the first time a page asks). Always includes
 * `surface-border`, which outlines every swatch in its own mode.
 */
export function useTokenValues(tokens: readonly string[]): TokenValues | null {
  const current = useSyncExternalStore(
    subscribe,
    () => version,
    () => -1,
  )
  return useMemo(() => {
    if (current < 0) return null
    const values: TokenValues = {}
    for (const token of ['surface-border', ...tokens]) {
      values[token] = { light: resolve(token, 'light'), dark: resolve(token, 'dark') }
    }
    return values
  }, [current, tokens])
}

/** A token's full name, as it is written in CSS. */
export const cssName = (token: string) => `--color-${token}`

/** A numbered family's members: `steps('mono-a', 3)` is `mono-a01`, `mono-a02`, `mono-a03`. */
export function steps(prefix: string, count: number, from = 1): string[] {
  return Array.from({ length: count }, (_, i) => `${prefix}${String(i + from).padStart(2, '0')}`)
}
