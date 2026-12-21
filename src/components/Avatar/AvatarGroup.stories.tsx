import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { cn } from '../../lib/cn'
import { Avatar } from './Avatar'
import { AvatarGroup } from './AvatarGroup'
import samplePhoto from './sample-photo.png'
import { Text } from '../Text'

const sizes = ['x-small', 'small', 'base', 'large', 'x-large'] as const
const surfaces = ['canvas', 'card-primary', 'card-subtle', 'card-emphasized', 'nav'] as const

/** The fill each `surface` value names, so a story can sit a group on its own surface. */
const SURFACE_CLASS: Record<(typeof surfaces)[number], string> = {
  canvas: 'bg-surface-canvas',
  'card-primary': 'bg-surface-background-primary',
  'card-subtle': 'bg-surface-background-subtle',
  'card-emphasized': 'bg-surface-background-emphasized',
  // The one that is not a --surface-* fill: the navigation theme's own
  // background, which is what an avatar in a SideNav or TopNav row sits on.
  nav: 'bg-nav-background',
}

/** `card-emphasized` is dark and `nav` can be, so their labels cannot be the page's. */
const SURFACE_LABEL_CLASS: Record<(typeof surfaces)[number], string> = {
  canvas: 'text-content-subtle',
  'card-primary': 'text-content-subtle',
  'card-subtle': 'text-content-subtle',
  'card-emphasized': 'text-content-inverse',
  nav: 'text-nav-content-primary',
}

const team = [
  { id: 'ns', name: 'Nathan Sanders', src: samplePhoto },
  { id: 'al', name: 'Ada Lovelace' },
  { id: 'gh', name: 'Grace Hopper' },
  { id: 'ke', name: 'Katherine Johnson' },
  { id: 'mh', name: 'Margaret Hamilton' },
]

/**
 * **AvatarGroup**: a stack of people, overlapped.
 *
 * Import it as the examples below do, `import { AvatarGroup } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Avatar`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/avatar` and import it from
 * `@/components/Avatar`.
 *
 * **Do**
 *
 * - Always pass a name so the avatar can show initials if the photo fails to load, and so screen
 *   readers can announce who it represents.
 * - Add a status dot when knowing someone's availability matters, like in chat or team views.
 * - Wrap an Avatar in `Tooltip` when it needs to show its name. There is no built-in tooltip to
 *   turn off — Astryx's was left out deliberately, and composing one is the whole answer.
 * - Keep a group to three to five visible avatars when the list is long. There is no `max` prop —
 *   slice the list yourself and pass the remainder to `AvatarGroup.Overflow`.
 * - Pass the real hidden count to count so the accessible label matches the visible indicator.
 * - Use short custom text such as +12 or 99+. The indicator is circular for short counts and grows
 *   into a pill for wider counts so the number always fits.
 * - Provide onClick when the overflow opens a member list, popover, or detail view.
 *
 * **Don't**
 *
 * - Use Avatar for logos, product images, or anything that isn't a person or team. Use an image or
 *   icon instead.
 * - Force a square or custom shape. Avatars are always circular to stay consistent across the
 *   system.
 * - Don't nest AvatarGroups; use a single group with all avatars.
 * - Do not use long labels inside the indicator; place longer participant details next to the group
 *   instead.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/Avatar/CLAUDE.md`.
 *
 * @summary a stack of people, overlapped
 */
const meta = {
  title: 'Components/AvatarGroup',
  component: AvatarGroup,
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    surface: { control: 'inline-radio', options: surfaces },
  },
  args: {
    size: 'base',
    surface: 'canvas',
    // `children` is required on the group, so it has to be in the default args
    // even though every story below renders its own.
    children: (
      <>
        {team.slice(0, 4).map((person) => (
          <Avatar key={person.id} src={person.src} name={person.name} />
        ))}
        <AvatarGroup.Overflow count={team.length - 4} />
      </>
    ),
  },
} satisfies Meta<typeof AvatarGroup>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The Figma component (node 40004297:11406): four avatars and a `+1`.
 *
 * `size` is set once on the group and reaches every child through context, so
 * change it here and the whole row moves together. A child that sets its own
 * `size` still wins.
 */
