import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Bell, ChartNoAxesColumn, CircleHelp, Folder, House, Inbox, Users } from 'lucide-react'

import { Avatar } from '../Avatar'
import { Badge } from '../Badge'
import { MobileNav } from './MobileNav'
import { NavItem } from './NavItem'
import { SideNav } from './SideNav'
import { Logo } from './story-logo'

/**
 * A phone frame that a `fixed` child actually stays inside.
 *
 * `transform-gpu` is load-bearing, not a performance hint: a `fixed` element
 * resolves against the nearest ancestor carrying a `transform`, so without one
 * the bar would span the whole Storybook canvas and the story would silently
 * stop being a phone mockup. The same transform is what makes the sheet's
 * backdrop scope to the frame once it is portalled here.
 */
function Phone({ label, children }: { label: string; children: (el: HTMLElement | null) => ReactNode }) {
  const [frame, setFrame] = useState<HTMLElement | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div className="flex flex-col gap-2">
      <code className="text-sm text-content-subtle">{label}</code>
      <div
        ref={(node) => {
          ref.current = node
          setFrame(node)
        }}
        className="relative h-[680px] w-[360px] transform-gpu overflow-hidden rounded-2xl border border-surface-border bg-surface-canvas"
        data-phone=""
      >
        {children(frame)}
      </div>
    </div>
  )
}

/**
 * The sheet slides in over `duration-medium`, and `findByRole` resolves on the
 * frame it is inserted — still carrying `data-starting-style`, translated a
 * screen's height out of view. The numbers are at the end of the slide, and
 * the settled position is the bottom of whatever it was portalled into: the
 * phone frame here, `window.innerHeight` where it goes to `<body>`. Drawer's
 * own stories wait the same way.
 */
async function settled(sheet: HTMLElement) {
  // The sheet is portalled into the frame, so the frame is an ancestor; the
  // `fixed` viewport resolves against its padding box, inside the 1px border.
  const frame = sheet.closest<HTMLElement>('[data-phone]')!
  const inside = () => {
    const r = frame.getBoundingClientRect()
    return {
      left: r.left + frame.clientLeft,
      width: frame.clientWidth,
      bottom: r.bottom - (r.height - frame.clientTop - frame.clientHeight),
    }
  }
  await waitFor(() => expect(sheet.getBoundingClientRect().bottom).toBe(inside().bottom))
  return inside()
}

const sections = (
  <>
    <SideNav.Section header="Workspace">
      <NavItem href="#home" startIcon={House} selected>
        Home
      </NavItem>
      <NavItem href="#inbox" startIcon={Inbox} end={<Badge>3</Badge>}>
        Inbox
      </NavItem>
      <NavItem href="#analytics" startIcon={ChartNoAxesColumn}>
        Analytics
      </NavItem>
    </SideNav.Section>
    <SideNav.Section header="Projects">
      <SideNav.Group label="Atlas" startIcon={Folder} defaultOpen>
        <NavItem href="#overview">Overview</NavItem>
        <NavItem href="#tasks">Tasks</NavItem>
      </SideNav.Group>
      <NavItem href="#team" startIcon={Users}>
        Team
      </NavItem>
    </SideNav.Section>
  </>
)

const utilities = (
  <>
    <NavItem startIcon={CircleHelp} aria-label="Help" />
    <NavItem startIcon={Bell} aria-label="Notifications" newIndicator />
    <NavItem
      href="#account"
      aria-label="Hi, Nathan!"
      start={<Avatar name="Nathan Sanders" size="x-small" status="online" surface="nav" />}
    />
  </>
)

/*
 * The phone navigation bar, and the sheet its trigger opens.
 *
 * This is the component `TopNav`'s record was waiting for: a responsive
 * collapse was left undone there because which breakpoint and what it collapses
 * into were questions the file had not answered. It has now, and the answer is
 * not a narrower `TopNav` — it is a different bar with a section trigger and a
 * sheet behind it.
 *
 * Its colors come from the **navigation theme** tier, so the **Nav** toolbar
 * moves it through all thirty-seven modes and only `canvas` follows light/dark.
 */
