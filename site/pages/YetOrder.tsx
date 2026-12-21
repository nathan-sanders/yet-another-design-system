import { Badge } from '../../src/components/Badge'
import { Link } from '../../src/components/Link'
import { Heading, Text } from '../../src/components/Text'
import { APPS } from '../paths'

/**
 * Yet Order, the third of the demo apps Home's bento promises. It is in the
 * Figma file but not built yet, so the rail's link lands here rather than on
 * an `/apps/` page that does not exist. Laid out as `NotWritten` is, at the
 * width of a `DocPage`, so its title sits where a written page's does.
 */
export function YetOrder() {
  return (
    <div className="mx-auto flex w-full max-w-200 flex-col items-start gap-3 lg:max-w-280">
      <Badge color="neutral">Coming soon</Badge>
      <Heading level={1} size="2xl" weight="bold">
        Yet Order
      </Heading>
      <Text>
        The third demo app is designed and on its way, built from the same components and tokens as
        the other two.
      </Text>
      <Text>
        Until then, see the system at work in <Link href={`${APPS}social/`}>Yet Social</Link> and{' '}
        <Link href={`${APPS}project/`}>Yet Project</Link>.
      </Text>
    </div>
  )
}
