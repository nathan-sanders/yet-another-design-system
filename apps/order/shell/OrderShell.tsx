import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'

import { cn, Toast } from 'yet-another-design-system'

import { NewCartDialog } from '../components/NewCartDialog'
import { useApplyAppearance } from './appearance'
import { framed, tellHost } from './host'
import { StatusBar } from './StatusBar'

/** How far up a toast sits to clear the footer of each screen that has one. */
const footers: [screens: RegExp, bottom: string][] = [
  [/^\/orders\/.+\/(receipt|rate)$/, 'bottom-36'],
  [/^\/yak$/, 'bottom-36'],
  [/^\/(cart|checkout|item)/, 'bottom-32'],
  [/^\/welcome\/code$/, 'bottom-24'],
  [/^\/welcome/, 'bottom-36'],
  [/^\/(help|orders\/.+\/(issue|refund))$/, 'bottom-24'],
]

/**
 * Yet Order is a phone app: every frame is 402 wide. A phone gets it edge to
 * edge, whatever its width; a wide screen gets it inside a drawn phone
 * (`DeviceStage`). The page itself scrolls, so a phone's browser bars fold
 * away as they should. The 480px cap is for a phone on its side.
 */
export function OrderShell() {
  useApplyAppearance()
  const { pathname, search } = useLocation()
  // Toasts sit above the floating bar, or above the taller footer.
  const bottom = footers.find(([screens]) => screens.test(pathname))?.[1] ?? 'bottom-18'

  useEffect(() => {
    tellHost({ hash: `#${pathname}${search}` })
  }, [pathname, search])

  // A phone shows no scrollbar, and a jump down the page stops below the status bar.
  useEffect(() => {
    if (!framed) return
    document.documentElement.classList.add('[scrollbar-width:none]', 'scroll-pt-12')
  }, [])

  return (
    <div className="min-h-dvh bg-surface-canvas font-sans text-base text-content-primary">
      <div className="mx-auto flex min-h-dvh max-w-120 flex-col pt-[env(safe-area-inset-top)]">
        {framed ? <StatusBar /> : null}
        <NewCartDialog>
          <Outlet />
        </NewCartDialog>
      </div>
      <Toast.Viewport
        position="bottom-center"
        // It is "Notifications" by default, which Account has a section called.
        aria-label="Messages"
        className={cn('w-full max-w-[min(calc(100vw-2rem),28rem)]', bottom)}
      />
      <ScrollRestoration />
    </div>
  )
}
