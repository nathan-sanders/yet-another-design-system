import { useCallback, useEffect } from 'react'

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
