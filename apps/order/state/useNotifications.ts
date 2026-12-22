import { useOrder } from './context'
import { isLive, notificationsFor } from './notifications'
import { useNow } from './useNow'

/** The list, for the screen and for Home's bell, kept up to date while an order moves. */
export function useNotifications() {
  const order = useOrder()
  const now = useNow(order.orders.some((o) => isLive(o, Date.now())))
  const notifications = notificationsFor(order, now).map(({ fresh, ...n }) => ({
    ...n,
    unread: fresh && !order.read.includes(n.id),
  }))
  return { notifications, now, anyUnread: notifications.some((n) => n.unread) }
}

export type ListedNotification = ReturnType<typeof useNotifications>['notifications'][number]
