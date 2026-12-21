import { ChevronDown } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Kbd } from '../../../src/components/Kbd'
import { Menu } from '../../../src/components/Menu'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { KbdPlayground } from './KbdPlayground'

const heroCode = `<Kbd keys="mod+k" />
<Kbd keys="mod+shift+p" />
<Kbd keys="shift+enter" />
<Kbd keys="ctrl+alt+delete" />`

const textCode = `<Text>
  Press <Kbd keys="mod+k" /> to open the command palette, or{" "}
  <Kbd keys="escape" /> to close it. Navigate with <Kbd keys="up" /> and{" "}
  <Kbd keys="down" />, then press <Kbd keys="enter" /> to select.
</Text>`

const menuCode = `<Menu>
  <Menu.Trigger render={<Button endIcon={ChevronDown}>Edit</Button>} />
  <Menu.Popup className="min-w-56">
    <Menu.Group>
      <Menu.Item endSlot={<Kbd keys="mod+x" />}>Cut</Menu.Item>
      <Menu.Item endSlot={<Kbd keys="mod+c" />}>Copy</Menu.Item>
      <Menu.Item endSlot={<Kbd keys="mod+v" />}>Paste</Menu.Item>
    </Menu.Group>
  </Menu.Popup>
</Menu>`

/** A handful of the named keys: each draws a glyph and is read by name. */
const NAMED = ['mod', 'shift', 'alt', 'enter', 'escape', 'backspace', 'up']

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-kbd--combinations"
          code={heroCode}
          description="One key per keystroke, from one string. mod draws ⌘ on Apple platforms and ⌃ everywhere else."
          preview={
            <>
              <Kbd keys="mod+k" />
              <Kbd keys="mod+shift+p" />
              <Kbd keys="shift+enter" />
              <Kbd keys="ctrl+alt+delete" />
            </>
          }
        />,
        <ComponentUsage key="usage" name="Kbd" registry="kbd">
          Kbd shows a keyboard shortcut, drawn as one small key per keystroke. Use it in a menu row
          that has a shortcut, in a tooltip, or in a sentence that teaches one. It is set in the
          body face on purpose: for code, a file path or a value, use Code.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-menu" title="Kbd — In a menu" subtitle="The menu row’s end slot">
              <ExampleCard
                storybook="components-menu--shortcuts"
                code={menuCode}
                description={
                  <>
                    <Code>Menu.Item</Code>’s <Code>endSlot</Code> is drawn holding a Kbd. The key’s
                    translucent fill reads on the popup and on a highlighted row alike.
                  </>
                }
                preview={
                  <Menu>
                    <Menu.Trigger render={<Button endIcon={ChevronDown}>Edit</Button>} />
                    <Menu.Popup className="min-w-56">
                      <Menu.Group>
                        <Menu.Item endSlot={<Kbd keys="mod+x" />}>Cut</Menu.Item>
                        <Menu.Item endSlot={<Kbd keys="mod+c" />}>Copy</Menu.Item>
                        <Menu.Item endSlot={<Kbd keys="mod+v" />}>Paste</Menu.Item>
                      </Menu.Group>
                    </Menu.Popup>
                  </Menu>
                }
              />
            </Example>
            <Example id="example-text" title="Kbd — In text" subtitle="Inline in a sentence">
              <ExampleCard
                storybook="components-kbd--in-context"
                code={textCode}
                description="The keys sit on the baseline of the sentence around them, 20px tall, the small line height."
                preview={
                  <Text className="max-w-md">
                    Press <Kbd keys="mod+k" /> to open the command palette, or <Kbd keys="escape" />{' '}
                    to close it. Navigate with <Kbd keys="up" /> and <Kbd keys="down" />, then press{' '}
                    <Kbd keys="enter" /> to select.
                  </Text>
                }
              />
            </Example>
            <Example
              id="example-keys"
              title="Kbd — Named keys"
              subtitle="A glyph and a spoken name"
            >
              <ExampleCard
                storybook="components-kbd--keys"
                code={NAMED.map((token) => `<Kbd keys="${token}" />`).join('\n')}
                description="Named keys draw a glyph and are announced by name. Anything the table does not know is drawn as typed."
                preview={
                  <>
                    {NAMED.map((token) => (
                      <Kbd key={token} keys={token} />
                    ))}
                  </>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Group',
                <>
                  The outer <Code>{'<kbd>'}</Code>, holding the keys 4px apart. It carries the
                  shortcut’s spoken name.
                </>,
              ],
              [
                'Key',
                'One per keystroke: at least 20px square, 4px of side padding, Surface/Overlay Subtle with the extra-low shadow, 12px type in the body face.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Kbd/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Write the shortcut as one keys string. It splits on the plus and draws one key per keystroke.',
            },
            {
              kind: 'do',
              text: 'Reach for mod rather than cmd or ctrl. One call site, and it resolves to the right glyph on each platform.',
            },
            {
              kind: 'do',
              text: 'Put it in a menu row’s end slot when that row has a shortcut. That is what the slot is for.',
            },
            {
              kind: 'dont',
              text: 'Do not use Kbd for code, a file path or a value. It is set in the body face on purpose, because a shortcut is not code.',
            },
            {
              kind: 'dont',
              text: 'Do not spell out a modifier the glyph already says. The group is announced as one name, so the glyphs never get read out.',
            },
            {
              kind: 'dont',
              text: 'Do not let a shortcut hint be the only way to discover an action.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            None. Kbd describes a shortcut and does not listen for it: wire the key handler
            yourself. It takes no focus.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>The shortcut is read once, by name, rather than glyph by glyph.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  <Code>role="img"</Code> on the outer <Code>{'<kbd>'}</Code>, which has no role of
                  its own, so its name is reliably read.
                </>,
              ],
              [
                'Name',
                <>
                  The key names joined with “+”: <Code>mod+shift+p</Code> is “Command + Shift + P”
                  on a Mac. <Code>label</Code> replaces it.
                </>,
              ],
              [
                'Keys',
                <>
                  Each key is <Code>aria-hidden</Code>, so ⌘ is never spelled out as a symbol name.
                </>,
              ],
              [
                'Platform',
                <>
                  <Code>mod</Code> is read as Command until the page mounts, then as Control on
                  anything that is not an Apple platform.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes. The key’s fill is translucent, so it is
            laid over the canvas first, as it is on the page.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Key',
                foreground: 'content-primary',
                background: 'surface-overlay-subtle',
                against: 'Glyph on the key’s translucent fill, over the canvas.',
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Kbd's Overview, Properties and Accessibility, on the Button and Radial template. */
export function KbdPage() {
  return (
    <ComponentPage
      title="Kbd"
      source="src/components/Kbd"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <KbdPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
