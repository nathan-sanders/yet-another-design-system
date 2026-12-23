import { useState } from 'react'

import { useOrder, type PlacedOrder } from './context'
import { demoOrder } from './demoOrders'
import { answered, type Swap } from './swap'

/** The order at this address: one of theirs, or one that is only there to be looked at. */
export function useOrderAt(id: string | undefined): {
  order: PlacedOrder | undefined
  answerSwap: (answer: NonNullable<Swap['answer']>) => void
} {
  const { orders, answerSwap } = useOrder()
  const [demo, setDemo] = useState(() => demoOrder(id, Date.now()))
  const placed = orders.find((o) => o.id === id)
  if (placed) return { order: placed, answerSwap: (answer) => answerSwap(placed.id, answer) }
  // Another link to one while this one is up.
  if (demo?.id !== id) {
    const next = demoOrder(id, Date.now())
    if (next?.id !== demo?.id) setDemo(next)
  }
  return {
    order: demo?.id === id ? demo : undefined,
    answerSwap: (answer) => setDemo((now) => now && answered(now, answer, Date.now())),
  }
}
