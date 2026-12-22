import { createContext, use } from 'react'

import type { QuestionnaireAnswers } from 'yet-another-design-system'

import type { Thumb } from '../state/context'
import type { Reply } from './replies'

export interface Turn {
  id: number
  /** Absent when the turn follows from the two questions, not a message. */
  prompt?: string
  state: 'thinking' | 'done' | 'stopped'
  reply: Reply
  sentAt: number
  repliedAt?: number
  answers?: QuestionnaireAnswers
  thumb?: Thumb
}

export interface YakChat {
  turns: Turn[]
  thinking: boolean
  ask: (prompt: string) => void
  /** The same, as the first thing in a new chat. */
  start: (prompt: string) => void
  answer: (turnId: number, answers: QuestionnaireAnswers) => void
  again: (turnId: number) => void
  setThumb: (turnId: number, thumb: Thumb | undefined) => void
  stop: () => void
  clear: () => void
}

export const YakChatContext = createContext<YakChat | null>(null)

export function useYakChat(): YakChat {
  const chat = use(YakChatContext)
  if (!chat) throw new Error('useYakChat needs a YakProvider above it')
  return chat
}
