import type { ReactNode } from 'react'

import { cn } from 'yet-another-design-system'

/** The white bar pinned under Item, Cart and Checkout. */
export function Footer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <footer
      className={cn(
        'sticky bottom-0 z-20 mt-auto flex gap-3 border-t border-surface-border bg-surface-background-primary px-4 pt-3 pb-[max(1.75rem,env(safe-area-inset-bottom))]',
        className,
      )}
    >
      {children}
    </footer>
  )
}

/** The see-through row over Home and Store: only what is in it takes a press. */
export function FloatingBar({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none sticky bottom-0 z-20 mt-auto flex justify-end gap-2 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] *:pointer-events-auto">
      {children}
    </div>
  )
}
