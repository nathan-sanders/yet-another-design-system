import { useCallback, useRef, useState, type ReactNode } from 'react'

import { AlertDialog, Button, useToast } from 'yet-another-design-system'

import { useOrder } from '../state/context'
import { clearsCart } from '../state/group'
import { NewCartContext } from '../state/newCart'
import { countLabel, storeOf } from '../state/pricing'

/**
 * "Start a new cart?" (`40006602:2889`): a cart holds one store's items, so
 * adding from another asks before it clears them. One dialog for every way to
 * add.
 */
export function NewCartDialog({ children }: { children: ReactNode }) {
  const { lines, group, count, store } = useOrder()
  const { close: closeToasts } = useToast()
  const keep = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  // Kept while the dialog fades out, so its words do not change on the way.
  const [asked, setAsked] = useState<{ text: string; go: () => void }>()

  const confirm = useCallback(
    (itemId: string, go: () => void) => {
      if (!clearsCart({ lines, group }, itemId)) {
        go()
        return
      }
      const next = storeOf([{ itemId }]).name
      setAsked({
        text: group
          ? `Adding items from ${next} will end your group order from ${store.name} and clear everyone’s items.`
          : `Your cart has ${countLabel(count)} from ${store.name}. Adding items from ${next} will clear it.`,
        go,
      })
      setOpen(true)
    },
    [lines, group, count, store],
  )

  return (
    <NewCartContext value={confirm}>
      {children}
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialog.Popup width={370} initialFocus={keep}>
          <AlertDialog.Title>Start a new cart?</AlertDialog.Title>
          <AlertDialog.Description>{asked?.text}</AlertDialog.Description>
          <div className="flex justify-end gap-2">
            <AlertDialog.Close
              render={
                <Button ref={keep} appearance="secondary">
                  Keep cart
                </Button>
              }
            />
            <AlertDialog.Close
              render={
                <Button
                  appearance="destructive"
                  onClick={() => {
                    // An Undo still up from the old cart would clear the new one.
                    closeToasts()
                    asked?.go()
                  }}
                >
                  Start new cart
                </Button>
              }
            />
          </div>
        </AlertDialog.Popup>
      </AlertDialog>
    </NewCartContext>
  )
}
