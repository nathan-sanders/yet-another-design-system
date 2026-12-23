import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import { useOrder } from '../state/context'
import { YakChatContext, type Turn, type YakChat } from './chat'
import { narrowed, replyTo } from './replies'

/** Long enough to see Yak think, short enough not to wait. */
const THINKING_MS = 1600

/** One conversation for the app, so going to a dish and back keeps it. A reload starts over. */
export function YakProvider({ children }: { children: ReactNode }) {
  const { orders, reports, diets } = useOrder()
  const [turns, setTurns] = useState<Turn[]>([])
  const nextId = useRef(1)
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const chat = useMemo<YakChat>(() => {
    const change = (id: number, to: Partial<Turn>) =>
      setTurns((now) => now.map((t) => (t.id === id ? { ...t, ...to } : t)))
    // Only the last turn ever thinks, so one timer does.
    const think = (id: number) => {
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(
        () => change(id, { state: 'done', repliedAt: Date.now() }),
        THINKING_MS,
      )
    }
    const add = (turn: Pick<Turn, 'prompt' | 'reply'>, fresh = false) => {
      const next: Turn = { ...turn, id: nextId.current++, state: 'thinking', sentAt: Date.now() }
      setTurns((now) => (fresh ? [next] : [...now, next]))
      think(next.id)
    }
    const stop = () => {
      window.clearTimeout(timer.current)
      setTurns((now) =>
        now.map((t) =>
          t.state === 'thinking' ? { ...t, state: 'stopped', repliedAt: Date.now() } : t,
        ),
      )
    }
    const replyNow = (prompt: string) =>
      replyTo(prompt, { orders, reports, diets, now: Date.now() })
    const thinking = turns.some((t) => t.state === 'thinking')
    return {
      turns,
      thinking,
      ask: (prompt) => {
        // The composer waits for a reply by itself. This is for whatever else asks.
        stop()
        add({ prompt, reply: replyNow(prompt) })
      },
      start: (prompt) => add({ prompt, reply: replyNow(prompt) }, true),
      answer: (id, answers) => {
        const wants = turns.find((t) => t.id === id)?.reply.wants
        if (!wants) return
        stop()
        change(id, { answers })
        add({ reply: narrowed(wants, answers) })
      },
      again: (id) => {
        const turn = turns.find((t) => t.id === id)
        if (thinking || !turn) return
        change(id, {
          state: 'thinking',
          thumb: undefined,
          answers: undefined,
          reply: turn.prompt === undefined ? turn.reply : replyNow(turn.prompt),
        })
        think(id)
      },
      setThumb: (id, thumb) => change(id, { thumb }),
      stop,
      clear: () => {
        window.clearTimeout(timer.current)
        setTurns([])
      },
    }
  }, [turns, orders, reports, diets])

  return <YakChatContext value={chat}>{children}</YakChatContext>
}
