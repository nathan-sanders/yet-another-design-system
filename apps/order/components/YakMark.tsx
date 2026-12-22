import { cn } from 'yet-another-design-system'

import { Mark } from '../../../src/components/Chat/story-mark'

/** Yak's scribble at Icon's 1.5px stroke, as Yet Social and Yet Project draw it. */
export function YakMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('inline-flex size-4 shrink-0', className)}>
      <Mark className="size-full [stroke-width:var(--icon-stroke-weight)] [&_*]:[vector-effect:non-scaling-stroke]" />
    </span>
  )
}
