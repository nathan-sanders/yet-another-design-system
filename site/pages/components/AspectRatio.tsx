import type { ReactNode } from 'react'

import { AspectRatio } from '../../../src/components/AspectRatio'
import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { AspectRatioPlayground, Sample } from './AspectRatioPlayground'

const FRAMES = ['Frame 01', 'Frame 02', 'Frame 03', 'Frame 04', 'Frame 05']

const heroCode = `<div className="grid grid-cols-2 gap-4 md:grid-cols-3">
  {frames.map((label) => (
    <figure key={label} className="flex flex-col gap-2">
      <AspectRatio ratio="5/4" fit="cover" className="rounded-md">
        <img src={photo} alt={\`\${label}, dusk over the ridge\`} />
      </AspectRatio>
      <figcaption className="text-sm text-content-subtle">{label}</figcaption>
    </figure>
  ))}
</div>`

const ratiosCode = `<AspectRatio ratio="1/1" fit="cover"><img src={photo} alt="" /></AspectRatio>
<AspectRatio ratio="5/4" fit="cover"><img src={photo} alt="" /></AspectRatio>
<AspectRatio ratio="4/5" fit="cover"><img src={photo} alt="" /></AspectRatio>
<AspectRatio ratio="16/9" fit="cover"><img src={photo} alt="" /></AspectRatio>
<AspectRatio ratio="9/16" fit="cover"><img src={photo} alt="" /></AspectRatio>
<AspectRatio ratio={2.35} fit="cover"><img src={photo} alt="" /></AspectRatio>`

const fitCode = `<AspectRatio ratio="1/1" fit="cover">…</AspectRatio>
<AspectRatio ratio="1/1" fit="contain">…</AspectRatio>
<AspectRatio ratio="1/1" fit="center">…</AspectRatio>
<AspectRatio ratio="1/1">…</AspectRatio>`

const shapeCode = `<AspectRatio ratio="1/1" shape="ellipse" fit="cover">
  <img src={photo} alt="" />
</AspectRatio>
<AspectRatio ratio="16/9" shape="ellipse" fit="cover">
  <img src={photo} alt="" />
</AspectRatio>`

