import type { ReactNode } from 'react'
import {
  ArrowRight,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Copy,
  Download,
  Ellipsis,
  ExternalLink,
  Eye,
  FileText,
  Folder,
  Heart,
  House,
  Image as ImageGlyph,
  Info,
  Link as LinkGlyph,
  Lock,
  Mail,
  MessageSquare,
  Pencil,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  Star,
  Trash2,
  TriangleAlert,
  Upload,
  User,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Icon } from '../../../src/components/Icon'
import { Link } from '../../../src/components/Link'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { DocPage, DocSection } from '../../docs/DocPage'
import { ICON_SIZES, type IconSize } from './iconSizes'

const mono = (text: ReactNode, color?: 'subtle') => (
  <Text render={<span />} mono color={color} className="whitespace-nowrap">
    {text}
  </Text>
)

const SPECIMEN: LucideIcon[] = [House, Search, Settings, Bell]

const SIZE_COLUMNS: TableColumn<IconSize>[] = [
  { key: 'size', header: 'Size', width: pixel(140), renderCell: (s) => s.name },
  {
    key: 'value',
    header: 'Value',
    width: pixel(100),
    renderCell: (s) => mono(`${s.px}px`, 'subtle'),
  },
  { key: 'prop', header: 'Prop', width: pixel(170), renderCell: (s) => mono(`size="${s.prop}"`) },
  { key: 'utility', header: 'Utility', width: pixel(140), renderCell: (s) => mono(s.utility) },
  {
    key: 'specimen',
    header: 'Specimen',
    width: proportional(1, 120),
    renderCell: (s) => (
      <span className="flex items-center gap-2">
        {SPECIMEN.map((glyph, i) => (
          <Icon key={i} icon={glyph} size={s.prop} />
        ))}
      </span>
    ),
  },
]

/** The frame's Common glyphs, in its order, by their Figma (kebab-case) names. */
const GLYPHS: [string, LucideIcon][] = [
  ['house', House],
  ['search', Search],
  ['settings', Settings],
  ['bell', Bell],
  ['user', User],
  ['users', Users],
  ['calendar', Calendar],
  ['mail', Mail],
  ['plus', Plus],
  ['x', X],
  ['check', Check],
  ['chevron-down', ChevronDown],
  ['chevron-right', ChevronRight],
  ['arrow-right', ArrowRight],
  ['trash-2', Trash2],
  ['pencil', Pencil],
  ['copy', Copy],
  ['download', Download],
  ['upload', Upload],
  ['ellipsis', Ellipsis],
  ['info', Info],
  ['circle-alert', CircleAlert],
  ['triangle-alert', TriangleAlert],
  ['circle-check', CircleCheck],
  ['star', Star],
  ['heart', Heart],
  ['image', ImageGlyph],
  ['file-text', FileText],
  ['folder', Folder],
  ['link', LinkGlyph],
  ['lock', Lock],
  ['eye', Eye],
  ['sparkles', Sparkles],
  ['message-square', MessageSquare],
  ['send', Send],
  ['external-link', ExternalLink],
]

const usage = `import { Bell } from 'lucide-react'
import { Icon } from '../Icon'

<Icon icon={Bell} size="large" />
<Icon icon={Bell} label="Notifications" />`

/** `Foundations / Icons` (`40006767:42575`). */
export function Icons() {
  return (
    <DocPage
      title="Icons"
      meta="src/components/Icon · Figma: ↪ Icon, 🌀 Lucide Icons"
      lede="Lucide glyphs at four sizes, with a 1.5px stroke at every size. An icon takes its color from the text around it."
    >
      <DocSection id="overview" title="Overview">
        <Text>
          Every icon is a Lucide glyph wrapped in <Code>Icon</Code>. The wrapper fixes size, stroke
          and color, so a glyph looks the same in a button, a menu or a table cell.
        </Text>
        <Text>
          Color is <Code>currentColor</Code>. An icon inherits its text color, which is what lets it
          sit inside a Button and change with it. Set color with a Content token on the parent, not
          on the icon.
        </Text>
        <Text>
          In Figma, <Code>Icon</Code> has a Size property and an Icon swap property. Swap the glyph
          from the 🌀 Lucide Icons page, which holds about 1,800 of them.
        </Text>
      </DocSection>

      <DocSection id="sizes" title="Sizes">
        <Text>
          Four sizes, matching the Figma Size property. Base is the default, and the one to reach
          for first.
        </Text>
        <Table label="Icon sizes" columns={SIZE_COLUMNS} data={ICON_SIZES} idKey="prop" />
      </DocSection>

      <DocSection id="stroke" title="Stroke">
        <Text>
          Lucide draws on a 24×24 viewBox, so scaling a glyph down would thin its stroke and give
          every size a different weight. <Code>Icon</Code> sets{' '}
          <Code>--icon-stroke-weight: 1.5</Code> with <Code>vector-effect: non-scaling-stroke</Code>
          , so the stroke is a literal 1.5px at all four sizes, as Figma specifies.
        </Text>
      </DocSection>

      <DocSection id="common-glyphs" title="Common glyphs">
        <Text>
          The glyphs the library leans on, at Large. Lucide names are kebab-case in Figma and
          PascalCase in code: <Code>trash-2</Code> is <Code>Trash2</Code>.
        </Text>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-x-4 gap-y-5 rounded-lg border border-surface-border bg-surface-background-primary p-6">
          {GLYPHS.map(([name, glyph]) => (
            <li key={name} className="flex flex-col items-center gap-2">
              <Icon icon={glyph} size="large" />
              <Text size="sm" mono color="subtle" className="whitespace-nowrap">
                {name}
              </Text>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="brand-icons" title="Brand icons">
        <Text>
          Lucide doesn’t include brand logos, and points to Simple Icons for them. Take marks from{' '}
          <Link href="https://simpleicons.org" external>
            simpleicons.org
          </Link>
          , or from the <Code>simple-icons</Code> package in code.
        </Text>
      </DocSection>

      <DocSection id="accessibility" title="Accessibility">
        <Text>
          Icons are decorative by default and hidden from assistive technology. When an icon carries
          meaning on its own, pass <Code>label</Code>: it sets <Code>role="img"</Code> and{' '}
          <Code>aria-label</Code> and unhides the icon.
        </Text>
        <Text>
          An icon-only button still needs an accessible name on the button itself, and the icon
          inside it stays decorative.
        </Text>
      </DocSection>

      <DocSection id="using-icons" title="Using icons">
        <Text>
          Import any glyph from <Code>lucide-react</Code> and pass it to <Code>Icon</Code>.
        </Text>
        <CodeBlock code={usage} language="tsx" title="Notifications.tsx" lineNumbers />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: 'Pair icons with text labels for accessibility; icon-only elements need an accessible label.',
          },
          {
            kind: 'do',
            text: (
              <>
                For a meaningful standalone icon (no adjacent text), give it an accessible name via
                the <Code>label</Code> prop: it sets <Code>role="img"</Code> +{' '}
                <Code>aria-label</Code> and unhides the icon.
              </>
            ),
          },
          { kind: 'do', text: 'Use color tokens for icon colors, not hardcoded hex values.' },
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
            text: (
              <>
                Render raw SVG elements; always wrap in <Code>Icon</Code> for consistent sizing and
                color.
              </>
            ),
          },
        ]}
      />
    </DocPage>
  )
}
