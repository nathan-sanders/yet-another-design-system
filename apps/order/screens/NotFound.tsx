import { ArrowLeft, Compass } from 'lucide-react'
import { Link as RouterLink } from 'react-router'

import { Button } from 'yet-another-design-system'

import { useTitle } from '../shell/hooks'
import { Message } from './Message'

/** Every unknown address, and a store, item or order that isn't there. */
export function NotFound() {
  useTitle('Page not found')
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
      <Message icon={Compass} title="Page not found" body="There is nothing at this address." />
    </main>
  )
}