/**
 * **MobileNav**: the phone bar and its bottom sheet.
 *
 * Import it as the examples below do, `import { MobileNav } from 'yet-another-design-system'`. In
 * this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Nav`) instead, because the index imports every component. In
 * another project, install it with `npx shadcn@latest add @yads/nav` and import it from
 * `@/components/Nav`.
 *
 * `Logo` in the examples is a placeholder from the story file, not part of the library; pass your
 * own.
 *
 * **Do**
 *
 * - Name every bar. A nav is a landmark, an app with a rail usually has a second one in its header,
 *   and two unnamed landmarks of the same role cannot be told apart in a screen reader's list.
 * - Reach for Responsive Nav when the layout has to work on a phone. It swaps Top Navigation for
 *   Mobile Navigation at 768px in CSS, so nobody writes a breakpoint of their own. In an App Shell
 *   with a Side Navigation, give the shell a Mobile Navigation instead and it does the same swap.
 * - Keep a label on every item, collapsed or not. A 40px square with its text hidden has no
 *   accessible name at all; collapsed, the label becomes the tooltip so it is there for everybody.
 * - Group pages into sections with headers. Collapsed, a header becomes the rule that keeps the
 *   groups apart once their names are gone.
 * - Mark the page somebody is on as selected. That is what aria-current is for, and a rail without
 *   it makes you work out where you are from the content.
 * - Let the rail be resized from its seam when the app has room to give (`resizable`). The handle
 *   is the shell's gap, the range is 192 to 400, and a collapsed rail opens on the first pull
 *   rather than pretending 56 can be resized.
 *
 * **Don't**
 *
 * - Do not stack a Top Bar under a Top Navigation. Both are full-width strips, and the pair buys a
 *   second row of chrome and no information. A Top Bar belongs beside a Side Navigation.
 * - Do not build navigation out of Tabs or a Menu. A set of links is a nav of anchors with a
 *   different accessibility contract: no tablist, no roving focus, and aria-current rather than
 *   aria-selected.
 * - Do not narrow a Top Navigation to fit a phone. It keeps one shape on purpose — a responsive app
 *   swaps the component for Mobile Navigation rather than collapsing this one.
 * - Do not put an action in a nav item. A row goes somewhere; something that acts on the page is a
 *   Button, and something that opens or folds is a disclosure.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Nav/CLAUDE.md`.
 *
 * @summary the phone bar and its bottom sheet
 */
const meta = {
  title: 'Components/MobileNav',
  component: MobileNav,
  parameters: { layout: 'centered' },
  argTypes: {
    placement: { control: 'inline-radio', options: ['bottom', 'top'] },
    floating: { control: 'boolean' },
  },
  args: {
    'aria-label': 'Main',
    logo: <Logo />,
    section: 'Home',
    sectionIcon: House,
    utilities,
    placement: 'bottom',
    floating: true,
    children: sections,
  },
} satisfies Meta<typeof MobileNav>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The default: pinned to the bottom edge, 8px in on three sides, which is what
 * Figma's example frame draws with constraints. Press the pill to open the
 * sheet.
 */
export const Playground: Story = {
  render: (args) => (
    <Phone label="placement=&quot;bottom&quot;">
      {(frame) => <MobileNav {...args} container={frame} />}
    </Phone>
  ),
}

/**
 * Both placements, and the thing worth noticing: **the sheet comes from the
 * bottom either way**. Figma draws it bottom-anchored in both example frames,
 * and that is right — the sheet opens where the hand is, not where its trigger
 * is.
 */
export const Placements: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex gap-6">
      {/*
        Distinct names, not decoration: two `<nav>`s both called "Main" are one
        landmark twice over as far as `landmark-unique` is concerned, and this
        story failed on exactly that the first time it ran.
      */}
      <Phone label="placement=&quot;bottom&quot; · the default">
        {(frame) => (
          <MobileNav {...args} aria-label="Bottom placement" placement="bottom" container={frame} />
        )}
      </Phone>
      <Phone label="placement=&quot;top&quot;">
        {(frame) => (
          <MobileNav {...args} aria-label="Top placement" placement="top" container={frame} />
        )}
      </Phone>
    </div>
  ),
}

/**
 * `floating={false}` — Figma's `Floating=False`, which drops the drop shadow
 * and changes nothing else. The radius and the inset stay, exactly as on
 * `SideNav` and `TopNav`.
 */
export const Docked: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Phone label="floating={false}">
      {(frame) => <MobileNav {...args} floating={false} container={frame} />}
    </Phone>
  ),
}

/**
 * The two things the trigger and the sheet have to get right together.
 *
 * **Pick a row and the pill follows it.** `section` and `sectionIcon` are not
 * passed here at all — they are read from whichever `NavItem` carries
 * `selected`, so the pill cannot end up saying "Home" while Inbox is
 * highlighted. That is the failure a duplicated prop invites, and the reason
 * this is derived rather than declared.
 *
 * **Collapsing a group does not dismiss the sheet.** Press *Atlas* and it folds
 * in place. Both overlays used to close on any click inside, which meant a
 * parent section could not be collapsed at all — only dismissed. `aria-expanded`
 * is what separates a disclosure from a departure.
 */
