import { useEffect, useSyncExternalStore } from 'react'

export type Appearance = 'light' | 'dark' | 'system'

const KEY = 'yet-order-appearance'
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

function saved(): Appearance {
  try {
    const value = localStorage.getItem(KEY)
    if (value === 'light' || value === 'dark') return value
  } catch {
    // Storage can be unavailable (private windows); the default stands in.
  }
  return 'system'
}

let current = saved()

function subscribe(onChange: () => void) {
  // Heard from another tab, and by the page around the drawn phone when the app inside it changes.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return
    current = saved()
    onChange()
  }
  listeners.add(onChange)
  window.addEventListener('storage', onStorage)
  systemDark.addEventListener('change', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onStorage)
    systemDark.removeEventListener('change', onChange)
  }
}

function setAppearance(next: Appearance) {
  current = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // Not remembered, still applied.
  }
  listeners.forEach((listener) => listener())
}

/** What Account's Appearance is set to. */
export function useAppearance(): [Appearance, (next: Appearance) => void] {
  return [useSyncExternalStore(subscribe, () => current), setAppearance]
}

/**
 * Puts it on the document. Not `useDocumentTheme`, which the other apps share:
 * that saves the theme it starts with, so it cannot go on following the system.
 */
export function useApplyAppearance() {
  const dark = useSyncExternalStore(
    subscribe,
    () => current === 'dark' || (current === 'system' && systemDark.matches),
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])
}
