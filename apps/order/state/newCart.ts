import { createContext, use } from 'react'

/** Runs `go` at once, or after a yes when it would clear another store's cart. */
export type ConfirmNewCart = (itemId: string, go: () => void) => void

export const NewCartContext = createContext<ConfirmNewCart | null>(null)

export function useConfirmNewCart(): ConfirmNewCart {
  const confirm = use(NewCartContext)
  if (!confirm) throw new Error('useConfirmNewCart needs a NewCartDialog above it')
  return confirm
}
