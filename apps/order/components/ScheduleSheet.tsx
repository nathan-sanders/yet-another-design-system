import { useId, useState } from 'react'

import { Button, Heading, Radio, SegmentedControl } from 'yet-another-design-system'

import { daysFrom, slotLabel, span } from '../data/schedule'
import { useOrder } from '../state/context'
import { Sheet } from './Sheet'

/** Checkout / Schedule ahead sheet (`40006603:3392`). */
export function ScheduleSheet({
  open,
  closed,
  onOpenChange,
}: {
  open: boolean
  /** With nothing more today. */
  closed: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Sheet title="Schedule delivery" open={open} onOpenChange={onOpenChange}>
      <Times closed={closed} onDone={() => onOpenChange(false)} />
    </Sheet>
  )
}

function Times({ closed, onDone }: { closed: boolean; onDone: () => void }) {
  const { scheduledFor, setScheduledFor } = useOrder()
  // As they were when the sheet opened, so no row leaves from under a finger.
  const [now] = useState(() => Date.now())
  const [days] = useState(() => daysFrom(now, closed))
  const [day, setDay] = useState(
    () =>
      days.find((d) => scheduledFor !== null && d.slots.includes(scheduledFor)) ??
      days.find((d) => d.slots.length > 0)!,
  )
  const [slot, setSlot] = useState(() =>
    scheduledFor !== null && day.slots.includes(scheduledFor) ? scheduledFor : day.slots[0]!,
  )
  const [dayId, timeId] = [useId(), useId()]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Heading level={3} size="base" weight="semibold" id={dayId}>
          Day
        </Heading>
        <SegmentedControl
          aria-labelledby={dayId}
          layout="fill"
          value={day.label}
          onValueChange={(label) => {
            const next = days.find((d) => d.label === label)!
            setDay(next)
            setSlot(next.slots[0]!)
          }}
        >
          {days.map((d) => (
            <SegmentedControl.Item key={d.label} value={d.label} disabled={d.slots.length === 0}>
              {d.label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
      </div>
      <div className="flex flex-col gap-2">
        <Heading level={3} size="base" weight="semibold" id={timeId}>
          Time
        </Heading>
        {/* The file's four, and the top of a fifth to say there are more. */}
        <div key={day.label} className="-m-1 max-h-54 overflow-y-auto overscroll-contain p-1">
          <Radio.Group
            aria-labelledby={timeId}
            value={String(slot)}
            onValueChange={(next) => setSlot(Number(next))}
          >
            {day.slots.map((s) => (
              <Radio key={s} value={String(s)} label={span(s, 30)} inContainer />
            ))}
          </Radio.Group>
        </div>
      </div>
      <Button
        size="large"
        onClick={() => {
          setScheduledFor(slot)
          onDone()
        }}
      >
        Schedule for {slotLabel(slot, now)}
      </Button>
    </div>
  )
}
