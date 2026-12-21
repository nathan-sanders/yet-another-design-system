import type { ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { ChevronDown, Search } from 'lucide-react'

import { Kbd } from './Kbd'
import { parseKeys } from './keys'
import { Button } from '../Button'
import { Menu } from '../Menu'
import { Tooltip } from '../Tooltip'
import { Text } from '../Text'

/**
 * A card, for the stories that want to show a Kbd sitting on one. The fill is
 * translucent, so it reads on the bare canvas too — the scale stories are left
 * out there on purpose, as the check that it does.
 */
function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-surface-border bg-surface-background-primary p-4">
      {children}
    </div>
  )
}

/** The tokens the key table knows, in the order they are worth reading. */
const tokens = [
  'mod',
  'ctrl',
  'alt',
  'shift',
  'enter',
  'backspace',
  'delete',
  'escape',
  'tab',
  'space',
  'up',
  'down',
  'left',
  'right',
  'home',
  'end',
  'pageup',
  'pagedown',
] as const

/**
 * **Kbd**: a keyboard shortcut.
 *
 * Import it as the examples below do, `import { Kbd } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Kbd`) instead, because the index imports every component. In
 * another project, install it with `npx shadcn@latest add @yads/kbd` and import it from
 * `@/components/Kbd`.
 *
 * **Do**
 *
 * - Write the shortcut as one keys string. It splits on the plus and draws one key per keystroke.
 * - Reach for mod rather than cmd or ctrl. One call site, and it resolves to the right glyph on
 *   each platform.
 * - Put it in a menu row's end slot when that row has a shortcut. That is what the slot is for.
 *
 * **Don't**
 *
 * - Do not use Kbd for code, a file path or a value. It is set in the body face on purpose, because
 *   a shortcut is not code.
 * - Do not spell out a modifier the glyph already says. The group is announced as one name, so the
 *   glyphs never get read out.
 * - Do not let a shortcut hint be the only way to discover an action.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Kbd/CLAUDE.md`.
 *
 * @summary a keyboard shortcut
 */
const meta = {
  title: 'Components/Kbd',
  component: Kbd,
  argTypes: {
    keys: { control: 'text' },
    label: { control: 'text' },
  },
  args: {
    keys: 'mod+k',
  },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

/**
 * One shortcut with controls. Type any `+`-separated string into `keys` — a
 * token the table does not know is drawn as typed, so `mod+F5` works.
 */
export const Playground: Story = {}

/**
 * Every token the parser knows, with the glyph it draws and the name a screen
 * reader speaks. `mod` is the one to reach for in real code: it draws ⌘ on
 * Apple platforms and ⌃ everywhere else, so one call site is right on both.
 * The rest of the table is a superset of Astryx's — `space` and `delete` fall
 * through their parser and arrive shouted as `SPACE` and `DELETE`.
 */
export const Keys: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <table className="border-separate border-spacing-x-6 border-spacing-y-3">
      <thead>
        <tr>
          <th className="text-left text-sm font-normal text-content-subtle">Token</th>
          <th className="text-left text-sm font-normal text-content-subtle">Key</th>
          <th className="text-left text-sm font-normal text-content-subtle">Announced as</th>
        </tr>
      </thead>
      <tbody>
        {tokens.map((token) => (
          <tr key={token}>
            <td className="font-mono text-sm text-content-subtle">{token}</td>
            <td>
              <Kbd keys={token} />
            </td>
            <td className="text-sm text-content-subtle">
              {parseKeys(token, true)
                .map((k) => k.label)
                .join(' + ')}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

/**
 * Modifiers combine by joining tokens with `+`. Each keystroke gets its own
 * key, 4px apart — Figma's `Kbd Group` — and the whole group is announced as a
 * single label, "Command + Shift + P", rather than three separate glyphs.
 */
export const Combinations: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Kbd keys="mod+k" />
      <Kbd keys="mod+shift+p" />
      <Kbd keys="shift+enter" />
      <Kbd keys="ctrl+alt+delete" />
      <Kbd keys="alt+tab" />
      <Kbd keys="mod+shift+z" />
    </div>
  ),
}

/**
 * The three places a shortcut actually shows up: inline in a sentence, inside a
 * tooltip on the control it belongs to, and in a menu row's `endSlot` — Figma's
 * `End Slot`, which the file draws holding exactly this.
 *
 * The menu is last because its popup is portalled and drops downward; putting
 * it above the others would land it on top of them.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-md flex-col gap-6">
      <Card>
        <Text >
          Press <Kbd keys="mod+k" /> to open the command palette, or <Kbd keys="escape" /> to close
          it. Navigate with <Kbd keys="up" /> and <Kbd keys="down" />, then press{' '}
          <Kbd keys="enter" /> to select.
        </Text>
      </Card>

      <Card>
        <Tooltip
          label={
            <span className="flex items-center gap-2">
              Search <Kbd keys="mod+k" />
            </span>
          }
        >
          <Button startIcon={Search} aria-label="Search" />
        </Tooltip>
      </Card>

      <Menu.Root open>
        {/* self-start: Menu.Root renders no element, so the Button is the
            column's flex item and would otherwise stretch to its width. */}
        <Menu.Trigger
          render={
            <Button className="self-start" endIcon={ChevronDown}>
              Edit
            </Button>
          }
        />
        <Menu.Popup className="min-w-56">
          <Menu.Group>
            <Menu.Item endSlot={<Kbd keys="mod+x" />}>Cut</Menu.Item>
            <Menu.Item endSlot={<Kbd keys="mod+c" />}>Copy</Menu.Item>
            <Menu.Item endSlot={<Kbd keys="mod+v" />}>Paste</Menu.Item>
            <Menu.Item endSlot={<Kbd keys="mod+z" />}>Undo</Menu.Item>
            <Menu.Item endSlot={<Kbd keys="mod+shift+z" />}>Redo</Menu.Item>
          </Menu.Group>
        </Menu.Popup>
      </Menu.Root>
    </div>
  ),
}

/**
 * The plus key. `+` separates keys, so a plus *key* is the `+` where a key
 * should be: `ctrl++` is Control then Plus, `+` alone is Plus, and
 * `ctrl+++a` is Control, Plus, A. Zoom in is the shortcut that needs it.
 */
export const PlusKey: Story = {
  args: { keys: 'ctrl++' },
  play: async () => {
    const labels = (keys: string) => parseKeys(keys, false).map((key) => key.label)
    await expect(labels('ctrl++')).toEqual(['Control', 'Plus'])
    await expect(labels('+')).toEqual(['Plus'])
    await expect(labels('ctrl+++a')).toEqual(['Control', 'Plus', 'A'])
    await expect(labels('ctrl + +')).toEqual(['Control', 'Plus'])
    await expect(labels('mod+shift+k')).toEqual(['Control', 'Shift', 'K'])
  },
}
