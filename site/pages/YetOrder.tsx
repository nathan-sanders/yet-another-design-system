import { useEffect } from 'react'

import { Link } from '../../src/components/Link'
import { Heading, Text } from '../../src/components/Text'
import { APPS } from '../paths'

const app = `${APPS}order/`

/**
 * Where the rail's Yet Order row led until the app was built (2026-12-22). The
 * address was public, so it sends people on; the link is for a browser that
 * does not follow.
 */
export function YetOrder() {
  useEffect(() => {
    window.location.replace(app)
  }, [])

  return (
    <div className="mx-auto flex w-full max-w-200 flex-col items-start gap-3 lg:max-w-280">
      <Heading level={1} size="2xl" weight="bold">
        Yet Order
      </Heading>
      <Text>
        Yet Order is built. <Link href={app}>Open the app</Link>.
      </Text>
    </div>
  )
}
