import { useState } from 'react'
import { Bell, Rocket, Sparkles, type LucideIcon } from 'lucide-react'

import { Banner } from '../../../src/components/Banner'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { BANNER_DEFAULTS, NONE, TYPES, bannerCode, type BannerValues } from './bannerCode'

/** Glyphs for the `icon` override: ones the four status glyphs would get wrong. */
const ICONS: Record<string, LucideIcon> = { Rocket, Sparkles, Bell }

const ICON_CHOICES = [NONE, ...Object.keys(ICONS)]

/** The Properties tab: a live Banner, the code for it, and a control per prop. */
export function BannerPlayground() {
  const [values, setValues] = useState(BANNER_DEFAULTS)
  const [open, setOpen] = useState(true)
  const set =
    <K extends keyof BannerValues>(key: K) =>
    (value: BannerValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'title',
      type: 'ReactNode',
      description: 'Required. The semibold first line. Keep it short: “Payment failed”.',
      control: <TextControl label="title" value={values.title} onChange={set('title')} />,
    },
    {
      name: 'children',
      type: 'ReactNode',
      description: 'The description, under the title at regular weight.',
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'type',
      type: union(TYPES),
      description:
        'Which feedback colors it draws from, its glyph, and how it announces. Defaults to info.',
      control: (
        <ChoiceControl
          label="type"
          value={values.type}
          options={TYPES}
          onChange={set('type')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'floating',
      type: 'boolean',
      description: 'Raises it on the medium drop shadow, for a banner that overlays the page.',
      control: (
        <ToggleControl label="floating" checked={values.floating} onChange={set('floating')} />
      ),
    },
    {
      name: 'icon',
      type: 'LucideIcon',
      description: 'Replaces the type’s glyph. Pass the component itself: icon={Rocket}.',
      control: (
        <ChoiceControl
          label="icon"
          value={values.icon}
          options={ICON_CHOICES}
          onChange={set('icon')}
        />
      ),
    },
    {
      name: 'action',
      type: 'ReactNode',
      description:
        'A slot before the dismiss button, usually a small overlay Button. Type a label to fill it.',
      control: (
        <TextControl
          label="action"
          value={values.action}
          onChange={set('action')}
          placeholder="Retry"
        />
      ),
    },
    {
      name: 'onDismiss',
      type: '() => void',
      description:
        'Passing it draws the dismiss button. The banner never hides itself: the caller does.',
      control: (
        <ToggleControl
          label="onDismiss"
          checked={values.dismissable}
          onChange={(checked) => {
            set('dismissable')(checked)
            setOpen(true)
          }}
        />
      ),
    },
    {
      name: 'dismissLabel',
      type: 'string',
      description: 'The dismiss button’s accessible name. Defaults to Dismiss.',
      control: (
        <TextControl
          label="dismissLabel"
          value={values.dismissLabel}
          onChange={set('dismissLabel')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="flex w-full max-w-100 justify-center">
          {open ? (
            <Banner
              type={values.type}
              floating={values.floating}
              title={values.title}
              icon={ICONS[values.icon]}
              action={
                values.action ? (
                  <Button appearance="overlay" size="small">
                    {values.action}
                  </Button>
                ) : undefined
              }
              onDismiss={values.dismissable ? () => setOpen(false) : undefined}
              dismissLabel={values.dismissLabel || undefined}
            >
              {values.children || undefined}
            </Banner>
          ) : (
            <Button appearance="secondary" size="small" onClick={() => setOpen(true)}>
              Show the banner again
            </Button>
          )}
        </div>
      }
      code={bannerCode(values)}
      rows={rows}
      nameWidth={130}
      note={
        <>
          Every other <Code>{'<div>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>. So does <Code>role</Code>, which overrides
          the one the type sets, for a banner already inside a live region.
        </>
      }
    />
  )
}
