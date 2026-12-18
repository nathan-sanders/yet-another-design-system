import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router'

import { Code } from '../../src/components/Code'
import { CodeBlock } from '../../src/components/CodeBlock'
import { Tabs } from '../../src/components/Tabs'
import { Text } from '../../src/components/Text'
import { DocPage, DocSection } from './DocPage'
import { ThemeSetup } from './install'

export interface ComponentTab {
  /** What `?tab=` reads. The first tab is the page with no `?tab=` at all. */
  value: string
  label: string
  content: ReactNode
}

/**
 * A component's page, as the `Docs · Components` frames draw it: the title,
 * the source path in mono, then Overview / Properties / Accessibility, one
 * frame each in Figma and one panel each here.
 *
 * The tabs are panels of one page, not three pages: they share a title, and
 * Tabs' own rule is that it never navigates. The choice still lands in the
 * address as `?tab=properties`, replacing the entry rather than pushing one,
 * so a tab can be linked to and Back still leaves the page. The Outline reads
 * whichever panel is mounted, since Base UI unmounts the others.
 */
export function ComponentPage({
  title,
  source,
  tabs,
}: {
  title: string
  /** Where it lives in the repo: `src/components/Button`. */
  source: string
  tabs: readonly ComponentTab[]
}) {
  const [params, setParams] = useSearchParams()
  const asked = params.get('tab')
  const current = tabs.some((tab) => tab.value === asked) ? asked! : tabs[0].value

  const select = (value: string) =>
    setParams(value === tabs[0].value ? {} : { tab: value }, {
      replace: true,
      preventScrollReset: true,
    })

  return (
    <Tabs value={current} onValueChange={(value) => select(String(value))}>
      <DocPage
        title={title}
        meta={`yet-another-design-system · ${source}`}
        nav={
          <Tabs.List aria-label={title}>
            {tabs.map((tab) => (
              <Tabs.Tab key={tab.value} value={tab.value}>
                {tab.label}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        }
      >
        {tabs.map((tab) => (
          <Tabs.Panel key={tab.value} value={tab.value}>
            {tab.content}
          </Tabs.Panel>
        ))}
      </DocPage>
    </Tabs>
  )
}

/**
 * The Overview's Usage section: what the component is for, then how to add
 * it from the registry, set up the theme once, and import it.
 */
export function ComponentUsage({
  name,
  registry,
  children,
}: {
  /** The component's name as it is imported: `Button`. */
  name: string
  /** Its registry item: `button`, for `@yads/button`. */
  registry: string
  /** What it is for, and when to reach for something else. */
  children: ReactNode
}) {
  return (
    <DocSection id="usage" title="Usage">
      <Text>{children}</Text>
      <CodeBlock
        code={`npx shadcn@latest add @yads/${registry}`}
        language="bash"
        languageLabel={false}
      />
      <Text>
        {name} paints with the theme's tokens. If you haven't yet, add <Code>@yads/theme</Code> too.
        It brings its own Tailwind, so its import is the only line your stylesheet needs.
      </Text>
      <ThemeSetup />
      <Text>Then import {name} wherever you use it.</Text>
      <CodeBlock
        code={`import { ${name} } from "@/components/${name}"`}
        language="tsx"
        languageLabel={false}
      />
    </DocSection>
  )
}
