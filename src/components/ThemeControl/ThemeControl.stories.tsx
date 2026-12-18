import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { ThemeControl, type Theme } from './ThemeControl'
import { Text } from '../Text'

/*
 * The button that switches between the light and dark themes.
 *
 * It reports the intent and stops — no `classList.toggle`, no `localStorage`.
 * The theme usually has to survive a reload and sync with a user setting, and
 * those are the application's decisions. See `Wired` for the three lines.
 */
/**
 * **ThemeControl**: the light/dark switch.
 *
 * Import it as the examples below do, `import { ThemeControl } from 'yet-another-design-system'`.
 * In this repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`.
 * Inside `src/`, import from the folder (`../ThemeControl`) instead, because the index imports
 * every component. In another project, install it with `npx shadcn@latest add @yads/theme-control`
 * and import it from `@/components/ThemeControl`.
 *
 * **Do**
 *
 * - Wire it up. Out of the box it changes its own icon and nothing else, and the three lines that
 *   add the class and remember the choice belong where the rest of the app's state lives.
 * - Put it where the app-level controls already are — a side rail's utilities, or a top bar's
 *   actions.
 * - Trust the direction. The icon is the theme you would get rather than the one you are in, and
 *   the accessible name says so out loud so nobody has to infer it from a glyph.
 *
 * **Don't**
 *
 * - Do not expect it to change the theme by itself. It never touches the document — no class
 *   toggle, no storage, no media listener — because the application owns all three.
 * - Do not add a system option here. Three states are a Segmented Control or a Select, not one
 *   button.
 * - Do not reach for a Switch, and do not add aria-pressed. Neither theme is on, so both would
 *   announce an off state that does not exist.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/ThemeControl/CLAUDE.md`.
 *
 * @summary the light/dark switch
 */
const meta = {
  title: 'Components/ThemeControl',
  component: ThemeControl,
  argTypes: {
    theme: { control: 'inline-radio', options: ['light', 'dark'] },
  },
  args: {
    defaultTheme: 'light',
  },
} satisfies Meta<typeof ThemeControl>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Uncontrolled: it flips its own icon and tells you what it switched to. The
 * page does not change, because the component does not touch it.
 */
export const Playground: Story = {}

/**
 * Both variants side by side. The icon is the theme you would *get*, not the
 * one you are in — a moon while the page is light. The accessible name says so
 * rather than leaving it to be inferred: "Switch to dark theme".
 */
export const BothThemes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-2">
        <ThemeControl theme="light" />
        <code className="text-sm text-content-subtle">theme=&quot;light&quot;</code>
      </div>
      <div className="flex items-center gap-2">
        <ThemeControl theme="dark" />
        <code className="text-sm text-content-subtle">theme=&quot;dark&quot;</code>
      </div>
    </div>
  ),
}

/**
 * Controlled, and actually wired to the document — which is the whole of what
 * an application has to add.
 *
 * It fights Storybook's own **Theme** toolbar, because both are writing the
 * same class on the same element. That is not a bug in either one; it is what
 * two owners of one piece of state looks like, and the reason this component
 * does not claim to be one of them.
 */
export const Wired: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [theme, setTheme] = useState<Theme>('light')
    return (
      <div className="flex items-center gap-3">
        <ThemeControl
          theme={theme}
          onThemeChange={(next) => {
            setTheme(next)
            document.documentElement.classList.toggle('dark', next === 'dark')
          }}
        />
        <Text color="subtle">
          The page is {theme}. Press it and the canvas behind this story changes with it.
        </Text>
      </div>
    )
  },
}
