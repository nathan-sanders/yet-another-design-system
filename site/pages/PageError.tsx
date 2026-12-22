import { Link as RouterLink } from 'react-router'

import { Button } from '../../src/components/Button'
import { Link } from '../../src/components/Link'
import { Heading, Text } from '../../src/components/Text'

/** A page that failed to load or render, inside the shell so the nav still works. */
export function PageError() {
  return (
    <div className="flex max-w-200 flex-col items-start gap-3">
      <Heading level={1} size="2xl" weight="bold">
        This page didn't load
      </Heading>
      <Text>
        The site may have been updated since you opened it, or your connection dropped. Reload to
        try again, or <Link render={<RouterLink to="/" />}>go to the home page</Link>.
      </Text>
      <Button appearance="primary" onClick={() => window.location.reload()}>
        Reload
      </Button>
    </div>
  )
}
