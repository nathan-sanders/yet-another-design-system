import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { Slider } from './Slider'
import { Heading, Text } from '../Text'

/**
 * **Slider**: an approximate number.
 *
 * Import it as the examples below do, `import { Slider } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Slider`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/slider` and import it from
 * `@/components/Slider`.
 *
 * **Do**
 *
 * - Reach for it when the number is approximate: a volume, an opacity, a price filter.
 * - Give it a label, or an aria-label. An unnamed slider will not compile, and a range would
 *   otherwise carry two unnamed thumbs.
 * - Pass an array value when two ends are being picked. The range follows from the value rather
 *   than from a prop.
 *
 * **Don't**
 *
 * - Do not use a slider for a number somebody has to be exact about. Pair it with an input, or use
 *   the input alone.
 * - Do not put the chosen value in the bounds labels. They label where the track starts and ends.
 * - Do not use a slider for a handful of steps. That is a Segmented Control or a Radio Group.
 *
 * Why each rule holds, and the decisions behind the props, are in
 * `src/components/Slider/CLAUDE.md`.
 *
 * @summary an approximate number
 */
const meta = {
  title: 'Components/Slider',
  component: Slider,
  decorators: [
    (Story) => (
      <div className="max-w-96">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: { control: 'text' },
    description: { control: 'text' },
    bounds: { control: 'boolean' },
    numberInput: { control: 'boolean' },
    valueTooltip: { control: 'boolean' },
    disabled: { control: 'boolean' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
  },
  // `valueTooltip` is deliberately not an arg. Its default is *derived* from
  // `numberInput` — a field already showing the value means no tooltip repeating
  // it — and pinning it here would set every story to the same answer and hide
  // the derivation. The control is still there to turn it on.
  args: {
    label: 'Volume',
    defaultValue: 40,
    bounds: true,
    numberInput: true,
    disabled: false,
  },
} satisfies Meta<typeof Slider>

export default meta

/**
 * `StoryObj<typeof Slider>` rather than the `StoryObj<typeof meta>` every other
 * story file here uses, and not by preference. `SliderProps` is a union — `label`
 * or `aria-label`, one of them required — and Storybook works out which args a
 * story still owes by running `Omit` over the component's props. `Omit` does not
 * distribute across a union: it collapses to the keys the branches share, so the
 * inference either demands `args` on every story or reduces them to `never`.
 * Naming the component directly skips that step. Button has the same shape of
 * union and does not hit this, because its discriminator (`children`) is a prop
 * Storybook is already tracking as an arg.
 */
type Story = StoryObj<typeof Slider>

/**
 * Uncontrolled, with controls — use the Theme switch in the toolbar for dark
 * mode. Nothing here carries a `dark:` class: the fill is `Input/Selected`, which
 * is stone-800 in light and stone-100 in dark, so the track inverts itself.
 *
 * Three things to try. **Drag the handle** and watch it grow, 16px to 20px, which
 * is what Figma draws (node `40004155:14467`) and what Switch's knob also does.
 * **Press anywhere on the track** — the handle comes to you, because the hit area
 * is the whole 24px control rather than the handle. **Press Tab, then the arrow
 * keys**: Shift or Page Up/Down moves by the large step of 10, and Home and End
 * jump to the bounds.
 *
 * The focus ring is the library's one ring, and it arrives here by a slightly
 * different door: focus actually lands on a hidden `<input type="range">` *inside*
 * the handle, so this is `focusRingWithin` — the same export the card around a
 * Checkbox uses.
 *
 * The 56px field at the trailing edge is Figma's, and it is on by default because
 * the file's boolean is. **Type in it and the handle moves; drag the handle and
 * the number follows** — one value, two controls. Turn it off with
 * `numberInput={false}` and the value tooltip comes back on its own.
 */
export const Playground: Story = {}

/**
 * Figma's `Type` axis, and **it is not a prop.** Pass a number and you get one
 * handle; pass an array and you get one per value. The component counts them.
 *
 * Drag the two range handles into each other. They push rather than swap, which
 * is Base UI's default and the right one for a price filter: the lower bound
 * staying the lower bound is the whole point of the control.
 */
export const Types: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider {...args} label="Default" defaultValue={40} />
      <Slider
        {...args}
        label="Range"
        defaultValue={[20, 80]}
        thumbLabels={['Minimum', 'Maximum']}
      />
    </div>
  ),
}

/**
 * Figma's `Label` frame — its `Label` and `Sub Label` booleans, 8px above the row.
 * The two stack with no gap between them: 24px of line-height then 20.
 *
 * **The sub-label is part of the accessible name, not a description**, because it
 * sits inside Base UI's `Slider.Label` — which is Figma's structure, and what
 * Checkbox, Radio and Switch already do with their own `description`. It is also
 * the only option left here: `aria-describedby` on a thumb is already taken by the
 * value tooltip, and a second one would overwrite it. So keep a sub-label short
 * enough to be read out as part of the control's name.
 *
 * Both of these arrived in Figma *after* the component was built. The label was
 * Astryx's addition to a Figma component that was only the row, which makes it the
 * fourth thing in this library to go code-first and get synced back — after
 * Divider's `emphasis`, SegmentedControl's `layout` and Badge's four hues.
 */