export const LiveSelection: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [current, setCurrent] = useState('Home')
    const pages = [
      { label: 'Home', icon: House },
      { label: 'Inbox', icon: Inbox },
      { label: 'Analytics', icon: ChartNoAxesColumn },
    ]
    return (
      <Phone label="pick a row — the pill follows it">
        {(frame) => (
          <MobileNav
            {...args}
            container={frame}
            section={undefined}
            sectionIcon={undefined}
          >
            <SideNav.Section header="Workspace">
              {pages.map((p) => (
                <NavItem
                  key={p.label}
                  startIcon={p.icon}
                  selected={current === p.label}
                  onClick={() => setCurrent(p.label)}
                >
                  {p.label}
                </NavItem>
              ))}
            </SideNav.Section>
            <SideNav.Section header="Projects">
              <SideNav.Group label="Atlas" startIcon={Folder} defaultOpen>
                {['Overview', 'Tasks'].map((l) => (
                  <NavItem key={l} selected={current === l} onClick={() => setCurrent(l)}>
                    {l}
                  </NavItem>
                ))}
              </SideNav.Group>
              <NavItem
                startIcon={Users}
                selected={current === 'Team'}
                onClick={() => setCurrent('Team')}
              >
                Team
              </NavItem>
            </SideNav.Section>
          </MobileNav>
        )}
      </Phone>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: /Home/ }))
    const sheet = await within(canvasElement).findByRole('dialog')
    // Settle before clicking inside: a click into a still-sliding popup is
    // Drawer's focus-scroll trap, in test form.
    await settled(sheet)

    // Collapsing a group must fold it, not dismiss the sheet.
    const group = within(sheet).getByRole('button', { name: 'Atlas' })
    await userEvent.click(group)
    await expect(sheet).toBeVisible()
    await waitFor(() => expect(group).toHaveAttribute('aria-expanded', 'false'))

    // Picking a row does dismiss it, and the trigger takes that row's name.
    await userEvent.click(within(sheet).getByRole('button', { name: 'Inbox' }))
    await waitFor(() => expect(within(canvasElement).queryByRole('dialog')).toBeNull())
    await expect(await canvas.findByRole('button', { name: /Inbox/ })).toBeVisible()
  },
}

/**
 * The sheet, opened by the play function rather than by `defaultOpen`.
 *
 * A modal dialog `aria-hidden`s the rest of the page while it is open, so a
 * `defaultOpen` story would make every other story on this docs page inert —
 * which is why `Dialog` has none either. Opening it with a click gets the same
 * coverage, and the a11y addon runs after the play function, so axe still sees
 * a real open sheet.
 *
 * Note that the sheet covers the bar in the bottom placement. Figma draws that
 * too; the trigger is not visible while the sheet it opened is standing over
 * it.
 */
export const SheetOpen: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Phone label="the sheet, open">
      {(frame) => <MobileNav {...args} container={frame} />}
    </Phone>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: /Home/ }))

    // Portalled — into the phone frame here rather than <body>, but either way
    // it is not where the trigger is.
    const sheet = await within(canvasElement).findByRole('dialog')
    const box = await settled(sheet)

    // A Drawer's bottom sheet: flush with the frame's bottom and both sides,
    // and it swipes down. The same numbers the Drawer's `Phone` story reads.
    const rect = sheet.getBoundingClientRect()
    await expect(rect.left).toBe(box.left)
    await expect(rect.width).toBe(box.width)
    await expect(sheet).toHaveAttribute('data-swipe-direction', 'down')
    await expect(getComputedStyle(sheet).borderTopLeftRadius).toBe('12px')
    // The nav tier, borderless — Figma binds no stroke on the popover.
    await expect(getComputedStyle(sheet).borderTopWidth).toBe('0px')

    // Named by the bar's own aria-label. Figma draws no title in the sheet, so
    // there is no `Dialog.Title` to name it from.
    await expect(sheet).toHaveAccessibleName('Main')

    // The sections are inside it, with the same rows the rail would show.
    // "Inbox 3", not "Inbox": the Badge in the row's end slot is part of its
    // accessible name, which is correct — the count is information, not
    // decoration — and worth pinning here rather than matching loosely.
    await expect(within(sheet).getByRole('link', { name: 'Inbox 3' })).toBeVisible()
    await expect(within(sheet).getByText('Workspace')).toBeVisible()

    // A modal puts you inside it, unlike a popover.
    await waitFor(() => expect(sheet.contains(document.activeElement)).toBe(true))

    // Escape closes it, and focus goes back to the pill.
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(canvasElement).queryByRole('dialog')).toBeNull())
    await expect(document.activeElement).toBe(canvas.getByRole('button', { name: /Home/ }))
  },
}
