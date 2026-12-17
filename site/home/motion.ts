import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import { useShellScroll } from '../shell/scroll'

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
export const lerp = (from: number, to: number, t: number) => from + (to - from) * t

/**
 * A `cubic-bezier()` as a function of time, solved with Newton's method, for
 * motion that a scroll position drives rather than a CSS transition.
 */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, u: number) =>
    3 * (1 - u) * (1 - u) * u * a + 3 * (1 - u) * u * u * b + u * u * u
  return (t: number) => {
    let u = t
    for (let i = 0; i < 8; i += 1) {
      const x = at(x1, x2, u) - t
      const dx = 3 * (1 - u) * (1 - u) * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u * u * (1 - x2)
      if (Math.abs(x) < 1e-5 || !dx) break
      u = clamp(u - x / dx)
    }
    return at(y1, y2, u)
  }
}

/**
 * The house curve, read off `--ease-standard` so retuning the token in
 * `theme.css` retunes the scroll scenes too. Falls back to the token's value
 * at the time of writing if the property cannot be read.
 */
export function standardEase() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--ease-standard')
  const n = /cubic-bezier\(([^)]+)\)/.exec(value)?.[1].split(',').map(Number)
  return n?.length === 4 && n.every(Number.isFinite)
    ? bezier(n[0], n[1], n[2], n[3])
    : bezier(0.24, 1, 0.4, 1)
}

/** `prefers-reduced-motion: reduce`, kept current if the setting changes. */
export function useReducedMotion() {
  const [reduce, setReduce] = useState(
    () =>
      typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduce(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduce
}

/**
 * Calls `draw` once a frame while the shell's scroll element scrolls or the
 * window resizes, and once on mount. In a contained shell the window never
 * scrolls: `<main>` does, so that is what a scroll scene listens to.
 */
export function useScrollFrame(draw: () => void) {
  const scroller = useShellScroll()
  const latest = useRef(draw)
  useLayoutEffect(() => {
    latest.current = draw
  })
  useEffect(() => {
    const target: HTMLElement | Window = scroller?.current ?? window
    let frame = 0
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => latest.current())
    }
    target.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      target.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [scroller])
}

/** The height of the scroll viewport: `<main>` in the shell, else the window. */
export function useViewportHeight() {
  const scroller = useShellScroll()
  return () => scroller?.current?.clientHeight ?? window.innerHeight
}

/** The top of the scroll viewport in client coordinates, which `<main>` is offset by. */
export function useViewportTop() {
  const scroller = useShellScroll()
  return () => scroller?.current?.getBoundingClientRect().top ?? 0
}
