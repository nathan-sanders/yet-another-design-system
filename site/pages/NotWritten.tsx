import { Link } from '../../src/components/Link'
import { Heading, Text } from '../../src/components/Text'
import { storybookStory, type SitePage } from '../paths'

/**
 * A page that is designed in Figma but not written here yet. It says so, and
 * points at the same subject in Storybook, so the nav can be the whole site
 * from the start without a link that goes nowhere. It is centered at the
 * width of a `DocPage`, so its title sits where a written page's does.
 */
export function NotWritten({ page }: { page: SitePage }) {
  return (
    <div className="mx-auto flex w-full max-w-200 flex-col gap-3 lg:max-w-280">
      <Heading level={1} size="2xl" weight="bold">
        {page.title}
      </Heading>
      <Text>This page is designed and on its way.</Text>
      {page.storybook ? (
        <Text>
          Until then,{' '}
          <Link href={storybookStory(page.storybook)}>see {page.title} in Storybook</Link>.
        </Text>
      ) : null}
    </div>
  )
}
