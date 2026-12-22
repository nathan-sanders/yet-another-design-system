import { Outlet, ScrollRestoration, useLocation } from 'react-router'

import { cn, Toast } from 'yet-another-design-system'

import { useDocumentTheme } from '../../shared/theme'

/**
 * Yet Order is a phone app: every frame is 402 wide. A phone gets it edge to
 * edge, and anything wider gets the same column in the middle of the window.
 * The page itself scrolls, so a phone's browser bars fold away as they should.
 *
 * Sheets and toasts are portalled to the window, so they take the column's
 * width themselves (`Sheet`, and the viewport here).
 */
export function OrderShell() {
  useDocumentTheme({ storageKey: 'yet-order-theme' })
  const { pathname } = useLocation()
  // Toasts sit above the floating bar, or above the taller footer.
  const tallFooter = /^\/(cart|checkout|item)/.test(pathname)

  return (
    <div className="min-h-dvh bg-surface-canvas font-sans text-base text-content-primary">
      <div className="mx-auto flex min-h-dvh max-w-100.5 flex-col border-surface-border pt-[env(safe-area-inset-top)] md:border-x">
        <Outlet />
      </div>
      <Toast.Viewport
        position="bottom-center"
        className={cn(
          'max-w-[min(calc(100vw-2rem),23.125rem)]',
          tallFooter ? 'bottom-32' : 'bottom-18',
        )}
      />
      <ScrollRestoration />
    </div>
  )
}
