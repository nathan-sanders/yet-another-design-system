import { Link as RouterLink } from 'react-router'
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Check,
  Heart,
  Plus,
  Search,
  Settings,
  Star,
  Trash2,
} from 'lucide-react'

import { Code } from '../../../src/components/Code'
import { Icon } from '../../../src/components/Icon'
import { Link } from '../../../src/components/Link'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { IconPlayground } from './IconPlayground'
import { SIZES, SIZE_LABELS } from './iconCode'

const ICONS_PAGE = '/docs/foundations/icons'

const heroCode = `<Icon icon={Star} size="small" />
<Icon icon={Star} />
<Icon icon={Star} size="large" />
<Icon icon={Star} size="x-large" />`

const colorCode = `<Text className="flex items-center gap-2">
  <Icon icon={Check} /> text-content-primary
</Text>
<Text color="subtle" className="flex items-center gap-2">
  <Icon icon={Bell} /> text-content-subtle
</Text>
<Text color="danger" className="flex items-center gap-2">
  <Icon icon={AlertTriangle} /> text-content-danger
</Text>
<Text color="inherit" className="flex items-center gap-2 text-action-link-foreground">
  <Icon icon={ArrowRight} /> text-action-link-foreground
</Text>`

const GALLERY = [
  Plus,
  Search,
  Settings,
  Trash2,
  Heart,
  Star,
  Bell,
  Check,
  ArrowRight,
  AlertTriangle,
]

const GALLERY_NAMES = [
  'Plus',
  'Search',
  'Settings',
  'Trash2',
  'Heart',
  'Star',
  'Bell',
  'Check',
  'ArrowRight',
  'AlertTriangle',
]

const galleryCode = `import { ${GALLERY_NAMES.join(', ')} } from "lucide-react"

${GALLERY_NAMES.map((name) => `<Icon icon={${name}} size="large" />`).join('\n')}`

const labelCode = `<Text render={<span />} className="flex items-center gap-1">
  <Icon icon={Star} label="Favorite" className="text-content-subtle" />
  4.8
</Text>`

