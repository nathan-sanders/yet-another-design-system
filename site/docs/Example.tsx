import type { ReactNode } from 'react'

import { Card } from '../../src/components/Card'
import { CodeBlock } from '../../src/components/CodeBlock'
import { Link } from '../../src/components/Link'
import { Tabs } from '../../src/components/Tabs'
import { Heading, Text } from '../../src/components/Text'
import { cn } from '../../src/lib/cn'
import { storybookStory } from '../paths'

/**
 * The component frames' example card: a recessed preview of the real
 * component, then a small Description / Code strip with Open in Storybook at
 * its end. Figma draws it as a `Card` with its padding at `spacing/1` and its
 * corner at `container-outer`, so the 8px preview nests inside a 12px card.
 *
 * `hero` is the Overview's top card: a taller preview (40 above and below
 * rather than 32) and Code as the first tab, since the reader came to see it.
 */
export function ExampleCard({
  preview,
  code,
  description,
  storybook,
  hero = false,
  previewInert = false,
}: {
  preview: ReactNode
  code: string
  description: ReactNode
  /** The Storybook story id the card's link opens. */
  storybook: string
  hero?: boolean
  /**
   * Draw the preview as a picture that takes no focus and no clicks: for a
   * row that fakes a state with classes, such as States' hover and focus.
   */
  previewInert?: boolean
}) {
  const tabs = hero ? (['code', 'description'] as const) : (['description', 'code'] as const)

  return (
    <Card padding={0} className="gap-0 rounded-container-outer p-1">
      <div className="rounded-container-inner bg-surface-background-subtle p-3">
        <div
          inert={previewInert || undefined}
          className={cn(
            'flex flex-wrap items-center justify-center gap-3',
            hero ? 'py-10' : 'py-8',
          )}
        >
          {preview}
        </div>
      </div>
      <Tabs size="small" defaultValue={tabs[0]} className="flex flex-col gap-3 p-3">
        <div className="flex items-center gap-3">
          <Tabs.List aria-label="Example" divider={false} className="min-w-0 flex-1">
            {tabs.map((tab) => (
              <Tabs.Tab key={tab} value={tab}>
                {tab === 'code' ? 'Code' : 'Description'}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          <Link href={storybookStory(storybook)} size="sm" external>
            Open in Storybook
          </Link>
        </div>
        <Tabs.Panel value="code">
          <CodeBlock code={code} language="tsx" languageLabel={false} container="section" />
        </Tabs.Panel>
        <Tabs.Panel value="description">
          <Text>{description}</Text>
        </Tabs.Panel>
      </Tabs>
    </Card>
  )
}

/** One entry in a component page's Examples: a title, a line under it, then the card. */
export function Example({
  id,
  title,
  subtitle,
  children,
}: {
  id: string
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <div className="flex flex-col">
        <Heading id={id} level={3} size="base" weight="bold" className="scroll-mt-4">
          {title}
        </Heading>
        <Text color="subtle">{subtitle}</Text>
      </div>
      {children}
    </section>
  )
}
