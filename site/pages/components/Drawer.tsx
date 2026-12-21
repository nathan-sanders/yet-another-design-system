import { Button } from '../../../src/components/Button'
import { Checkbox } from '../../../src/components/Checkbox'
import { Code } from '../../../src/components/Code'
import { Drawer } from '../../../src/components/Drawer'
import { Field } from '../../../src/components/Field'
import { Input } from '../../../src/components/Input'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { DrawerPlayground, FiltersBody, FiltersTrigger } from './DrawerPlayground'
import { DRAWER_DEFAULTS, FILTERS_BODY_CODE, drawerCode } from './drawerCode'

const heroCode = drawerCode(DRAWER_DEFAULTS)

const filtersPopup = `<Drawer.Popup>
  <Drawer.Header>Filters</Drawer.Header>
  ${FILTERS_BODY_CODE.replace(/\n/g, '\n  ')}
</Drawer.Popup>`

const sidesCode = `<Drawer side="left">
  <Drawer.Trigger render={<Button appearance="secondary">Open from the left</Button>} />
  ${filtersPopup.replace(/\n/g, '\n  ')}
</Drawer>
<Drawer side="bottom">
  <Drawer.Trigger render={<Button appearance="secondary">Open from the bottom</Button>} />
  ${filtersPopup.replace(/\n/g, '\n  ')}
</Drawer>`

const nonModalCode = `<Drawer modal={false} disablePointerDismissal>
  <Drawer.Trigger render={<Button appearance="secondary">Open non-modal</Button>} />
  ${filtersPopup.replace(/\n/g, '\n  ')}
</Drawer>
<Button appearance="ghost">Still clickable</Button>`

const stackedCode = `<Drawer>
  <Drawer.Trigger render={<Button appearance="secondary">Open drawer stack</Button>} />
  <Drawer.Popup>
    <Drawer.Header>Account</Drawer.Header>
    <Drawer.Body className="flex flex-col gap-4">
      <Drawer.Description>
        Nested drawers stack, and each one manages its own focus.
      </Drawer.Description>
      <Field label="Name">
        <Input defaultValue="Nathan Sanders" />
      </Field>
      <div className="flex justify-end gap-2">
        <Drawer>
          <Drawer.Trigger render={<Button appearance="secondary">Security settings</Button>} />
          <Drawer.Popup>
            <Drawer.Header>Security</Drawer.Header>
            <Drawer.Body className="flex flex-col gap-4">
              <Drawer.Description>
                Review sign-in activity and update your security preferences.
              </Drawer.Description>
              <Checkbox.Group aria-label="Sign-in" defaultValue={["passkeys", "totp"]}>
                <Checkbox name="passkeys" label="Passkeys" />
                <Checkbox name="totp" label="Authenticator app" />
                <Checkbox name="sms" label="Text message" />
              </Checkbox.Group>
              <div className="flex justify-end">
                <Drawer.Close render={<Button>Back</Button>} />
              </div>
            </Drawer.Body>
          </Drawer.Popup>
        </Drawer>
        <Drawer.Close render={<Button>Done</Button>} />
      </div>
    </Drawer.Body>
  </Drawer.Popup>
</Drawer>`

/** The stories' Filters drawer under a header, as `filtersPopup` writes it. */
function FiltersPopup() {
  return (
    <Drawer.Popup>
      <Drawer.Header>Filters</Drawer.Header>
      <FiltersBody />
    </Drawer.Popup>
  )
}

