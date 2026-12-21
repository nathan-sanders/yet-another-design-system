import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { TopBar } from '../../../src/components/TopBar'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { RECENT_CODE, TOP_BAR_DEFAULTS, topBarCode } from './topBarCode'
import { Actions, BarFrame, SearchField, TopBarPlayground, Trail } from './TopBarPlayground'

const heroCode = topBarCode(TOP_BAR_DEFAULTS)
const breadcrumbsCode = topBarCode({ start: 'breadcrumbs', middle: 'search', end: 'actions' })

const slotsCode = `<section aria-label="Trail only">
  <TopBar
    start={
      <Breadcrumbs aria-label="Archive trail">
        <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
        <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
        <Breadcrumbs.Item>Atlas</Breadcrumbs.Item>
      </Breadcrumbs>
    }
  />
</section>
<section aria-label="End only">
  <TopBar
    end={
      <>
        <Button appearance="ghost" startIcon={Share} aria-label="Share" />
        <ThemeControl />
      </>
    }
  />
</section>`

const CONTRAST: ContrastPair[] = [
  {
    part: 'Search text',
    foreground: 'content-primary',
    background: 'surface-overlay-subtle',
    against: 'Typed text on TopBar.Search’s wash, laid over Canvas.',
  },
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'surface-overlay-subtle',
    against: 'The search’s placeholder on the same wash.',
  },
  {
    part: 'Search icon',
    foreground: 'content-primary',
    background: 'surface-overlay-subtle',
    against: 'The magnifier that marks the field, which draws no border until focus.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-topbar--playground"
          code={`${RECENT_CODE}\n\n${heroCode}`}
          description="No trail, so the search takes the start slot and goes in bare, and the actions sit at the end."
          preview={
            <BarFrame>
              <TopBar start={<SearchField />} end={<Actions />} />
            </BarFrame>
          }
        />,
        <ComponentUsage key="usage" name="TopBar" registry="top-bar">
          TopBar is the page header above the content, beside a SideNav. It has three slots named
          for where they sit: a trail or the search at the start, a search in the middle, and
          controls at the end. It takes the page’s surface and follows light and dark, unlike the
          rail beside it. With a TopNav, leave it out: TopNav’s utilities slot holds what would go
          here.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-breadcrumbs"
              title="TopBar — With breadcrumbs"
              subtitle="All three slots, the search centered"
            >
              <ExampleCard
                storybook="components-topbar--with-breadcrumbs"
                code={breadcrumbsCode}
                description={
                  <>
                    A trail in the start is what gives the middle a center: the start and end are
                    equal shares either side of it. The search wears <Code>TopBar.Search</Code>, the
                    wash that shows where that center is.
                  </>
                }
                preview={
                  <BarFrame>
                    <TopBar
                      start={<Trail />}
                      middle={
                        <TopBar.Search>
                          <SearchField />
                        </TopBar.Search>
                      }
                      end={<Actions />}
                    />
                  </BarFrame>
                }
              />
            </Example>
            <Example id="example-slots" title="TopBar — Slots" subtitle="Each one is optional">
              <ExampleCard
                storybook="components-topbar--slots"
                code={slotsCode}
                description={
                  <>
                    A slot shows when you pass it, and the bar keeps its 56px whatever is in it.
                    Each sits in a labeled <Code>{'<section>'}</Code>, which keeps a second header
                    on one page from being a second banner.
                  </>
                }
                preview={
                  <BarFrame>
                    <div className="flex flex-col gap-6">
                      <section aria-label="Trail only">
                        <TopBar start={<Trail label="Archive trail" />} />
                      </section>
                      <section aria-label="End only">
                        <TopBar end={<Actions />} />
                      </section>
                    </div>
                  </BarFrame>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Start',
                <>
                  <Code>start</Code>. An equal share of the bar, its content stretched to it up to
                  600px.
                </>,
              ],
              [
                'Middle',
                <>
                  <Code>middle</Code>. An equal share, its content centered in it, up to 600px.
                </>,
              ],
              [
                'End',
                <>
                  <Code>end</Code>. An equal share, its controls to the right. There even when
                  empty, so the middle stays centered.
                </>,
              ],
              [
                'Search wash',
                <>
                  <Code>TopBar.Search</Code>. The subtle fill and 8px corner around a search in the
                  middle.
                </>,
              ],
              ['Bottom rule', 'A 1px border in Surface/Border under the bar. No fill of its own.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/TopBar/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Pair it with a Side Navigation. It is the page header that sits above the content, beside the rail rather than under another bar.',
            },
            {
              kind: 'do',
              text: 'Pass breadcrumbs when the page sits somewhere in a hierarchy. The trail is also what gives the search a centre to sit in, so the arrangement follows from passing it.',
            },
            {
              kind: 'do',
              text: 'Keep it to one per page. It is the page’s banner, and a page that genuinely needs a second wants each one inside its own labelled section.',
            },
            {
              kind: 'dont',
              text: 'Do not put it under a Top Navigation. Top Navigation already has a utilities slot for the things that would otherwise come here.',
            },
            {
              kind: 'dont',
              text: 'Do not treat it as the navigation. It is a header — the links in it are page chrome, and the rail beside it is what a screen reader should find as the nav.',
            },
            {
              kind: 'dont',
              text: 'Do not put a bordered field in the search slot. Ghost is what the file draws: the default appearance puts a second rectangle inside the one the bar already has.',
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
            The bar takes no focus and handles no keys. Tab moves through what you put in it, start
            to middle to end, and each control keeps its own keys: see Breadcrumbs, Autocomplete and
            Button.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Landmark',
                <>
                  A <Code>{'<header>'}</Code>. At the top level of a page it is the banner landmark;
                  inside <Code>{'<main>'}</Code> or a <Code>{'<section>'}</Code> it is an ordinary
                  header. A page gets one banner.
                </>,
              ],
              [
                'Beside the rail',
                <>
                  With SideNav’s <Code>{'<nav>'}</Code> beside it, a screen reader finds two named
                  regions: the banner and the navigation.
                </>,
              ],
              [
                'Bottom rule',
                <>A CSS border, not a Divider, so nothing announces it as a separator.</>,
              ],
              [
                'Search',
                <>
                  Name it. The examples give the Autocomplete <Code>aria-label="Search"</Code>,
                  since a placeholder is not a label.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            The bar paints only its bottom rule, which divides regions and marks no control, so it
            is not held to a minimum. What it adds is the search wash, measured here live from the
            tokens in both themes. Text needs 4.5:1 and an icon that identifies a control 3:1 (WCAG
            2.2 AA, 1.4.3 and 1.4.11). The slots’ contents are measured on their own pages.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** The TopBar page: Overview, Properties and Accessibility, from its record and stories. */
export function TopBarPage() {
  return (
    <ComponentPage
      title="TopBar"
      source="src/components/TopBar"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TopBarPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
