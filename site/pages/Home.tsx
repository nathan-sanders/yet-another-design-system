import { Link as RouterLink } from 'react-router'
import { Rocket, type LucideIcon } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'

import { ClickableCard } from '../../src/components/Card'
import { Icon } from '../../src/components/Icon'
import { Heading, Text } from '../../src/components/Text'
import { FIGMA_COMMUNITY, GITHUB, STORYBOOK } from '../paths'
import { FigmaIcon, GitHubIcon, StorybookIcon } from '../shell/BrandIcons'

/** Every folder under `src/components`, counted rather than written down. */
const componentCount = Object.keys(import.meta.glob('../../src/components/*/index.ts')).length

/** The chart components, as `src/components/Chart/CLAUDE.md` lists them. */
const CHART_TYPES = 14
/** Yet Social and Yet Project. Yet Order is designed, not built. */
const DEMO_APPS = 2

const destinations: {
  title: string
  description: string
  icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>
  href?: string
  to?: string
}[] = [
  {
    title: 'Figma Community',
    description: 'The library file, with every component bound to variables.',
    icon: FigmaIcon,
    href: FIGMA_COMMUNITY,
  },
  {
    title: 'Storybook',
    description: 'Every story, running in the browser.',
    icon: StorybookIcon,
    href: STORYBOOK,
  },
  {
    title: 'GitHub',
    description: 'The code, the tokens and the commit history.',
    icon: GitHubIcon,
    href: GITHUB,
  },
  {
    title: 'Docs',
    description: 'Install the theme and your first component.',
    icon: Rocket,
    to: '/docs/getting-started',
  },
]

/**
 * The home page, for now: the words of the file's `Home` frame
 * (`40006873:65555`) — the pitch, How it was built and its numbers, and the
 * footer's four ways in — without its hero art or the component wall, which
 * come next.
 */
export function Home() {
  return (
    <div className="mx-auto flex max-w-290 flex-col gap-12 py-8">
      <header className="flex flex-col gap-3">
        <Heading level={1} size="4xl" weight="bold">
          Human designed. Agent built.
        </Heading>
        <Text size="lg" color="subtle">
          Yet Another Design System: React components you copy into your own project, every token
          from Figma.
        </Text>
      </header>

      <section aria-labelledby="how-it-was-built" className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Heading id="how-it-was-built" level={2} size="xl" weight="bold">
            How it was built
          </Heading>
          <Text>
            I'm one designer. I created the foundations, visual language and rules. Every component
            starts in Figma, bound to variables. Claude Code writes the React, the stories and the
            tests against the rules I set, and I review and correct what comes back.
          </Text>
        </div>
        <dl className="grid grid-cols-3 gap-4 self-end">
          <Stat value={componentCount} label="components" />
          <Stat value={CHART_TYPES} label="chart types" />
          <Stat value={DEMO_APPS} label="demo apps" />
        </dl>
      </section>

      <section aria-label="Where to go next" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map((d) => (
          <ClickableCard
            key={d.title}
            href={d.href}
            render={d.to ? <RouterLink to={d.to} /> : undefined}
            className="flex flex-col items-start gap-6 p-4"
          >
            <DestinationIcon icon={d.icon} />
            <span className="flex flex-col gap-1">
              <Text weight="semibold">{d.title}</Text>
              <Text color="subtle">{d.description}</Text>
            </span>
          </ClickableCard>
        ))}
      </section>

      <Text size="sm" color="subtle">
        MIT licensed. Built on Base UI, delivered with the shadcn CLI, charts on Recharts.
      </Text>
    </div>
  )
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col border-l border-surface-border pl-4">
      <dt className="sr-only">{label}</dt>
      <dd className="flex flex-col">
        <Text render={<span />} size="3xl" weight="bold">
          {value}
        </Text>
        <Text render={<span />} color="subtle">
          {label}
        </Text>
      </dd>
    </div>
  )
}

/** A Lucide icon through `Icon`, or one of the brand glyphs as drawn. */
function DestinationIcon({ icon }: { icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>> }) {
  if (icon === Rocket) return <Icon icon={Rocket} />
  const Glyph = icon as ComponentType<SVGProps<SVGSVGElement>>
  return <Glyph />
}
