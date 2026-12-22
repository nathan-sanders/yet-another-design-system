import type { ReactNode } from 'react'

import { cn } from 'yet-another-design-system'

/**
 * A row that runs off the right edge, as Home and Cart draw them: bleeds to
 * both sides of the column and starts on its 16px margin. Not `Carousel`,
 * which has no way to bleed (FINDINGS 3).
 */
export function Scroller({
  label,
  gap = 'gap-3',
  children,
}: {
  label: string
  gap?: string
  children: ReactNode
}) {
  return (
    <ul
      aria-label={label}
      className={cn(
        // The 4px above and below is room for a focus ring, which the scroll box would clip.
        '-mx-4 -my-1 flex overflow-x-auto px-4 py-1 scroll-px-4 [scrollbar-width:none]',
        gap,
      )}
    >
      {children}
    </ul>
  )
}
