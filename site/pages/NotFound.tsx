import { Link as RouterLink } from 'react-router'

import { Link } from '../../src/components/Link'
import { Heading, Text } from '../../src/components/Text'

/** Any path the router does not know, inside the shell so the nav still works. */
export function NotFound() {
  return (
    <div className="flex max-w-200 flex-col gap-3">
      <Heading level={1} size="2xl" weight="bold">
        Page not found
      </Heading>
      <Text>
        There's no page here. <Link render={<RouterLink to="/" />}>Go to the home page</Link>, or
        search for one above.
      </Text>
    </div>
  )
}
