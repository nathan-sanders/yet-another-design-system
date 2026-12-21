import { createRef } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { AlertTriangle, ArrowRight, Bell, Check, Heart, Plus, Search, Settings, Star, Trash2 } from 'lucide-react'

import { Icon } from './Icon'
import { Text } from '../Text'

const sizes = ['small', 'base', 'large', 'x-large'] as const

const sizeLabels: Record<(typeof sizes)[number], string> = {
  small: 'Small · 14px',
  base: 'Base · 16px',
  large: 'Large · 20px',
  'x-large': 'X-Large · 24px',
}

/**
 * **Icon**: any Lucide glyph.
 *
 * Import it as the examples below do, `import { Icon } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Icon`) instead, because the index imports every component. In
 * another project, install it with `npx shadcn@latest add @yads/icon` and import it from
 * `@/components/Icon`.
 *
 * **Do**
 *
 * - Pair icons with text labels for accessibility; icon-only elements need an accessible label.
 * - For a meaningful standalone icon (no adjacent text), give it an accessible name via the label
 *   prop: it sets role="img" + aria-label and unhides the icon.
 * - Use color tokens for icon colors, not hardcoded hex values.
 * - Be mindful of context; decorative icons in compact components can distract rather than help.
 *
 * **Don't**
 *
 * - Use icons as the sole means of conveying meaning; always provide a text alternative.
 * - Resize icons with arbitrary pixel values; use the provided size props.
 * - Render raw SVG elements; always wrap in Icon for consistent sizing and color.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Icon/CLAUDE.md`.
 *
 * @summary any Lucide glyph
 */
const meta = {
  title: 'Components/Icon',
  component: Icon,
  argTypes: {
    size: { control: 'select', options: sizes },
    icon: { table: { disable: true } },
  },
  args: {
    icon: Star,
    size: 'base',
  },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

/** Single icon with controls — use the Theme switch in the toolbar for dark mode. */
export const Playground: Story = {}

/** The four sizes from the Figma `Size` property. */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex items-end gap-8">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Icon {...args} size={size} />
          <Text render={<span />} size="sm" color="subtle">{sizeLabels[size]}</Text>
        </div>
      ))}
    </div>
  ),
}

/**
 * Icons inherit `currentColor`, so they pick up whatever text color surrounds
 * them. That is what lets the same component sit correctly inside a dark
 * Primary button and a light page.
 */
export const InheritsColor: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-2 text-content-primary">
        <Icon {...args} icon={Check} /> text-content-primary
      </p>
      <p className="flex items-center gap-2 text-content-subtle">
        <Icon {...args} icon={Bell} /> text-content-subtle
      </p>
      <p className="flex items-center gap-2 text-content-danger">
        <Icon {...args} icon={AlertTriangle} /> text-content-danger
      </p>
      <p className="flex items-center gap-2 text-action-link-foreground">
        <Icon {...args} icon={ArrowRight} /> text-action-link-foreground
      </p>
    </div>
  ),
}

/** Any Lucide glyph works — import it from `lucide-react` and pass it through. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-wrap gap-6">
      {[Plus, Search, Settings, Trash2, Heart, Star, Bell, Check, ArrowRight, AlertTriangle].map((glyph, i) => (
        <Icon key={i} {...args} icon={glyph} size="large" />
      ))}
    </div>
  ),
}

const iconRef = createRef<SVGSVGElement>()

/**
 * Icon forwards a `ref` to its `<svg>`, as every other primitive does, so a
 * caller can measure it or anchor something to it.
 */
export const Ref: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon icon={Bell} ref={iconRef} />,
  play: async () => {
    await expect(iconRef.current).toBeInstanceOf(SVGSVGElement)
  },
}