/** Two levels of the stories' `Stacked`: Account, and Security opened from its body. */
function Stack() {
  return (
    <Drawer>
      <Drawer.Trigger render={<Button appearance="secondary">Open drawer stack</Button>} />
      <Drawer.Popup>
        <Drawer.Header>Account</Drawer.Header>
        <Drawer.Body className="flex flex-col gap-4">
          <Drawer.Description>
            Nested drawers stack, and each one manages its own focus.
          </Drawer.Description>
          <Field label="Name">
            <Input defaultValue="Nathan Sanders" />
          </Field>
          <div className="flex justify-end gap-2">
            <Drawer>
              <Drawer.Trigger render={<Button appearance="secondary">Security settings</Button>} />
              <Drawer.Popup>
                <Drawer.Header>Security</Drawer.Header>
                <Drawer.Body className="flex flex-col gap-4">
                  <Drawer.Description>
                    Review sign-in activity and update your security preferences.
                  </Drawer.Description>
                  <Checkbox.Group aria-label="Sign-in" defaultValue={['passkeys', 'totp']}>
                    <Checkbox name="passkeys" label="Passkeys" />
                    <Checkbox name="totp" label="Authenticator app" />
                    <Checkbox name="sms" label="Text message" />
                  </Checkbox.Group>
                  <div className="flex justify-end">
                    <Drawer.Close render={<Button>Back</Button>} />
                  </div>
                </Drawer.Body>
              </Drawer.Popup>
            </Drawer>
            <Drawer.Close render={<Button>Done</Button>} />
          </div>
        </Drawer.Body>
      </Drawer.Popup>
    </Drawer>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-drawer--playground"
          code={heroCode}
          description="A filters drawer from the right edge: a title row with a ×, and a form that scrolls under it. Escape, the scrim, the × or either button closes it."
          preview={
            <Drawer>
              <FiltersTrigger />
              <FiltersPopup />
            </Drawer>
          }
        />,
        <ComponentUsage key="usage" name="Drawer" registry="drawer">
          Drawer slides in from an edge of the screen, over the page, and the page waits behind a
          scrim until it is dismissed. Use it for filters, a form or a preview that belongs to the
          page but needs room of its own. If the user works in it and the page at the same time, use
          Panel, which pushes the page over instead. A card floating in the middle of a scrim is a
          Dialog.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-sides" title="Drawer — Sides" subtitle="Left and bottom">
              <ExampleCard
                storybook="components-drawer--bottom"
                code={sidesCode}
                description={
                  <>
                    <Code>side="left"</Code> mirrors the right drawer. <Code>side="bottom"</Code> is
                    a sheet as wide as the viewport, as tall as its content up to 85% of the screen,
                    swiping down to dismiss. On a phone every drawer is a bottom sheet.
                  </>
                }
                preview={
                  <>
                    <Drawer side="left">
                      <Drawer.Trigger
                        render={<Button appearance="secondary">Open from the left</Button>}
                      />
                      <FiltersPopup />
                    </Drawer>
                    <Drawer side="bottom">
                      <Drawer.Trigger
                        render={<Button appearance="secondary">Open from the bottom</Button>}
                      />
                      <FiltersPopup />
                    </Drawer>
                  </>
                }
              />
            </Example>
            <Example
              id="example-non-modal"
              title="Drawer — Non-modal"
              subtitle="No scrim, the page stays live"
            >
              <ExampleCard
                storybook="components-drawer--non-modal"
                code={nonModalCode}
                description={
                  <>
                    <Code>modal={'{false}'}</Code> drops the scrim and leaves the page usable, and{' '}
                    <Code>disablePointerDismissal</Code> keeps a click on the page from closing it.
                    If the page and the drawer are usually used together, it is a Panel.
                  </>
                }
                preview={
                  <>
                    <Drawer modal={false} disablePointerDismissal>
                      <Drawer.Trigger
                        render={<Button appearance="secondary">Open non-modal</Button>}
                      />
                      <FiltersPopup />
                    </Drawer>
                    <Button appearance="ghost">Still clickable</Button>
                  </>
                }
              />
            </Example>
            <Example
              id="example-stacked"
              title="Drawer — Stacked"
              subtitle="A drawer inside a drawer"
            >
              <ExampleCard
                storybook="components-drawer--stacked"
                code={stackedCode}
                description="A Drawer written inside another one's body opens over it. The one behind steps 12px toward the page and in at each end, and its content fades. A press on the edge that peeks out goes back a level."
                preview={<Stack />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            first={160}
            rows={[
              [
                'Drawer.Trigger',
                <>
                  Opens it. Pass your own element through <Code>render</Code>.
                </>,
              ],
              [
                'Scrim',
                'Surface/Drop Shadow over the page, drawn only when modal. It thins as you swipe the drawer away.',
              ],
              [
                'Drawer.Popup',
                'Background Primary, flush to its edge, rounded on the inner corners with a 1px border on the inner edge and a high shadow toward the page. 384 wide on the right and left.',
              ],
              [
                'Drawer.Header',
                <>
                  The title row, 56 tall: an optional icon, the title (a <Code>Drawer.Title</Code>,
                  which names the drawer), actions, and a ×.
                </>,
              ],
              [
                'Drawer.Body',
                'The scrolling middle, padded 16. The header stays put while it scrolls.',
              ],
              [
                'Drawer.Description',
                'Body text in Content/Subtle, which the drawer is described by.',
              ],
              [
                'Drawer.Close',
                <>
                  A ghost × by default; <Code>render</Code> replaces it with a button of your own.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Drawer/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Reach for a Drawer when the page should wait — filters, a form, a preview — and for a Panel when the user works in both at once.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Give it a <Code>Drawer.Header</Code>; the title is what names it for a screen
                  reader.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Put the long part in a <Code>Drawer.Body</Code> so the title and the × stay put
                  while it scrolls.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Let it become a bottom sheet on a phone; that is the default, and it is the better gesture.',
            },
            {
              kind: 'do',
              text: 'Open a follow-up step as a Drawer written inside the first one; it stacks over its parent, 12px in, and keep a stack to two or three — each level hides the one behind it.',
            },
            {
              kind: 'dont',
              text: 'Do not inset it from the edge; a card floating on a scrim is a Dialog.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not use <Code>modal={'{false}'}</Code> as the usual case; that is a Panel
                  wearing a portal.
                </>
              ),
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
            Base UI’s drawer is a dialog, so it takes the dialog keys. The swipe is a pointer
            gesture; the keyboard closes it with Escape or the ×.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={160}
            rows={[
              [
                'Enter or Space',
                'On the trigger, opens the drawer and moves focus to the first thing inside that takes it.',
              ],
              [
                'Tab and Shift+Tab',
                'Move through the drawer and loop within it while it is modal. Non-modal, focus can leave it.',
              ],
              ['Escape', 'Closes the front drawer. Focus returns to the trigger that opened it.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  The popup is <Code>role="dialog"</Code>, from Base UI.
                </>,
              ],
              [
                'Name',
                <>
                  <Code>aria-labelledby</Code> points at <Code>Drawer.Title</Code>, which{' '}
                  <Code>Drawer.Header</Code> renders. With no title, give the popup a{' '}
                  <Code>label</Code>.
                </>,
              ],
              [
                'Description',
                <>
                  <Code>aria-describedby</Code> points at <Code>Drawer.Description</Code> when there
                  is one.
                </>,
              ],
              [
                'The page',
                'While a modal drawer is open, everything outside it is hidden from assistive technology. A non-modal drawer hides nothing.',
              ],
              [
                'Stacks',
                'Only the front drawer is exposed. The levels behind it are hidden until it closes.',
              ],
              ['Close', 'The × is a ghost Button named “Close”.'],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. Text needs 4.5:1 and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). The
            scrim carries no text, and the controls inside keep their own figures.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Title',
                foreground: 'content-emphasized',
                background: 'surface-background-primary',
                against: 'Drawer.Title on the popup’s Background Primary.',
              },
              {
                part: 'Body text',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'Content/Primary, the popup’s own text color, on Background Primary.',
              },
              {
                part: 'Description',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'Drawer.Description on Background Primary.',
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-background-primary',
                against: 'Outer ring round the × or a field, on Background Primary.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Drawer's page, written in code from the component page template. */
export function DrawerPage() {
  return (
    <ComponentPage
      title="Drawer"
      source="src/components/Drawer"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <DrawerPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
