import { useOrder } from './context'
import { canSplit } from './group'

/** Nobody is left to ask: the host pays, has asked for this very total, or ate alone. */
export function useSettled(): boolean {
  const { people, group, totals } = useOrder()
  return !group || group.split === 'host' || !canSplit(people) || group.requested === totals.total
}