export const Playground: Story = {}

/**
 * The group at every size, off Figma's Size axis (`40004297:11406`).
 *
 * **The ring and the overlap are two different numbers**, and this story is
 * where that is visible:
 *
 * | size | avatar | ring | overlap | width |
 * |---|---|---|---|---|
 * | x-small | 20 | 2 | 4 | 84 |
 * | small | 24 | 4 | 4 | 104 |
 * | base | 36 | 4 | 4 | 164 |
 * | large | 40 | 4 | 4 | 184 |
 * | x-large | 128 | 8 | 24 | 544 |
 *
 * The **ring** is the band of background you see between two photos. The
 * **overlap** is how far the next circle sits into the previous one. They are
 * equal at three of five sizes, which is a coincidence rather than a rule —
 * look at `x-large`, which stacks 24px into a 128px circle because 4px would
 * not read as a stack, and at `x-small`, which keeps the 4px overlap but rings
 * at 2px because 4px would eat a 20px photo.
 *
 * The ring is an `outline`, not a `border`, because Figma draws it as an
 * outside stroke: it must not shrink the photo or take up room in the row. That
 * is why a row of five `base` avatars measures 164px rather than 180px. The
 * width to check is `5 × size − 4 × overlap`.
 */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-8">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col gap-3">
          <Text render={<span />} size="sm" color="subtle">{size}</Text>
          <AvatarGroup size={size}>
            {team.slice(0, 4).map((person) => (
              <Avatar key={person.id} src={person.src} name={person.name} />
            ))}
            <AvatarGroup.Overflow count={team.length - 4} />
          </AvatarGroup>
        </div>
      ))}
    </div>
  ),
}

/**
 * The group does **not** count for you — you slice the list and pass the
 * overflow yourself, as Astryx's AvatarGroup does. That keeps "how many fit" a
 * layout decision at the call site rather than a rule baked into the component.
 *
 * `AvatarGroup.Overflow` takes a `count`, or children when the number needs
 * capping (`99+`). Give it an `onClick` and it becomes a focusable `<button>`
 * for opening the full list; without one it is a static circle labeled
 * "N more".
 */
export const Overflow: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Text render={<span />} size="sm" color="subtle">No overflow — everyone fits</Text>
        <AvatarGroup>
          {team.map((person) => (
            <Avatar key={person.id} src={person.src} name={person.name} />
          ))}
        </AvatarGroup>
      </div>

      <div className="flex flex-col gap-3">
        <Text render={<span />} size="sm" color="subtle">Two shown, three hidden</Text>
        <AvatarGroup>
          {team.slice(0, 2).map((person) => (
            <Avatar key={person.id} src={person.src} name={person.name} />
          ))}
          <AvatarGroup.Overflow count={team.length - 2} />
        </AvatarGroup>
      </div>

      <div className="flex flex-col gap-3">
        <Text render={<span />} size="sm" color="subtle">Capped count</Text>
        <AvatarGroup>
          {team.slice(0, 3).map((person) => (
            <Avatar key={person.id} src={person.src} name={person.name} />
          ))}
          <AvatarGroup.Overflow count={128} label="128 more">
            99+
          </AvatarGroup.Overflow>
        </AvatarGroup>
      </div>

      <div className="flex flex-col gap-3">
        <Text render={<span />} size="sm" color="subtle">Clickable overflow — tab to it</Text>
        <AvatarGroup>
          {team.slice(0, 4).map((person) => (
            <Avatar key={person.id} src={person.src} name={person.name} />
          ))}
          <AvatarGroup.Overflow count={1} onClick={() => alert('Show all 5 people')} />
        </AvatarGroup>
      </div>
    </div>
  ),
}

