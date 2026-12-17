import { createContext, useContext, type RefObject } from 'react'

/**
 * The shell's `<main>`, the one element that scrolls. A page's Outline needs
 * it to follow the reader: the window never scrolls in a contained shell.
 */
export const ShellScrollContext = createContext<RefObject<HTMLElement | null> | null>(null)

export function useShellScroll() {
  return useContext(ShellScrollContext)
}
