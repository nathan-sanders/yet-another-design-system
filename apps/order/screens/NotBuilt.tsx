import { ArrowLeft, Compass, DraftingCompass } from 'lucide-react'
import { Link as RouterLink, useParams } from 'react-router'

import { Button, Link } from 'yet-another-design-system'

import { designed, FIGMA_FILE } from '../shell/designed'
import { useTitle } from '../shell/hooks'
import { Message } from './Message'

/** `/soon/:screen` for a screen that is drawn and not built, and every unknown address. */
export function NotBuilt() {
  const { screen = '' } = useParams()
  const known = Object.hasOwn(designed, screen) ? designed[screen] : undefined
  useTitle(known?.title ?? 'Page not found')

  return (
    <main className="flex flex-1 flex-col">
      <div className="px-4 pt-2">
        <Button
          appearance="ghost"
          size="large"
          startIcon={ArrowLeft}
          aria-label="Back to Home"
          render={<RouterLink to="/home" />}
        />
      </div>
      {known ? (
        <Message
          icon={DraftingCompass}
          title={known.title}
          body="This screen is designed, but it isn’t built yet."
        >
          {/* Account is where the file keeps the way to Orders. */}
          {screen === 'account' ? (
            <Button size="large" render={<RouterLink to="/orders" />}>
              Your orders
            </Button>
          ) : null}
          <Link href={`${FIGMA_FILE}?node-id=${known.node}`} external>
            See the design
          </Link>
        </Message>
      ) : (
        <Message icon={Compass} title="Page not found" body="There is nothing at this address." />
      )}
    </main>
  )
}
