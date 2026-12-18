import { useEffect, useRef, type RefObject } from 'react'
import type { Location } from 'react-router'

/** How long a page may keep moving its target before it is left where it is. */
const SETTLE_MS = 3000

/**
 * Lands a `#heading` in the address on its heading, inside the shell's
 * `<main>`, and starts a new page without one at the top.
 *
 * The browser's own fragment jump can't do it: it runs on the window, which
 * never scrolls in a contained shell, and before React has drawn the page. So
 * the shell does it, on a fresh load and on every navigation that changes the
 * path or the hash. A change to the search alone (a component page's
 * `?tab=`) leaves the scroll where it is.
 *
 * On arrival the target may not be there yet (a Tabs panel mounts a beat
 * after its list), and what sits above it can still grow (fonts, token tables
 * read from `theme.css`, charts that measure themselves). So the target is
 * held in place while the page settles: re-aligned whenever the page's DOM or
 * size changes, until the reader scrolls themselves or `SETTLE_MS` passes.
 *
 * Moving to a heading on the same page is smooth, or a jump under reduced
 * motion. It is chosen here because a scripted `scrollTo` with a behavior
 * ignores the `scroll-behavior` that `motion-reduce:scroll-auto` sets, as in
 * Outline. Arriving on a new page is always a jump, as a browser's is.
 */
export function useHashScroll(scroller: RefObject<HTMLElement | null>, location: Location) {
  const { pathname, hash } = location
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    const root = scroller.current
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    if (!root) return

    if (!hash) {
      if (!samePage) root.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    const align = (behavior: ScrollBehavior) => {
      const target = document.getElementById(id)
      if (!target || !root.contains(target)) return false
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
      const top =
        root.scrollTop +
        target.getBoundingClientRect().top -
        root.getBoundingClientRect().top -
        margin
      // Within a pixel is there: rewriting it would cut short a smooth scroll.
      if (Math.abs(top - root.scrollTop) >= 1) root.scrollTo({ top, behavior })
      return true
    }

    if (samePage) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      align(reduced ? 'instant' : 'smooth')
      return
    }

    align('instant')

    let done = false
    const settle = () => {
      if (!done) align('instant')
    }
    const mutations = new MutationObserver(settle)
    mutations.observe(root, { childList: true, subtree: true })
    const sizes = new ResizeObserver(settle)
    for (const child of Array.from(root.children)) sizes.observe(child)

    // The reader's own scroll ends it. Not the `scroll` event: aligning fires
    // that too.
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    const stop = () => {
      if (done) return
      done = true
      mutations.disconnect()
      sizes.disconnect()
      clearTimeout(timer)
      for (const type of inputs) root.removeEventListener(type, stop, true)
      window.removeEventListener('keydown', stop, true)
    }
    for (const type of inputs) root.addEventListener(type, stop, { capture: true, passive: true })
    window.addEventListener('keydown', stop, { capture: true, passive: true })
    const timer = window.setTimeout(stop, SETTLE_MS)
    return stop
  }, [scroller, pathname, hash])
}