/** A small label over each box, as the stories draw it. */
function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Text render={<span />} size="sm" color="subtle">
        {label}
      </Text>
      {children}
    </div>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          storybook="components-aspectratio--in-context"
          code={heroCode}
          description="A contact sheet. The grid sets each cell’s width and the ratio sets its height, so every cell is the same shape and the sheet reflows without a pixel size anywhere."
          preview={
            <div className="grid w-full max-w-3xl grid-cols-2 gap-4 md:grid-cols-3">
              {FRAMES.map((label) => (
                <figure key={label} className="flex flex-col gap-2">
                  <AspectRatio ratio="5/4" fit="cover" className="rounded-md">
                    <Sample alt={`${label}, dusk over the ridge`} />
                  </AspectRatio>
                  <figcaption className="text-sm text-content-subtle">{label}</figcaption>
                </figure>
              ))}
            </div>
          }
        />,
        <ComponentUsage key="usage" name="AspectRatio" registry="aspect-ratio">
          AspectRatio is a box that holds a fixed width-to-height ratio as it resizes: thumbnails,
          video, cover art. It takes its width from its parent and works out its height, so it needs
          an ancestor with a definite width. It paints nothing; the background and the description
          belong to what you put inside.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-ratios"
              title="AspectRatio — Ratios"
              subtitle="Five names and a number"
            >
              <ExampleCard
                surface="primary"
                storybook="components-aspectratio--ratios"
                code={ratiosCode}
                description="Every box is the same width, so the height is the only thing changing. Any number is a custom ratio, width over height."
                preview={
                  <div className="grid w-full grid-cols-3 items-start gap-4">
                    {(['1/1', '5/4', '4/5', '16/9', '9/16'] as const).map((ratio) => (
                      <Labelled key={ratio} label={`ratio=${ratio}`}>
                        <AspectRatio ratio={ratio} fit="cover">
                          <Sample />
                        </AspectRatio>
                      </Labelled>
                    ))}
                    <Labelled label="ratio={2.35}">
                      <AspectRatio ratio={2.35} fit="cover">
                        <Sample />
                      </AspectRatio>
                    </Labelled>
                  </div>
                }
              />
            </Example>
            <Example id="example-fit" title="AspectRatio — Fit" subtitle="How the child is sized">
              <ExampleCard
                surface="primary"
                storybook="components-aspectratio--fit"
                code={fitCode}
                description="A landscape image in a square box. Cover fills it and crops the sides, contain fits it and letterboxes, center leaves it at its own size. Unset, the child sits at its natural size in the top-left and styles itself, for a chart or a player that fills its own box."
                preview={
                  <div className="grid w-full grid-cols-2 items-start gap-4">
                    {(['cover', 'contain', 'center'] as const).map((fit) => (
                      <Labelled key={fit} label={`fit=${fit}`}>
                        <AspectRatio ratio="1/1" fit={fit} className="bg-surface-background-subtle">
                          <Sample />
                        </AspectRatio>
                      </Labelled>
                    ))}
                    <Labelled label="fit unset">
                      <AspectRatio ratio="1/1" className="bg-surface-background-subtle">
                        <Sample />
                      </AspectRatio>
                    </Labelled>
                  </div>
                }
              />
            </Example>
            <Example id="example-shape" title="AspectRatio — Shape" subtitle="Rectangle or ellipse">
              <ExampleCard
                surface="primary"
                storybook="components-aspectratio--shape"
                code={shapeCode}
                description="The ellipse is a percentage radius, so it bends with the box: a circle at 1/1, a true oval at 16/9. For a person, use Avatar, which owns the initials and the status dot."
                preview={
                  <div className="grid w-full grid-cols-2 items-start gap-4">
                    {(['1/1', '16/9'] as const).map((ratio) => (
                      <Labelled key={ratio} label={`shape=ellipse ratio=${ratio}`}>
                        <AspectRatio ratio={ratio} shape="ellipse" fit="cover">
                          <Sample />
                        </AspectRatio>
                      </Labelled>
                    ))}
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
                'Box',
                'Full width of its parent, the ratio’s height, and clipped. No fill, border or radius of its own.',
              ],
              [
                'Fit slot',
                <>
                  Only when <Code>fit</Code> is set: a layer filling the box that stretches each
                  direct child into it. Pass one child; an overlay or caption goes inside a single
                  wrapper.
                </>,
              ],
              ['Content', 'What you pass: an image, a video, a chart, a placeholder.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/AspectRatio/CLAUDE.md.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for media that has to keep its proportions — thumbnails, video, cover art — and let the grid set the width.',
            },
            {
              kind: 'dont',
              text: "Don't reach for it as a general layout container, don't nest one inside another, and don't constrain its height on its own.",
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
            Nothing to operate. The box takes no focus and handles no keys; anything focusable is
            what you put inside it.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'The box',
                'A plain div with no role and no name, and it does not want one. It is skipped.',
              ],
              [
                'The content',
                <>
                  Carries the whole description: an <Code>alt</Code> on the image, or{' '}
                  <Code>alt=""</Code> when it is decorative. In a captioned grid, a{' '}
                  <Code>{'<figure>'}</Code> and <Code>{'<figcaption>'}</Code> around it.
                </>,
              ],
              [
                'Cropping',
                'Cover crops what does not fit. Make sure the alt text describes what is still visible.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Nothing to measure: AspectRatio binds no color tokens and paints nothing. Contrast
            belongs to whatever you place inside it.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / AspectRatio`, built from the Button template: Overview, Properties, Accessibility. */
export function AspectRatioPage() {
  return (
    <ComponentPage
      title="AspectRatio"
      source="src/components/AspectRatio"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <AspectRatioPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
