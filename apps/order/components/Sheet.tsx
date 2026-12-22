import type { ReactNode } from 'react'

import { Drawer } from 'yet-another-design-system'

/** A bottom sheet the width of the app's column rather than the window's. */
export function Sheet({
  title,
  open,
  onOpenChange,
  children,
}: {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}) {
  return (
    <Drawer side="bottom" open={open} onOpenChange={onOpenChange}>
      <Drawer.Popup className="mx-auto max-w-100.5">
        <Drawer.Header>{title}</Drawer.Header>
        <Drawer.Body>{children}</Drawer.Body>
      </Drawer.Popup>
    </Drawer>
  )
}
