import type { ComponentPropsWithRef } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { Link } from './Link'
import { Tooltip } from '../Tooltip'
import { Heading, Text } from '../Text'

const sizes = [
  'xs',
  'sm',
  'base',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
  '7xl',
  '8xl',
  '9xl',
] as const

/**
 * **Link**: inline and standalone navigation.
 *
 * Import it as the examples below do, `import { Link } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Link`) instead, because the index imports every component. In
 * another project, install it with `npx shadcn@latest add @yads/link` and import it from
 * `@/components/Link`.
 *
 * **Do**
 *
 * - Use a link to navigate and a Button to act. If it changes data, it is not a link.
 * - Let an inline link inherit the size and weight of the sentence around it, and pin a size only
 *   when it stands on its own.
 * - Set External for a link that opens a new tab, so the arrow and the announcement come with it.
 *
 * **Don't**
 *
 * - Do not write click here or read more. The words in a link are what gets read out of context, so
 *   they have to say where it goes.
 * - Do not put an aria-label on a text link. It replaces the visible words, which are already the
 *   best name the link has.
 * - Do not dress a button as a link. It loses middle-click, command-click and open in new tab, and
 *   it announces as a button.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Link/CLAUDE.md`.
 *
 * @summary inline and standalone navigation
 */
const meta = {
  title: 'Components/Link',
  component: Link,
  argTypes: {
    size: { control: 'select', options: sizes },
    external: { control: 'boolean' },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: 'Documentation',
    href: '#',
    size: 'base',
  },
} satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

/**
 * A single link with controls — use the Theme switch in the toolbar for dark
 * mode. `size` is set to `base` here because a link on its own has no sentence
 * to inherit from; clear it and this one falls back to the browser default,
 * which is the behavior the InlineLink story is built on.
 */
export const Playground: Story = {}

/**
 * All thirteen steps of the type scale. A link can be any of them, which is what
 * makes this a typography component rather than a control — Figma draws one size
 * (`base`, 14/24) because a canvas component has to pick one.
 *
 * The line-height comes with the step: each `text-*` utility sets
 * `--text-*--line-height` too, so a `base` link occupies a 24px line box without
 * anything here saying 24.
 */
export const AllSizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-3">
      <thead>
        <tr>
          <th>
            <span className="sr-only">Size</span>
          </th>
          <th className="text-left text-sm font-normal text-content-subtle">Link</th>
        </tr>
      </thead>
      <tbody>
        {sizes.map((size) => (
          <tr key={size}>
            <td className="align-middle text-sm text-content-subtle">{size}</td>
            <td>
              <Link href="#" size={size}>
                {size}
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/**
 * The Figma state table. Hover and focus are real CSS states rather than props,
 * so the middle rows are live: hover to see the color move from blue-700 to
 * blue-800, and tab to see the focus ring — a 2px gap in the canvas color then
 * a 2px ring, both drawn outside the link with `box-shadow`, so the line of text
 * does not shift when it appears.
 *
 * Note the underline is present in every state, hover included. Figma's hover
 * changes color and nothing else.
 *
 * Disabled renders a `<span>`: `<a>` has no disabled attribute, and an anchor
 * left in the tab order that goes nowhere is worse than not being a link at all.
 */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-3">
      <thead>
        <tr>
          <th>
            <span className="sr-only">State</span>
          </th>
          <th className="text-left text-sm font-normal text-content-subtle">Link</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="text-sm text-content-subtle">Default</td>
          <td>
            <Link href="#" size="base">
              Documentation
            </Link>
          </td>
        </tr>
        <tr>
          <td className="text-sm text-content-subtle">Hover</td>
          <td>
            <Link href="#" size="base">
              Hover over me
            </Link>
          </td>
        </tr>
        <tr>
          <td className="text-sm text-content-subtle">Focus</td>
          <td>
            <Link href="#" size="base">
              Tab to me
            </Link>
          </td>
        </tr>
        <tr>
          <td className="text-sm text-content-subtle">Disabled</td>
          <td>
            <Link href="#" size="base" disabled>
              Unavailable page
            </Link>
          </td>
        </tr>
      </tbody>
    </table>
  ),
}

/**
 * `external` is one prop doing four things: the arrow glyph from Figma's
 * External Link property, `target="_blank"`, `noopener noreferrer` merged into
 * any `rel` you pass, and hidden text so a screen reader announces the new tab
 * before following the link. Override that text with `newTabLabel` to localize.
 *
 * The arrow is 14px against `text-base`, as Figma draws it, and steps up with
 * the type scale — the last row is `size="2xl"` with a 20px arrow.
 */
export const ExternalLink: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <Link href="https://github.com" size="base" external>
        Github repo
      </Link>
      <Link href="https://developer.mozilla.org" size="base" external>
        MDN Web Docs
      </Link>
      <Link href="https://react.dev" size="base" external>
        React Documentation
      </Link>
      <Link href="https://github.com" size="2xl" external>
        Github repo
      </Link>
    </div>
  ),
}

/**
 * A row of standalone links, each with a tooltip. There is no `tooltip` prop —
 * Avatar settled that for the library, and this is the composition it points at.
 * `Tooltip` hands its child to Base UI's `render`, and Link spreads its props and
 * takes a ref, so the anchor itself becomes the trigger rather than being wrapped
 * in a Base UI button.
 *
 * `Tooltip.Provider` shares the hover delay across the row: once one has opened,
 * its neighbors open immediately, which is what makes the nav read as one
 * surface rather than three separate waits.
 *
 * A tooltip *describes*; it never names. These links are already named by their
 * own text, which is the right way round — see the doc block on why `aria-label`
 * does not belong on a text link.
 */