/** Icon's own colors are its parent's: these are the text tokens the Inherits color story uses. */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Primary',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'An icon in Content Primary, Figma’s default, on Background Primary.',
    minimum: 3,
  },
  {
    part: 'Subtle',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'An icon in Content Subtle on Background Primary.',
    minimum: 3,
  },
  {
    part: 'Danger',
    foreground: 'content-danger',
    background: 'surface-background-primary',
    against: 'An icon in Content Danger on Background Primary.',
    minimum: 3,
  },
  {
    part: 'Link',
    foreground: 'action-link-foreground',
    background: 'surface-background-primary',
    against: 'An icon in a link’s color on Background Primary.',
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
          storybook="components-icon--sizes"
          code={heroCode}
          description="The four sizes from the Figma Size property: 14, 16, 20 and 24px, each with a 1.5px stroke."
          preview={
            <div className="flex items-end gap-8">
              {SIZES.map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <Icon icon={Star} size={size} />
                  <Text render={<span />} size="sm" color="subtle">
                    {SIZE_LABELS[size]}
                  </Text>
                </div>
              ))}
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Icon" registry="icon">
          Icon renders any Lucide glyph at one of the four design-system sizes, with the 1.5px
          stroke and the color of the text around it. Use it wherever a glyph appears on its own; a
          Button, Select or Badge already draws its icons through it, so pass those the glyph. The
          sizes, the stroke and the common glyphs are on the{' '}
          <Link render={<RouterLink to={ICONS_PAGE} />}>Icons foundation</Link> page.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-color"
              title="Icon — Color"
              subtitle="Inherited from the text around it"
            >
              <ExampleCard
                storybook="components-icon--inherits-color"
                code={colorCode}
                description={
                  <>
                    The icon is <Code>currentColor</Code>, so it takes the text color of its parent.
                    That is what lets it take a Button’s foreground with nothing set. Here each line
                    is a Text, colored by its <Code>color</Code> or by a class.
                  </>
                }
                preview={
                  <div className="flex flex-col gap-3">
                    <Text className="flex items-center gap-2">
                      <Icon icon={Check} /> text-content-primary
                    </Text>
                    <Text color="subtle" className="flex items-center gap-2">
                      <Icon icon={Bell} /> text-content-subtle
                    </Text>
                    <Text color="danger" className="flex items-center gap-2">
                      <Icon icon={AlertTriangle} /> text-content-danger
                    </Text>
                    <Text
                      color="inherit"
                      className="flex items-center gap-2 text-action-link-foreground"
                    >
                      <Icon icon={ArrowRight} /> text-action-link-foreground
                    </Text>
                  </div>
                }
              />
            </Example>
            <Example id="example-gallery" title="Icon — Any glyph" subtitle="Import it and pass it">
              <ExampleCard
                storybook="components-icon--gallery"
                code={galleryCode}
                description={
                  <>
                    Any Lucide glyph works: import it from <Code>lucide-react</Code> and pass the
                    component itself to <Code>icon</Code>.
                  </>
                }
                preview={
                  <div className="flex flex-wrap gap-6">
                    {GALLERY.map((glyph, i) => (
                      <Icon key={i} icon={glyph} size="large" />
                    ))}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-label"
              title="Icon — Labeled"
              subtitle="An icon that means something on its own"
            >
              <ExampleCard
                storybook="components-icon--playground"
                code={labelCode}
                description={
                  <>
                    With no text beside it to say what it means, give it a <Code>label</Code>. That
                    sets <Code>role="img"</Code> and <Code>aria-label</Code>, so a screen reader has
                    a name for the star as well as the number.
                  </>
                }
                preview={
                  <Text render={<span />} className="flex items-center gap-1">
                    <Icon icon={Star} label="Favorite" className="text-content-subtle" />
                    4.8
                  </Text>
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
              ['Glyph', 'The Lucide icon, drawn on its 24 × 24 grid.'],
              [
                'Box',
                <>
                  The <Code>size</Code>: 14, 16, 20 or 24px square.
                </>,
              ],
              [
                'Stroke',
                '1.5px at every size, from the stroke-weight token. It does not scale with the box.',
              ],
              [
                'Color',
                <>
                  <Code>currentColor</Code>: the text color of whatever it sits in.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Icon/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Pair icons with text labels for accessibility; icon-only elements need an accessible label.',
            },
            {
              kind: 'do',
              text: 'For a meaningful standalone icon (no adjacent text), give it an accessible name via the label prop: it sets role="img" + aria-label and unhides the icon.',
            },
            {
              kind: 'do',
              text: 'Use color tokens for icon colors, not hardcoded hex values.',
            },
            {
              kind: 'do',
              text: 'Be mindful of context; decorative icons in compact components can distract rather than help.',
            },
            {
              kind: 'dont',
              text: 'Use icons as the sole means of conveying meaning; always provide a text alternative.',
            },
            {
              kind: 'dont',
              text: 'Resize icons with arbitrary pixel values; use the provided size props.',
            },
            {
              kind: 'dont',
              text: 'Render raw SVG elements; always wrap in Icon for consistent sizing and color.',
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
            None. Icon is a graphic and takes no focus; put it in a Button when it does something.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Decorative',
                <>
                  The default. <Code>aria-hidden</Code>, so nothing is read: the text beside it
                  already says what it means.
                </>,
              ],
              [
                'Labeled',
                <>
                  With <Code>label</Code>, <Code>role="img"</Code> and an <Code>aria-label</Code>,
                  read as an image with that name.
                </>,
              ],
              [
                'In a Button',
                <>
                  Hidden. An icon-only Button takes its name from its own <Code>aria-label</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the Semantic Theme tokens, in both themes, at this page’s neutral
            ramp. An icon that carries meaning needs 3:1 (WCAG 2.2 AA, 1.4.11); a decorative one
            beside text that says the same is exempt. Icon has no color of its own, so these are the
            text colors it most often inherits.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Icon`, from `src/components/Icon` (Figma set `40002005:12711`). */
export function IconPage() {
  return (
    <ComponentPage
      title="Icon"
      source="src/components/Icon"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <IconPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