/**
 * Where a group actually goes: on a row that stands for a set of people, with a
 * count beside it doing the counting in words.
 *
 * Status dots are left off inside a group on purpose — at this overlap a dot
 * lands underneath the next circle, and availability is a per-person fact that a
 * stacked row is the wrong place to read.
 *
 * **Note `surface="card-primary"`.** The card is white and the page is not, so
 * without it the rings would be painted in the canvas color and read as gray
 * halos rather than as the gap they are. This story had exactly that bug until
 * the prop existed. Compare with `Surfaces` below.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-md flex-col gap-4 rounded-lg border border-surface-border bg-surface-background-primary p-4 shadow-low">
      <div className="flex items-baseline justify-between">
        <Text render={<span />} weight="semibold">Design systems</Text>
        <Text render={<span />} size="sm" color="subtle">{team.length} people</Text>
      </div>

      <AvatarGroup surface="card-primary">
        {team.slice(0, 4).map((person) => (
          <Avatar key={person.id} src={person.src} name={person.name} />
        ))}
        <AvatarGroup.Overflow count={team.length - 4} />
      </AvatarGroup>
    </div>
  ),
}

/**
 * The four surfaces, each group sitting on the one it names.
 *
 * The ring between overlapping avatars is not a color — it is a band of
 * whatever is behind the group, showing through. CSS has no way to ask what
 * that is, so `surface` tells it, and every row here is correct because the
 * prop and the background agree.
 *
 * **The bottom row is the same group with the prop left at its default**, on a
 * card. That is what the mismatch looks like: a gray outline drawn around each
 * circle instead of a gap between them. Worth seeing once, because it is subtle
 * enough in light mode to survive review — flip the toolbar to dark, where
 * `surface-canvas` and `surface-background-primary` are two different near-blacks,
 * and it is unmistakable.
 */
export const Surfaces: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      {surfaces.map((surface) => (
        <div
          key={surface}
          className={cn(
            'flex items-center justify-between gap-4 rounded-lg p-4',
            SURFACE_CLASS[surface],
          )}
        >
          <span className={cn('font-mono text-sm', SURFACE_LABEL_CLASS[surface])}>
            surface="{surface}"
          </span>
          <AvatarGroup surface={surface}>
            {team.slice(0, 4).map((person) => (
              <Avatar key={person.id} src={person.src} name={person.name} />
            ))}
            <AvatarGroup.Overflow count={team.length - 4} />
          </AvatarGroup>
        </div>
      ))}

      <div className="flex items-center justify-between gap-4 rounded-lg border border-feedback-danger-highlight bg-surface-background-primary p-4">
        <Text render={<span />} size="sm" color="subtle" mono>
          the default, on a card — wrong
        </Text>
        <AvatarGroup>
          {team.slice(0, 4).map((person) => (
            <Avatar key={person.id} src={person.src} name={person.name} />
          ))}
          <AvatarGroup.Overflow count={team.length - 4} />
        </AvatarGroup>
      </div>
    </div>
  ),
}

/**
 * The count is a circle for a short number and grows into a pill for a wider
 * one, as the Best practice says, so `99+` or `+128` fits instead of
 * overflowing the circle. The height never changes.
 */
export const OverflowPill: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      <AvatarGroup>
        <Avatar name="Ada Lovelace" />
        <AvatarGroup.Overflow count={3} />
      </AvatarGroup>
      <AvatarGroup>
        <Avatar name="Ada Lovelace" />
        <AvatarGroup.Overflow count={128} label="128 more" />
      </AvatarGroup>
      <AvatarGroup>
        <Avatar name="Ada Lovelace" />
        <AvatarGroup.Overflow count={2400}>999+</AvatarGroup.Overflow>
      </AvatarGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const box = (name: string) => canvas.getByRole('img', { name }).getBoundingClientRect()
    await expect(box('3 more').width).toBe(36)
    await expect(box('3 more').height).toBe(36)
    for (const name of ['128 more', '2400 more']) {
      await expect(box(name).width).toBeGreaterThan(36)
      await expect(box(name).height).toBe(36)
    }
    // The text sits inside the pill, not over its edge.
    const pill = canvas.getByRole('img', { name: '128 more' })
    const text = pill.firstElementChild as HTMLElement
    await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth)
  },
}
