import { Fragment, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'

import { Code } from '../../src/components/Code'
import { CodeBlock } from '../../src/components/CodeBlock'
import { Tabs } from '../../src/components/Tabs'
import { Text } from '../../src/components/Text'
import { DocPage, DocSection } from './DocPage'
import { ThemeSetup } from './install'
import { usePlain } from './plain'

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
  const plain = usePlain()
  const [params, setParams] = useSearchParams()
  const asked = params.get('tab')
  const current = tabs.some((tab) => tab.value === asked) ? asked! : tabs[0].value

  const select = (value: string) =>
    setParams(value === tabs[0].value ? {} : { tab: value }, {
      replace: true,
      preventScrollReset: true,
    })

  // Written out, the three tabs are one document, in order.
  if (plain) {
    return (
      <DocPage title={title} meta={`yet-another-design-system · ${source}`}>
        {tabs.map((tab) => (
          <Fragment key={tab.value}>{tab.content}</Fragment>
        ))}
      </DocPage>
    )
  }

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
 *
 * The import line names `name` from a folder of the same name, which fits
 * most components. A folder that exports something else (`ResizeHandle` from
 * `Resize`) or several parts (`Chat`, `Nav`, `Chart`) passes `folder` and the
 * `imports` a reader starts with.
 */
export function ComponentUsage({
  name,
  registry,
  folder = name,
  imports = [name],
  note,
  children,
}: {
  /** The component's name as the page calls it: `Button`. */
  name: string
  /** Its registry item: `button`, for `@yads/button`. */
  registry: string
  /** The folder it is imported from, under `@/components/`. Defaults to `name`. */
  folder?: string
  /** What the import line names. Defaults to `name` alone. */
  imports?: readonly string[]
  /** A second paragraph after the first, for what the reader needs before installing. */
  note?: ReactNode
  /** What it is for, and when to reach for something else. */
  children: ReactNode
}) {
  const one = imports.length === 1
  return (
    <DocSection id="usage" title="Usage">
      <Text>{children}</Text>
      {note ? <Text>{note}</Text> : null}
      <CodeBlock
        code={`npx shadcn@latest add @yads/${registry}`}
        language="bash"
        languageLabel={false}
      />
      <Text>
        {name} paints with the theme's tokens. If you haven't yet, add them with{' '}
        <Code>npx shadcn@latest add @yads/theme -y</Code>. The theme brings its own Tailwind, so its
        import is the only line your stylesheet needs.
      </Text>
      <ThemeSetup />
      <Text>
        {one
          ? `Then import ${imports[0]} wherever you use it.`
          : 'Then import the parts you use, all from the one folder.'}
      </Text>
      <CodeBlock
        code={`import { ${imports.join(', ')} } from "@/components/${folder}"`}
        language="tsx"
        languageLabel={false}
      />
    </DocSection>
  )
}
