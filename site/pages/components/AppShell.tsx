import { Fragment, type ReactNode } from 'react'

import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { AppShellPlayground, MiniShell } from './AppShellPlayground'
import { APP_SHELL_DEFAULTS, appShellCode } from './appShellCode'

const CONTAINED = APP_SHELL_DEFAULTS
const FLOATING = { ...APP_SHELL_DEFAULTS, page: 'floating' } as const
const DOCKED = { ...APP_SHELL_DEFAULTS, frame: false }
const TOP = { ...APP_SHELL_DEFAULTS, navigation: 'top' } as const

/** A record's sentence with its `backticked` names set in Code, the words untouched. */
function withCode(text: string): ReactNode {
  return text
    .split('`')
    .map((part, i) => (i % 2 ? <Code key={i}>{part}</Code> : <Fragment key={i}>{part}</Fragment>))
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-appshell--contained"
          code={appShellCode(CONTAINED)}
          description="The shell with no props: a rail flush with the canvas, and the page in a bordered panel beside it. The preview is held to 320 tall; a real shell is the height of the window."
          preview={<MiniShell {...CONTAINED} />}
        />,
        <ComponentUsage key="usage" name="AppShell" registry="app-shell">
          AppShell is the frame an application sits in: a nav, and the page beside or below it. It
          owns the canvas, the 8px frame, the panel the page may paint, and the one{' '}
          <Code>{'<main>'}</Code> that scrolls. Nothing else: the rail and the bars are the Nav
          family’s, the bar over the page is TopBar’s, and what goes in the content is yours. For a
          region beside the page that pushes it over, add a Panel; for one that slides over it, use
          Drawer.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, each a story in Storybook at full size.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-floating"
              title="AppShell — Floating"
              subtitle="The blocks on the canvas, the nav lifted above them"
            >
              <ExampleCard
                storybook="components-appshell--floating"
                code={appShellCode(FLOATING)}
                description={
                  <>
                    The page paints nothing and the TopBar’s rule is the only chrome; the rail casts
                    its shadow. It works with any nav theme and is drawn on neutral-inverse, which
                    the shell cannot set: write <Code>data-nav-theme="neutral-inverse"</Code> on{' '}
                    <Code>{'<html>'}</Code>.
                  </>
                }
                preview={<MiniShell {...FLOATING} />}
              />
            </Example>
            <Example
              id="example-docked"
              title="AppShell — Docked"
              subtitle="No frame: the nav at the window edge"
            >
              <ExampleCard
                storybook="components-appshell--docked"
                code={appShellCode(DOCKED)}
                description={
                  <>
                    <Code>frame={'{false}'}</Code> drops the 8px of padding and gap. The rail and
                    the panel square their corners against the edge, and the panel keeps its border,
                    which is what separates it from the rail.
                  </>
                }
                preview={<MiniShell {...DOCKED} />}
              />
            </Example>
            <Example
              id="example-top"
              title="AppShell — Top navigation"
              subtitle="A bar above the page instead of a rail"
            >
              <ExampleCard
                storybook="components-appshell--top-navigation"
                code={appShellCode(TOP)}
                description={
                  <>
                    <Code>navigation="top"</Code> lays the frame out as a column with a TopNav
                    first. There is no TopBar: two full-width bars don’t stack, so the actions go in
                    the TopNav’s <Code>utilities</Code>.
                  </>
                }
                preview={<MiniShell {...TOP} />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Part', 'Description']}
            first={160}
            rows={[
              [
                'AppShell',
                'The frame: the canvas, the 8px around and between, and the height of the window. A row for a rail, a column for a top bar.',
              ],
              [
                'Nav',
                <>
                  A <Code>SideNav</Code> or <Code>TopNav</Code>, first. It takes its shadow from the
                  shell’s <Code>page</Code>, and squares its corners when the frame is off.
                </>,
              ],
              [
                'AppShell.Page',
                'The column beside the rail. In contained it is the bordered panel; in floating it paints nothing.',
              ],
              [
                'TopBar',
                'The bar at the top of the Page in a side shell: the trail or search, and the page’s actions.',
              ],
              [
                'AppShell.Content',
                <>
                  A <Code>{'<main>'}</Code>, the shell’s one scrolling region. It stacks the page
                  16px apart, with 16px of room inside a contained page.
                </>,
              ],
              [
                'MobileNav',
                'Optional, after the Page. Below 768 the rail or top bar hides and this bar sits in the frame instead.',
              ],
              [
                'Panel',
                'Optional, after the Page. 384 beside it in a side shell; under it, full width, in a top shell or on a phone.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/AppShell/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: withCode(
                'Pick `page` for the page, not the nav. `contained`, the default, puts the blocks in a panel and reads best with the `canvas` nav theme, so the panel is the only surface on screen; `floating` puts them on the canvas and works with every nav theme.',
              ),
            },
            {
              kind: 'do',
              text: withCode(
                'Let the shell decide whether the nav floats. Write `page` once; the rail and the bar take their shadow from it. Reach for `floating` on the nav only to disagree on purpose.',
              ),
            },
            {
              kind: 'do',
              text: withCode(
                'Put a `TopBar` beside a `SideNav` and the actions in a `TopNav`’s `utilities`. The shell does not stop you stacking a bar under a bar; Nav’s rule does.',
              ),
            },
            {
              kind: 'do',
              text: withCode(
                'Keep one `<h1>` in `AppShell.Content` and start blocks at `headingLevel={2}`.',
              ),
            },
            {
              kind: 'do',
              text: withCode(
                'Let the rail be resized from the seam when the app has room to give — `resizable` on the `SideNav`. The shell’s gap is the handle; collapsed, the first pull opens the rail.',
              ),
            },
            {
              kind: 'do',
              text: 'Give the shell a Mobile Navigation after the page and it swaps to it below 768 on its own — the rail or top bar hides, the bar sits in the frame. Hand the sheet the rail’s own sections so the navigation is written once.',
            },
            {
              kind: 'dont',
              text: withCode(
                'Do not give `AppShell.Content` a height or make something inside it scroll. It is the shell’s one scrolling region, and a second one nests scrollbars.',
              ),
            },
            {
              kind: 'dont',
              text: 'Do not pin a Mobile Navigation over the shell’s page. Inside the frame it is placed by the shell; a second, fixed one covers content the shell already made room for.',
            },
            {
              kind: 'dont',
              text: withCode(
                'Do not paint a surface on `AppShell.Page` in `floating`. If the page wants a panel, that is `contained`.',
              ),
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            The shell takes no focus and handles no keys. What it decides is the order: focus moves
            through the frame in the order its children are written, so a nav written first is
            reached first, and a Mobile Navigation written after the page is reached after it, which
            is also where it is drawn. The resizable rail’s keys are the rail’s, on the Nav page.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The shell adds no ARIA. Its parts and the components inside it give a screen reader the
            page’s landmarks.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={160}
            rows={[
              [
                'AppShell.Content',
                <>
                  A <Code>{'<main>'}</Code>: the main landmark, and the target of a skip link.
                </>,
              ],
              [
                'Nav',
                <>
                  A <Code>{'<nav>'}</Code> named by its required <Code>aria-label</Code>. On a phone
                  the hidden rail is <Code>display: none</Code>, so only the bar is announced and
                  the two can share one name.
                </>,
              ],
              [
                'TopBar',
                <>
                  A <Code>{'<header>'}</Code> inside the Page.
                </>,
              ],
              [
                'Panel',
                <>
                  An <Code>{'<aside>'}</Code>, a complementary landmark beside the main one.
                </>,
              ],
              [
                'Headings',
                <>
                  The caller’s to keep in order: one <Code>{'<h1>'}</Code> in the content, blocks
                  from <Code>headingLevel={'{2}'}</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the Semantic Theme tokens, in both themes, at this page’s neutral
            ramp and primary theme. The shell sets the text color its content inherits; text needs
            4.5:1 (WCAG 2.2 AA, 1.4.3). The contained page’s border marks a region, not a control,
            so it is not held to 3:1. The shell takes no focus, so it draws no ring.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Text on canvas',
                foreground: 'content-primary',
                background: 'surface-canvas',
                against: 'The frame’s inherited text color on its canvas: a floating page.',
              },
              {
                part: 'Text on page',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'The same text inside a contained page’s panel.',
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / AppShell`, written in code from the component-page template. */
export function AppShellPage() {
  return (
    <ComponentPage
      title="AppShell"
      source="src/components/AppShell"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <AppShellPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
