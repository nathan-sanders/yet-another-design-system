import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { Skeleton } from '../../../src/components/Skeleton'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { SkeletonPlayground } from './SkeletonPlayground'

/** A profile card still loading: the shape the hero and the In context example share. */
function LoadingCard() {
  return (
    <div className="w-full max-w-sm" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <Card>
        <div className="flex items-center gap-3">
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <div className="flex min-w-0 flex-1 flex-col">
            <Skeleton.Text className="w-2/5" />
            <Skeleton.Text size="sm" appearance="subtle" className="w-3/5" />
          </div>
        </div>
        <div className="flex flex-col">
          <Skeleton.Text />
          <Skeleton.Text />
          <Skeleton.Text className="w-4/5" />
        </div>
      </Card>
    </div>
  )
}

const cardCode = `<div aria-busy="true">
  <span className="sr-only">Loading…</span>
  <Card>
    <div className="flex items-center gap-3">
      <Skeleton className="size-9 shrink-0 rounded-full" />
      <div className="flex min-w-0 flex-1 flex-col">
        <Skeleton.Text className="w-2/5" />
        <Skeleton.Text size="sm" appearance="subtle" className="w-3/5" />
      </div>
    </div>
    <div className="flex flex-col">
      <Skeleton.Text />
      <Skeleton.Text />
      <Skeleton.Text className="w-4/5" />
    </div>
  </Card>
</div>`

const SIZES = ['sm', 'base', 'lg', 'xl'] as const

const textCode = SIZES.map((size) =>
  size === 'base' ? '<Skeleton.Text />' : `<Skeleton.Text size="${size}" />`,
).join('\n')

const shapesCode = `<Skeleton className="size-9 rounded-full" />
<Skeleton className="h-8 w-24 rounded-full" />
<Skeleton className="h-8 w-24 rounded-md" />
<Skeleton className="h-24 w-40 rounded-lg" />`

const inverseCode = `<div className="bg-surface-background-emphasized p-4">
  <Skeleton inverse className="h-6 w-40" />
  <Skeleton inverse appearance="subtle" className="h-6 w-40" />
</div>`

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-skeleton--in-context"
          code={cardCode}
          description="A profile card still loading. Each placeholder is the shape of what replaces it, and the region, not the skeletons, says it is loading."
          preview={<LoadingCard />}
        />,
        <ComponentUsage key="usage" name="Skeleton" registry="skeleton">
          Skeleton is a pulsing placeholder the shape of content that is still loading, so nothing
          jumps when the content lands. Use it when you know the content’s size and shape. When you
          don’t, or for a task with a measurable end, use ProgressBar.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-text"
              title="Skeleton — Text"
              subtitle="One line at each type size"
            >
              <ExampleCard
                storybook="components-skeleton--text"
                code={textCode}
                description={
                  <>
                    <Code>Skeleton.Text</Code> is a box the height of the size’s line height with a
                    bar the height of its font size, so a stack of them takes exactly the space the
                    paragraph will.
                  </>
                }
                preview={
                  <div className="flex w-full max-w-xs flex-col">
                    {SIZES.map((size) => (
                      <Skeleton.Text key={size} size={size} />
                    ))}
                  </div>
                }
              />
            </Example>
            <Example id="example-shapes" title="Skeleton — Shapes" subtitle="Set with className">
              <ExampleCard
                storybook="components-skeleton--shapes"
                code={shapesCode}
                description="Size and shape come from className. The default corner is a small radius; the caller’s rounded-full wins over it."
                preview={
                  <>
                    <Skeleton className="size-9 rounded-full" />
                    <Skeleton className="h-8 w-24 rounded-full" />
                    <Skeleton className="h-8 w-24 rounded-md" />
                    <Skeleton className="h-24 w-40 rounded-lg" />
                  </>
                }
              />
            </Example>
            <Example
              id="example-inverse"
              title="Skeleton — Inverse"
              subtitle="On an emphasized surface"
            >
              <ExampleCard
                storybook="components-skeleton--variants"
                code={inverseCode}
                description={
                  <>
                    <Code>inverse</Code> paints with Content/Inverse, for a skeleton on
                    Surface/Background Emphasized. On a plain surface it disappears.
                  </>
                }
                preview={
                  <div className="flex flex-col gap-4 rounded-container-inner bg-surface-background-emphasized p-4">
                    <Skeleton inverse className="h-6 w-40" />
                    <Skeleton inverse appearance="subtle" className="h-6 w-40" />
                  </div>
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
                'Skeleton',
                'One pulsing block, Content/Primary at 20% (10% subtle), or Content/Inverse at 30% (20%) when inverse. Its size and shape are yours.',
              ],
              [
                'Skeleton.Text',
                'A box the height of one line of text at sm, base, lg or xl, holding a Skeleton the height of that size’s letters.',
              ],
              [
                'Pulse',
                'Opacity from 1 to 0.5 and back, about two seconds a breath. Off under reduced motion.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Skeleton/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Match the size and shape of the content it stands in for — a circle for an avatar,
                  one <Code>Skeleton.Text</Code> per line at that line’s size — so nothing jumps
                  when the content lands.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Vary the widths of text lines. Real lines are not all the same length, and a stack of identical bars reads as a pattern rather than as text.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Mark the loading region as busy (<Code>aria-busy</Code>) with a visually hidden
                  “Loading…”. The skeletons themselves are hidden from assistive technology; the
                  region does the announcing.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Replace the skeleton with the content when it arrives. Swap, never overlay.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not use one when the content’s dimensions are unknown. A{' '}
                  <Code>ProgressBar</Code> with <Code>value={'{null}'}</Code> is the loading
                  indicator for that.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Do not combine it with a progress indicator on the same content area. Pick one loading pattern.',
            },
            {
              kind: 'dont',
              text: 'Do not show skeletons indefinitely. If loading fails or drags on, show an error or an empty state instead.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not use <Code>inverse</Code> on a plain surface. It is the white fill for an
                  emphasized background, and on the canvas it disappears.
                </>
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
          <Text>None. A skeleton takes no focus, so Tab passes over it.</Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The skeletons say nothing; the region around them says it is loading. That part is yours
            to add.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Skeletons',
                <>
                  Every <Code>Skeleton</Code> and <Code>Skeleton.Text</Code> is{' '}
                  <Code>aria-hidden</Code>.
                </>,
              ],
              [
                'Region',
                <>
                  Put <Code>aria-busy="true"</Code> on the container, with a visually hidden
                  “Loading…” inside it.
                </>,
              ],
              [
                'Content',
                'Remove the skeletons when the content arrives, rather than hiding them, so nothing stale is left behind.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            No minimum applies. A skeleton is hidden from assistive technology and stands in for
            content rather than carrying any, so it is not a control or a graphic a reader needs.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Skeleton's Overview, Properties and Accessibility, on the Button and Radial template. */
export function SkeletonPage() {
  return (
    <ComponentPage
      title="Skeleton"
      source="src/components/Skeleton"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <SkeletonPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
