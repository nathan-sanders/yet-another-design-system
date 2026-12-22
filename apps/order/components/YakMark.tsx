import { Mark } from '../../../src/components/Chat/story-mark'

/** Yak's scribble at Icon's 1.5px stroke, as Yet Social and Yet Project draw it. */
export function YakMark() {
  return (
    <span aria-hidden className="inline-flex size-4 shrink-0">
      <Mark className="size-full [stroke-width:var(--icon-stroke-weight)] [&_*]:[vector-effect:non-scaling-stroke]" />
    </span>
  )
}
