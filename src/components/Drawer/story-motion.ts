import { expect, waitFor } from 'storybook/test'

/*
 * Story-only: waits for motion to end before an assertion about where it ends.
 *
 * A bare `waitFor(() => expect(rect.right).toBe(innerWidth))` bounds a
 * transition with 1000ms of *wall* time, but a transition is driven by the
 * renderer's frames. On a starved CI runner the frames stall: Drawer's
 * Playground once read `right` as 1201.84 after a full second — the value
 * the 410ms slide passes through at about 300ms, so the page had drawn only
 * that far. The end position was a whole 1200 all along.
 *
 * So each attempt first awaits every finite animation in the document (the
 * scrim, the nested insets and the content fades move on the same clock),
 * however long the frames take, and only then asserts. An attempt that runs
 * before the transition has started — Base UI drops `data-starting-style` a
 * frame after mounting — finds nothing to await, fails, and retries. Infinite
 * animations (a spinner, a skeleton pulse) are skipped, since they never end.
 * The timeout is only how long a real failure takes to report.
 */
const finite = (animation: Animation) => animation.effect?.getComputedTiming().endTime !== Infinity

const motionEnded = () =>
  Promise.all(
    document
      .getAnimations()
      .filter(finite)
      .map((animation) => animation.finished.catch(() => undefined)),
  )

/**
 * Runs `assertion` once the document's transitions have ended, retrying until
 * it passes. With no assertion, waits until nothing finite is animating.
 */
export const settled = (assertion?: () => unknown, { timeout = 5000 } = {}) =>
  waitFor(
    async () => {
      await motionEnded()
      if (assertion) await assertion()
      else expect(document.getAnimations().filter(finite)).toHaveLength(0)
    },
    { timeout },
  )
