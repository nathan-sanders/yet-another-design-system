import { BatteryFull, Signal, Wifi } from 'lucide-react'

import { Icon } from 'yet-another-design-system'

import { useNow } from '../state/useNow'

const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

/**
 * The phone's status bar, only in the drawn phone: a real one brings its own.
 * It is inside the app rather than on the frame, so a sheet's scrim covers it,
 * as the file draws (`40006602:2467`).
 */
export function StatusBar() {
  const now = useNow(true)
  return (
    <div
      aria-hidden
      className="sticky top-0 z-20 flex h-12 shrink-0 items-center justify-between bg-surface-canvas px-8 text-base font-semibold"
    >
      <span>{time.format(now).replace(/\s?[AP]M$/, '')}</span>
      <span className="flex items-center gap-1.5">
        <Icon icon={Signal} />
        <Icon icon={Wifi} />
        <Icon icon={BatteryFull} size="large" />
      </span>
    </div>
  )
}
