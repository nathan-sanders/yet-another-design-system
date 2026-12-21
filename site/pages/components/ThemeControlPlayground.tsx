import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { ThemeControl } from '../../../src/components/ThemeControl'
import {
  ChoiceControl,
  Playground,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  DEFAULTS,
  NONE,
  THEMES,
  THEME_CHOICES,
  themeControlCode,
  type Values,
} from './themeControlCode'

/**
 * The Properties tab: a live ThemeControl, the code for it, and a control per
 * prop. Like the component, it never touches the page's theme: pressing it
 * changes its own icon, and moves the `theme` control when that is set.
 */
export function ThemeControlPlayground() {
  const [values, setValues] = useState(DEFAULTS)
  const set =
    <K extends keyof Values>(key: K) =>
    (value: Values[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const controlled = values.theme !== NONE

  const rows: PropRow[] = [
    {
      name: 'theme',
      type: union(THEMES),
      description: (
        <>
          The theme in effect, controlled. Pair it with <Code>onThemeChange</Code>, which is called
          with the theme being switched to. Left out, the button keeps its own.
        </>
      ),
      control: (
        <ChoiceControl
          label="theme"
          value={values.theme}
          options={THEME_CHOICES}
          onChange={set('theme')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'defaultTheme',
      type: union(THEMES),
      description: 'The starting theme when theme is not set. Defaults to light.',
      control: (
        <ChoiceControl
          label="defaultTheme"
          value={values.defaultTheme}
          options={THEMES}
          onChange={set('defaultTheme')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'The native attribute. Takes it out of the tab order and fades it to 40%.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        // `defaultTheme` is read once, so changing it starts a fresh button.
        <ThemeControl
          key={values.defaultTheme}
          theme={controlled ? (values.theme as Values['defaultTheme']) : undefined}
          defaultTheme={values.defaultTheme}
          onThemeChange={controlled ? set('theme') : undefined}
          disabled={values.disabled}
        />
      }
      code={themeControlCode(values)}
      rows={rows}
      note={
        <>
          It is a ghost icon-only Button, and takes no children, size or appearance of its own.
          Every other native <Code>{'<button>'}</Code> attribute passes through, including{' '}
          <Code>onClick</Code> (call <Code>preventDefault()</Code> in it to stop the switch),{' '}
          <Code>className</Code> and <Code>ref</Code>.
        </>
      }
    />
  )
}
