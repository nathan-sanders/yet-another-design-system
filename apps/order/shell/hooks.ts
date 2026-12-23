import { useCallback, useEffect } from 'react'
import { useLocation, useSearchParams } from 'react-router'

import { useToast } from 'yet-another-design-system'

import { tellHost } from './host'

/** Names the browser tab after the screen. */
export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Yet Order` : 'Yet Order'
    tellHost({ title: document.title })
  }, [title])
}

/**
 * Where a screen's back button goes when more than one leads to it: the link
 * says, as `state={{ back }}`, and one opened by its address uses `otherwise`.
 */
export const backFrom = (location: { state: unknown }, otherwise: string): string =>
  (location.state as { back?: string } | null)?.back ?? otherwise

/** For a control whose answer is drawn in Figma, or not drawn, but not built here. */
export function useNotBuilt() {
  const { add } = useToast()
  return useCallback(
    (what: string) =>
      add({
        title: `${what} isn’t built yet`,
        description: 'This is a demo of the main order flow.',
      }),
    [add],
  )
}

/** The sheet the address keeps open, as `?group=start`. Closing it leaves no step in the history. */
export function useSheetParam<T extends string>(
  name: string,
): [value: T | null, setValue: (value: T | null) => void] {
  const [params, setParams] = useSearchParams()
  const { state } = useLocation()
  const setValue = useCallback(
    (value: T | null) =>
      setParams(
        (now) => {
          const next = new URLSearchParams(now)
          if (value) next.set(name, value)
          else next.delete(name)
          return next
        },
        { replace: true, preventScrollReset: true, state },
      ),
    [name, setParams, state],
  )
  return [params.get(name) as T | null, setValue]
}