export const NavRow: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Tooltip.Provider>
      <nav aria-label="Account" className="flex items-center gap-6">
        <Tooltip label="Configure your account settings">
          <Link href="#" size="base">
            Settings
          </Link>
        </Tooltip>
        <Tooltip label="View and edit your profile">
          <Link href="#" size="base">
            Profile
          </Link>
        </Tooltip>
        <Tooltip label="Get help and support">
          <Link href="#" size="base">
            Help
          </Link>
        </Tooltip>
      </nav>
    </Tooltip.Provider>
  ),
}

/**
 * The reason `size` defaults to nothing. None of these links pass it, so each
 * takes the font-size *and* line-height of the paragraph around it — the same
 * sentence at `text-sm`, `text-base` and `text-lg`, with the link matching its
 * line every time. Pass `size` and it would match exactly one of the three.
 *
 * The last block is the check that matters: an inline link is `inline`, not
 * `inline-flex`, so it breaks across lines like any other run of text. An
 * `inline-flex` link — which is what a Button styled as one would have been —
 * cannot, and would push the line past its container instead.
 */
export const InlineLink: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-xl flex-col gap-6 text-content-primary">
      <Text size="sm" color="inherit">
        Read the <Link href="#">documentation</Link> for more information about Yet Another Design
        System components.
      </Text>
      <Text color="inherit">
        Read the <Link href="#">documentation</Link> for more information about Yet Another Design
        System components.
      </Text>
      <Text size="lg" color="inherit">
        Read the <Link href="#">documentation</Link> for more information about Yet Another Design
        System components.
      </Text>
      <Text color="inherit" className="max-w-[16rem]">
        A link long enough to need two lines wraps like{' '}
        <Link href="#">any other run of text in the paragraph</Link>, and the underline follows it
        around the break.
      </Text>
    </div>
  ),
}

/**
 * Router integration. `render` replaces the `<a>` with your own element rather
 * than wrapping it, so there is still exactly one anchor in the DOM and the
 * router keeps its own click handling. It is Base UI's `render` contract — the
 * same prop `Tooltip.Trigger` and `Menu.Trigger` already take — so the library
 * has one polymorphism idiom rather than an `as` prop as well.
 *
 * `RouterLink` below stands in for a Next.js or TanStack Router link: it takes
 * its own `to` prop and renders the anchor.
 *
 * Disabled, `render` is dropped and the link is a `<span>`, as it is with
 * `href`: a router link would still follow its own `to`.
 */
export const WithRender: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // An anchor with no href has no link role, so finding these by role is
    // also the check that each one kept the href its router link worked out.
    await expect(canvas.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about')
    const external = canvas.getByRole('link', { name: /^Changelog/ })
    await expect(external).toHaveAttribute('href', '/changelog')
    await expect(external).toHaveAttribute('target', '_blank')

    for (const name of ['Roadmap', 'Status']) {
      const disabled = canvas.getByText(name).closest('[aria-disabled="true"]') as HTMLElement
      await expect(disabled.tagName).toBe('SPAN')
      for (const attribute of ['href', 'target', 'rel']) {
        await expect(disabled).not.toHaveAttribute(attribute)
      }
      await expect(disabled.tabIndex).toBe(-1)
      await expect(getComputedStyle(disabled).opacity).toBe('0.4')
    }
    await expect(canvas.getAllByRole('link')).toHaveLength(2)
  },
  render: () => {
    function RouterLink({ to, ...props }: { to: string } & ComponentPropsWithRef<'a'>) {
      return <a href={to} {...props} />
    }

    return (
      <div className="flex flex-col items-start gap-3">
        <Link size="base" render={<RouterLink to="/about" />}>
          About
        </Link>
        <Link size="base" external render={<RouterLink to="/changelog" />}>
          Changelog
        </Link>
        <Link size="base" disabled render={<RouterLink to="/roadmap" />}>
          Roadmap
        </Link>
        <Link size="base" external disabled render={<RouterLink to="/status" />}>
          Status
        </Link>
      </div>
    )
  },
}

/**
 * Both jobs on one page: links inside body copy, which inherit the paragraph's
 * type, and a row of standalone links in the footer, which pin theirs. The
 * external one is the only link here that leaves the site, and it says so
 * without the reader having to hover the status bar.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-md flex-col gap-4">
      <Heading level={1} color="primary">Getting started</Heading>
      <Text >
        Install the package and import the components you need. Every value comes from a design
        token, so read the <Link href="#">theming guide</Link> before overriding anything, and check
        the <Link href="#">component reference</Link> for the props each one takes.
      </Text>
      <Text >
        The source, including the token pipeline, lives in the{' '}
        <Link href="https://github.com" external>
          Github repo
        </Link>
        .
      </Text>
      <hr className="border-surface-border" />
      <nav aria-label="Footer" className="flex items-center gap-6">
        <Link href="#" size="sm">
          Settings
        </Link>
        <Link href="#" size="sm">
          Profile
        </Link>
        <Link href="#" size="sm">
          Help
        </Link>
      </nav>
    </div>
  ),
}
