import {
  Copy,
  Maximize,
  Moon,
  Palette,
  RotateCcw,
  Shuffle,
  Square,
  SquareRoundCorner,
  Sun,
  Type,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { Button } from '../../src/components/Button'
import { ClickableCard } from '../../src/components/Card'
import { Icon } from '../../src/components/Icon'
import { Menu } from '../../src/components/Menu'
import { Panel } from '../../src/components/Panel'
import { Text } from '../../src/components/Text'
import {
  DEFAULTS,
  FONTS,
  NAV_THEMES,
  NEUTRALS,
  PAGES,
  PRIMARIES,
  RADII,
  shuffle,
  title,
  type PageStyle,
} from './options'
import { themeCss, useCustomize } from './state'

type Theme = 'light' | 'dark'

/**
 * The Customize panel, from the `Panel` in the Customize frame
 * (`40006666:53299`): a 384-wide shell Panel titled "Customize theme" holding
 * one Clickable Card per option, each showing its current value, then Copy,
 * Shuffle and Reset.
 *
 * Figma draws every option closed. Picking was settled with Nathan on
 * 2026-12-17: a card opens a menu under it listing every value, the current
 * one checked.
 */
export function CustomizePanel({
  theme,
  setTheme,
}: {
  theme: Theme
  setTheme: (theme: Theme) => void
}) {
  const { settings, set, replace, panelOpen, setPanelOpen } = useCustomize()
  const font = FONTS.find((f) => f.key === settings.font) ?? FONTS[0]
  const copy = useCopy()

  return (
    <Panel aria-label="Customize theme" open={panelOpen} onOpenChange={setPanelOpen}>
      <Panel.Header icon={Palette}>Customize theme</Panel.Header>
      <Panel.Body className="flex flex-col gap-3">
        <Option
          label="Font"
          value={font.label}
          visual={<Icon icon={Type} size="large" />}
          current={settings.font}
          onPick={(key) => set({ font: key as typeof settings.font })}
          choices={FONTS.map((f) => ({ value: f.key, label: f.label }))}
        />
        <Option
          label="UI"
          value={title(theme)}
          visual={<Icon icon={theme === 'dark' ? Moon : Sun} size="large" />}
          current={theme}
          onPick={(value) => setTheme(value === 'dark' ? 'dark' : 'light')}
          choices={[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
        />
        <Option
          label="Base"
          value={title(settings.neutral)}
          visual={<NeutralSwatch neutral={settings.neutral} />}
          current={settings.neutral}
          onPick={(neutral) => set({ neutral })}
          choices={NEUTRALS.map((n) => ({
            value: n,
            label: title(n),
            visual: <NeutralSwatch neutral={n} size="small" />,
          }))}
        />
        <Option
          label="Primary"
          value={title(settings.primary)}
          visual={<PrimarySwatch primary={settings.primary} />}
          current={settings.primary}
          onPick={(primary) => set({ primary })}
          choices={PRIMARIES.map((p) => ({
            value: p,
            label: title(p),
            visual: <PrimarySwatch primary={p} size="small" />,
          }))}
        />
        <Option
          label="Navigation"
          value={`${title(settings.nav)} / ${settings.navFloating ? 'Floating' : 'Not floating'}`}
          // Navigation modes are `:root` selectors, so only the live one can
          // paint: this swatch reads it off `<html>`, and the menu's rows are
          // names alone.
          visual={<NavSwatch />}
          current={settings.nav}
          onPick={(nav) => set({ nav })}
          choices={NAV_THEMES.map((n) => ({ value: n, label: title(n) }))}
          extra={
            <Menu.Group label="Rail">
              <Menu.CheckboxItem
                checked={settings.navFloating}
                onCheckedChange={(navFloating) => set({ navFloating })}
              >
                Floating
              </Menu.CheckboxItem>
            </Menu.Group>
          }
        />
        <Option
          label="Radius"
          value={title(settings.radius)}
          visual={<Icon icon={SquareRoundCorner} size="large" />}
          current={settings.radius}
          onPick={(radius) => set({ radius })}
          choices={RADII.map((r) => ({ value: r, label: title(r) }))}
        />
        <Option
          label="App frame"
          value={settings.frame ? 'True' : 'False'}
          visual={<Icon icon={Maximize} size="large" />}
          current={String(settings.frame)}
          onPick={(value) => set({ frame: value === 'true' })}
          choices={[
            { value: 'true', label: 'True' },
            { value: 'false', label: 'False' },
          ]}
        />
        <Option
          label="Page"
          value={title(settings.page)}
          visual={<Icon icon={Square} size="large" />}
          current={settings.page}
          onPick={(page) => set({ page: page as PageStyle })}
          choices={PAGES.map((p) => ({ value: p, label: title(p) }))}
        />

        <div className="mt-auto flex flex-col gap-2 pt-4">
          <Button
            startIcon={Copy}
            className="w-full"
            onClick={() => void themeCss(settings, theme === 'dark').then(copy)}
          >
            {copy.done ? 'Copied' : 'Copy theme.css'}
          </Button>
          <div className="flex gap-2">
            <Button
              appearance="secondary"
              startIcon={Shuffle}
              className="flex-1"
              onClick={() => replace(shuffle())}
            >
              Shuffle
            </Button>
            <Button
              appearance="secondary"
              startIcon={RotateCcw}
              className="flex-1"
              onClick={() => {
                replace(DEFAULTS)
                setTheme('light')
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </Panel.Body>
    </Panel>
  )
}

/** Copies text and says so on the button for a moment. */
export function useCopy() {
  const [done, setDone] = useState(false)
  const copy = (text: string) => {
    void navigator.clipboard?.writeText(text).then(() => {
      setDone(true)
      window.setTimeout(() => setDone(false), 1600)
    })
  }
  return Object.assign(copy, { done })
}

interface Choice {
  value: string
  label: string
  visual?: ReactNode
}

/**
 * One option: Figma's Clickable Card (label over value, a 20px visual at the
 * end) as the trigger of a menu listing every value.
 */
function Option({
  label,
  value,
  visual,
  current,
  choices,
  onPick,
  extra,
}: {
  label: string
  value: string
  visual: ReactNode
  current: string
  choices: readonly Choice[]
  onPick: (value: string) => void
  extra?: ReactNode
}) {
  return (
    <Menu>
      <Menu.Trigger
        render={
          <ClickableCard padding={3} aria-label={`${label}: ${value}`}>
            <span className="flex items-center gap-3 px-2">
              <span className="flex min-w-0 flex-1 flex-col items-start">
                <Text render={<span />} size="sm" color="subtle">
                  {label}
                </Text>
                <Text render={<span />} weight="bold" className="truncate">
                  {value}
                </Text>
              </span>
              <span className="flex size-5 shrink-0 items-center justify-center">{visual}</span>
            </span>
          </ClickableCard>
        }
      />
      <Menu.Popup align="end" className="max-h-96 w-(--anchor-width) overflow-y-auto">
        <Menu.Group label={label}>
          <Menu.RadioGroup value={current} onValueChange={(next) => onPick(String(next))}>
            {choices.map((choice) => (
              <Menu.RadioItem key={choice.value} value={choice.value} closeOnClick>
                <span className="flex items-center gap-2">
                  {choice.visual}
                  {choice.label}
                </span>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Group>
        {extra}
      </Menu.Popup>
    </Menu>
  )
}

type SwatchSize = 'small' | 'default'

/** A neutral ramp's dot: the ramp scoped to the dot, painted with its secondary action. */
function NeutralSwatch({ neutral, size = 'default' }: { neutral: string; size?: SwatchSize }) {
  return (
    <span
      aria-hidden
      data-neutral={neutral}
      className={swatch(size, 'bg-action-secondary-background ring-action-secondary-border')}
    />
  )
}

/** A primary mode's dot: the mode scoped to the dot, painted with the primary action. */
function PrimarySwatch({ primary, size = 'default' }: { primary: string; size?: SwatchSize }) {
  return (
    <span
      aria-hidden
      data-primary-theme={primary}
      className={swatch(size, 'bg-action-primary-background ring-action-primary-border')}
    />
  )
}

/** The live navigation mode's background, read off `<html>`. */
function NavSwatch() {
  return <span aria-hidden className={swatch('default', 'bg-nav-background ring-surface-border')} />
}

function swatch(size: SwatchSize, paint: string) {
  return `${size === 'small' ? 'size-3' : 'size-4.5'} shrink-0 rounded-full ring-1 ring-inset ${paint}`
}
