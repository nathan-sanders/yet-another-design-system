import { useRef } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'

import { Button, cn, Heading, Icon, SegmentedControl, Text } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { TopBar } from '../components/TopBar'
import { useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { earlierLabel, isToday } from '../state/notifications'
import { clock } from '../state/tracking'
import { useNotifications, type ListedNotification } from '../state/useNotifications'

/** Notifications (`40006548:2090`). `?show=` is `orders` or `offers`. */
export function NotificationsScreen() {
  useTitle('Notifications')
  const { markRead } = useOrder()
  const { notifications, now, anyUnread } = useNotifications()
  const [params, setParams] = useSearchParams()
  const lists = useRef<HTMLDivElement>(null)

  const asked = params.get('show')
  const show = asked === 'orders' || asked === 'offers' ? asked : 'all'
  const shown = notifications.filter((n) => show === 'all' || n.kind === show)
  const sections = [
    { title: 'Today', rows: shown.filter((n) => isToday(n.at, now)) },
    { title: 'Earlier', rows: shown.filter((n) => !isToday(n.at, now)) },
  ].filter((s) => s.rows.length > 0)

  const markAll = () => {
    markRead(notifications.map((n) => n.id))
    // The button turns off under the focus it has.
    lists.current?.querySelector('a')?.focus({ preventScroll: true })
  }

  return (
    <main className="flex flex-1 flex-col gap-5 px-4 pt-2 pb-6">
      <TopBar title="Notifications" to="/home" back="Back to Home">
        <Button appearance="ghost" disabled={!anyUnread} onClick={markAll}>
          Mark all read
        </Button>
      </TopBar>

      <SegmentedControl
        aria-label="Show"
        layout="fill"
        value={show}
        onValueChange={(next) =>
          setParams(next === 'all' ? {} : { show: next }, {
            replace: true,
            preventScrollReset: true,
          })
        }
      >
        <SegmentedControl.Item value="all">All</SegmentedControl.Item>
        <SegmentedControl.Item value="orders">Orders</SegmentedControl.Item>
        <SegmentedControl.Item value="offers">Offers</SegmentedControl.Item>
      </SegmentedControl>

      <div ref={lists} className="flex flex-col gap-5">
        {sections.map(({ title, rows }) => (
          <section key={title} aria-labelledby={title} className="flex flex-col gap-3">
            <Heading level={2} size="lg" weight="bold" id={title}>
              {title}
            </Heading>
            <ul className="flex flex-col">
              {rows.map((n) => (
                <Row
                  key={n.id}
                  notification={n}
                  time={title === 'Today' ? clock(n.at) : earlierLabel(n.at, now)}
                  onOpen={() => markRead([n.id])}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}

function Row({
  notification: { icon, title, body, to, unread },
  time,
  onOpen,
}: {
  notification: ListedNotification
  time: string
  onOpen: () => void
}) {
  const { pathname, search } = useLocation()
  return (
    <li className="relative flex gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0">
      <span
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-full',
          unread
            ? 'bg-action-primary-background text-action-primary-foreground'
            : 'border border-surface-border bg-surface-background-primary',
        )}
      >
        <Icon icon={icon} />
      </span>
      <div className="min-w-0 flex-1">
        <Text weight={unread ? 'semibold' : 'normal'}>
          {to ? (
            <Link
              to={to}
              state={{ back: `${pathname}${search}` }}
              onClick={onOpen}
              className={cn('rounded-sm after:absolute after:inset-0', ...focusRing)}
            >
              {title}
              {unread ? <span className="sr-only"> unread</span> : null}
            </Link>
          ) : (
            title
          )}
        </Text>
        <Text size="sm" color="subtle">
          {body}
        </Text>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <Text size="sm" color="subtle">
          {time}
        </Text>
        {unread ? <span className="size-2 rounded-full bg-(--order-offer)" /> : null}
      </div>
    </li>
  )
}
