import { Link as RouterLink } from 'react-router'
import { Rocket, type LucideIcon } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'

import { ClickableCard } from '../../src/components/Card'
import { Icon } from '../../src/components/Icon'
import { Heading, Text } from '../../src/components/Text'
import { FIGMA_COMMUNITY, GITHUB, STORYBOOK } from '../paths'
import { Bento } from '../home/Bento'
import { HowItWasBuilt } from '../home/HowItWasBuilt'
import { FigmaIcon, GitHubIcon, StorybookIcon } from '../shell/BrandIcons'

/** Every folder under `src/components`, counted rather than written down. */
const componentCount = Object.keys(import.meta.glob('../../src/components/*/index.ts')).length

/** The chart components, as `src/components/Chart/CLAUDE.md` lists them. */
const CHART_TYPES = 14
/**
 * Yet Social, Yet Project and Yet Order, as the Home frame counts them and
 * the bento's "Three demo apps" says. Yet Order is designed in Figma but not
 * built yet, so /apps/ shows two (site/FINDINGS.md).
 */
const DEMO_APPS = 3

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
 * The home page, from the file's `Home` frame (`40006873:65555`): the pitch,
 * How it was built with its wall of themed blocks, the bento, and the
 * footer's four ways in. The two middle sections play on scroll, after the
 * scroll prototype. The hero art is still to come.
 */
export function Home() {
  return (
    <div className="mx-auto flex w-full max-w-290 flex-col gap-12 py-8">
      <header className="flex flex-col gap-3">
        <Heading level={1} size="4xl" weight="bold">
          Human designed. Agent built.
        </Heading>
        <Text size="lg" color="subtle">
          Yet Another Design System: React components you copy into your own project, every token
          from Figma.
        </Text>
      </header>

      <HowItWasBuilt
        stats={[
          { value: componentCount, label: 'components' },
          { value: CHART_TYPES, label: 'chart types' },
          { value: DEMO_APPS, label: 'demo apps' },
        ]}
      />

      <Bento />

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

/** A Lucide icon through `Icon`, or one of the brand glyphs as drawn. */
function DestinationIcon({ icon }: { icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>> }) {
  if (icon === Rocket) return <Icon icon={Rocket} />
  const Glyph = icon as ComponentType<SVGProps<SVGSVGElement>>
  return <Glyph />
}