export const Label: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider {...args} label="Volume" />
      <Slider
        {...args}
        label="Compression"
        description="Higher values make quiet passages louder."
      />
      <Slider
        {...args}
        label="Playback range"
        description="Trims the clip to the part you want to keep."
        defaultValue={[20, 80]}
        thumbLabels={['Start', 'End']}
      />
    </div>
  ),
}

/**
 * Figma's `minValue` / `maxValue` booleans, and their `minValueText` /
 * `maxValueText` overrides.
 *
 * **The bounds are in `font-mono`**, which is the file's choice and worth keeping:
 * a monospaced digit means the label does not change width as the number does, so
 * the track cannot shift under your cursor mid-drag. They label the *bounds*, not
 * the value — the value lives in the tooltip.
 */
export const Bounds: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider {...args} label="Bounds from min and max" />
      <Slider {...args} label="Overridden" minLabel="Quiet" maxLabel="Loud" />
      <Slider {...args} label="No bounds" bounds={false} />
    </div>
  ),
}

/**
 * Figma's `Min Number Input` and `Max Number Input` — the 56x32 fields the
 * component was built without, and the reason its own advice used to stop at
 * "pair it with an input" without saying how.
 *
 * **They collapse to one prop**, the way `Min Value` and `Max Value` already do
 * in `bounds`, and the count comes from the value like everything else here: one
 * handle gets one field at the trailing edge, a range gets one at each end. Note
 * where the leading one sits — *outside* the bounds label, which is Figma's order
 * and the one thing about the row that is not obvious. The file itself does not
 * treat the two booleans as a pair: `Type=Default` has no leading field to switch
 * on at all.
 *
 * The field is `NumberInput` with `steppers={false}`, which is Input's own box at
 * exactly the height Figma draws — no new chrome, which is why this waited for
 * those two components rather than being invented here. It also means the number
 * behavior comes free: **type past a bound and it clamps on blur, and the arrow
 * keys step it.**
 *
 * **Dragging pushes, typing clamps** — the one deliberate divergence, on the range
 * below. Drag the handles into each other and they shove; type `90` into the
 * leading field and it stops at the trailing one's 80 instead of dragging it
 * along. A typed number that silently moves the *other* field is a bad surprise
 * in a way a shoved handle is not.
 */
export const NumberInputs: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider {...args} label="One handle, one field" defaultValue={40} />
      <Slider
        {...args}
        label="A range, one at each end"
        defaultValue={[20, 80]}
        thumbLabels={['Minimum', 'Maximum']}
      />
      <Slider {...args} label="No fields" numberInput={false} />
      <Slider {...args} label="Fields without bounds labels" bounds={false} />
    </div>
  ),
}

/**
 * Figma's hidden `Marks` layer, and Astryx's marks.
 *
 * **A tick paints behind the track**, so all you see of it is the 2px poking out
 * above and below. That is deliberate: the Marks frame is z-1 under Figma's
 * filled and empty segments, and the tick uses the same `Surface/Border` token as
 * the unfilled track.
 *
 * Marks are explicit rather than a boolean, so they need not be evenly spaced —
 * Figma's `justify-between` only works because its five are. A bare number
 * labels itself; `{ value }` with no label is a tick on its own.
 *
 * **Marks and bounds are alternatives in practice.** Turn both on and the scale's
 * first and last labels sit next to the bounds labels saying the same thing, so
 * these have `bounds={false}`.
 */
export const Marks: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider
        {...args}
        label="Figma's five"
        bounds={false}
        marks={[0, 25, 50, 75, 100]}
        step={25}
      />
      <Slider
        {...args}
        label="Unevenly spaced"
        bounds={false}
        defaultValue={30}
        marks={[0, 10, 30, 60, 100]}
      />
      <Slider
        {...args}
        label="Ticks with no labels"
        bounds={false}
        marks={[{ value: 0 }, { value: 25 }, { value: 50 }, { value: 75 }, { value: 100 }]}
      />
    </div>
  ),
}

/**
 * Astryx's first rule for this component: format the value with its unit, so it
 * reads "60%" rather than "60". `format` and `locale` go straight to Base UI,
 * which uses them for the tooltip, for `aria-valuetext`, **and** — through the
 * same formatter — for the bounds and tick labels, so a slider cannot end up
 * reading "60%" between a bare 0 and 100.
 */
export const Formatted: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider
        {...args}
        label="Opacity"
        defaultValue={0.6}
        min={0}
        max={1}
        step={0.01}
        format={{ style: 'percent' }}
      />
      <Slider
        {...args}
        label="Budget"
        defaultValue={[250, 750]}
        min={0}
        max={1000}
        step={50}
        format={{ style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }}
        thumbLabels={['Lowest price', 'Highest price']}
      />
    </div>
  ),
}

