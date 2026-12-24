import type { ReactNode } from 'react'

import { Card } from '../../src/components/Card'
import { CodeBlock } from '../../src/components/CodeBlock'
import { Link } from '../../src/components/Link'
import { Tabs } from '../../src/components/Tabs'
import { Heading, Text } from '../../src/components/Text'
import { cn } from '../../src/lib/cn'
import { storybookStory } from '../paths'
import { usePlain } from './plain'

/**
 * The component frames' example card: a recessed preview of the real
 * component, then a small Description / Code strip with Open in Storybook at
 * its end. Figma draws it as a `Card` with its padding at `spacing/1` and its
 * corner at `container-outer`, so the 8px preview nests inside a 12px card.
 *
 * `hero` is the Overview's top card: Code as the first tab, since the reader
 * came to see it, and by default a taller preview (40 above and below rather
 * than 32).
 */
export function ExampleCard({
  preview,
  code,
  description,
  storybook,
  hero = false,
  previewInert = false,
  surface = 'subtle',
  previewPadding = hero ? 10 : 8,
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
  /**
   * The preview's fill. `subtle`, the recessed gray, for controls; `primary`
   * for charts, whose tracks and gridlines are drawn for that surface (the
   * Data Viz frames' previews are white, as the chart stories' are).
   */
  surface?: 'subtle' | 'primary'
  /** Space above and below the preview, as a spacing step: 40 or 32. */
  previewPadding?: 8 | 10
}) {
  const plain = usePlain()
  if (plain) {
    return (
      <>
        <Text>{description}</Text>
        <CodeBlock code={code} language="tsx" />
      </>
    )
  }

  const tabs = hero ? (['code', 'description'] as const) : (['description', 'code'] as const)

  return (
    <Card padding={0} className="gap-0 rounded-container-outer p-1">
      <div
        className={cn(
          'rounded-container-inner border border-surface-background-subtle p-3',
          surface === 'subtle' ? 'bg-surface-background-subtle' : 'bg-surface-background-primary',
        )}
      >
        <div
          inert={previewInert || undefined}
          className={cn(
            'flex flex-wrap items-center justify-center gap-3',
            previewPadding === 10 ? 'py-10' : 'py-8',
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
    // Unnamed, as DocSection is: a named one is a landmark around the preview.
    <section className="flex flex-col gap-3">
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

/**
 * The Properties tab's preview: the example card's recessed box with nothing
 * under it, since the code sits below as its own block (Figma's `Live preview`).
 */
export function LivePreview({
  children,
  surface = 'subtle',
}: {
  children: ReactNode
  surface?: 'subtle' | 'primary'
}) {
  return (
    <Card padding={0} className="rounded-container-outer p-1">
      <div
        className={cn(
          'rounded-container-inner border border-surface-background-subtle p-3',
          surface === 'subtle' ? 'bg-surface-background-subtle' : 'bg-surface-background-primary',
        )}
      >
        <div className="flex items-center justify-center py-10">{children}</div>
      </div>
    </Card>
  )
}