/**
 * The value in a Tooltip above the handle — a composition of the existing
 * component, not a second popup implementation. Figma's handle draws it in its
 * Hover state (node `40004155:14470`), so it is on by default.
 *
 * It reads the live value out of the slider's own context rather than holding
 * state, which is why an uncontrolled slider still gets an accurate tooltip. The
 * description also reaches the right element: Base UI's `Thumb` hoists
 * `aria-describedby` onto its hidden input, and the input is what takes focus.
 *
 * **Its default is derived, and this is the story that shows what from.** A
 * number input already puts the value on screen, so a tooltip repeating it under
 * the cursor is the same number twice — `valueTooltip` defaults to
 * `!numberInput`. Pass it explicitly to have both, which is what the third one
 * here does, or neither.
 */
export const ValueTooltip: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider {...args} label="No field, so the tooltip" numberInput={false} />
      <Slider {...args} label="A field, so no tooltip" />
      <Slider {...args} label="Both, asked for" valueTooltip />
    </div>
  ),
}

/**
 * Figma's `State` axis. Hover and focus belong to the browser, so the only state
 * the file draws here is Disabled — as `opacity/opacity-40` over the whole
 * component, which is the library's idiom and what this was already built as
 * before the file had the state at all. Note *where* it lives: on the Slider, not
 * on `_Slider Handle`, which still has only Default | Hover | Focus. One fade over
 * everything, rather than a disabled token per part.
 *
 * Note what the fade costs: a disabled slider swallows hover, so it cannot explain
 * itself with a Tooltip — Astryx warns about exactly this. Put the reason next to
 * the control. It also drops the bounds labels to 2.33:1, which is why the root
 * carries `aria-disabled`: WCAG exempts inactive components, and that attribute is
 * how axe is told so.
 *
 * There is no `invalid` here, unlike Checkbox, Radio and Switch. Base UI only
 * publishes `data-invalid` for a control inside a `Field`, and Figma's Slider has
 * no invalid state to mirror, so it belongs with that PR.
 */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider {...args} label="Default" />
      <Slider {...args} label="Disabled" disabled />
      <Slider {...args} label="Disabled range" defaultValue={[20, 80]} disabled />
    </div>
  ),
  // The root fades once; the number fields' own box fade must stay cancelled,
  // or they sit at 16%. Silent if `box`'s disabled selector moves without
  // `numberField` following it, so it is measured.
  play: async ({ canvasElement }) => {
    const fields = canvasElement.querySelectorAll('[class*="has-[input:disabled]:opacity-100"]')
    await expect(fields.length).toBe(3)
    for (const field of fields) await expect(getComputedStyle(field).opacity).toBe('1')
  },
}

/**
 * No visible label. The props are a union, so this form **requires**
 * `aria-label` — a slider with neither will not compile. Astryx's rule is to
 * always provide a label even when it is invisible, and Base UI forwards this one
 * onto the hidden input, which is the element a screen reader reads.
 *
 * A range wants one name per handle: `thumbLabels`. Left off, Base UI's
 * `aria-valuetext` still says "start range" and "end range", which is a floor
 * rather than a finish.
 */
export const Unlabeled: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Slider {...args} label={undefined} aria-label="Volume" />
      <Slider
        {...args}
        label={undefined}
        aria-label="Price range"
        defaultValue={[20, 80]}
        thumbLabels={['Minimum price', 'Maximum price']}
      />
    </div>
  ),
}

/**
 * Controlled, and reading the value back out. `onValueChange` fires as you drag
 * **and as you type in the number field**; `onValueCommitted` fires once you let
 * go of the handle, or once the field commits on blur or Enter — which is the one
 * to send to a server. Watch the readout below take both.
 *
 * The component is controlled internally either way now, because two controls
 * write one value and a field cannot show a number Base UI is keeping to itself.
 * A caller who passes `value` simply replaces the mirror.
 */
export const Controlled: Story = {
  parameters: { controls: { disable: true } },
  render: function ControlledStory(args) {
    const [value, setValue] = useState(40)

    return (
      <div className="flex flex-col gap-3">
        <Slider
          {...args}
          label="Brightness"
          value={value}
          onValueChange={(next) => setValue(next as number)}
        />
        <Text size="sm" color="subtle" mono>value: {value}</Text>
      </div>
    )
  },
}

/**
 * In context — an audio panel, which is where most sliders live.
 *
 * Worth reading against SegmentedControl's own panel: a segmented control picks
 * one of a few named options, a slider explores a continuous range. Astryx puts
 * that boundary in terms of the step — if a slider only has a handful of
 * positions, it should have been radios or a segmented control instead.
 */
export const InContext: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-col gap-6 rounded-lg border border-surface-border bg-surface-background-primary p-6">
      <Heading level={2} size="lg">Output</Heading>
      <Slider
        {...args}
        label="Master volume"
        defaultValue={0.7}
        min={0}
        max={1}
        step={0.01}
        format={{ style: 'percent' }}
      />
      <Slider {...args} label="Balance" defaultValue={0} min={-50} max={50} />
      <Slider
        {...args}
        label="Playback range"
        defaultValue={[10, 90]}
        thumbLabels={['Start', 'End']}
      />
    </div>
  ),
}
