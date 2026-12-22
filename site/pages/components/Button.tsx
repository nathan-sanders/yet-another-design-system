import { ArrowRight, Download, Ellipsis, Plus, Settings } from 'lucide-react'
import { Link as RouterLink } from 'react-router'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ButtonPlayground } from './ButtonPlayground'
import { StayHere } from './LinkPlayground'

const heroCode = `<Button>Primary</Button>
<Button appearance="secondary">Secondary</Button>
<Button appearance="destructive">Destructive</Button>
<Button appearance="ghost">Ghost</Button>
<Button appearance="overlay">Overlay</Button>`

const iconsCode = `<Button startIcon={Plus}>New item</Button>
<Button appearance="secondary" startIcon={Download}>Download</Button>
<Button appearance="ghost" startIcon={Settings}>Settings</Button>
<Button appearance="secondary" startIcon={Ellipsis} aria-label="More actions" />`

const sizesCode = `<Button size="small">Small</Button>
<Button>Default</Button>
<Button size="large">Large</Button>
<Button appearance="secondary" size="small">Small</Button>
<Button appearance="secondary">Default</Button>
<Button appearance="secondary" size="large">Large</Button>`

const statesCode = `{/* Hover and focus are the browser's: there is no prop for them. */}
<Button>Default</Button>
<Button disabled>Disabled</Button>`

const linksCode = `<Button href="/start">Get started</Button>
<Button
  appearance="secondary"
  endIcon={ArrowRight}
  render={<RouterLink to="/docs/components/link" />}
>
  Go to Link
</Button>`

interface Contrast {
  appearance: string
  light: string
  dark: string
  against: string
}

/**
 * Figma's measurements (`Components / Button · Accessibility`, `40006706:19742`),
 * at the default neutral ramp and primary theme.
 */
const CONTRAST: Contrast[] = [
  {
    appearance: 'Primary',
    light: '15.3:1',
    dark: '19.3:1',
    against: 'Label on its background. Hover is higher in both themes.',
  },
  {
    appearance: 'Secondary',
    light: '12.1:1',
    dark: '14.1:1',
    against: 'Label on its background. Hover is unchanged.',
  },
  {
    appearance: 'Destructive',
    light: '7.0:1',
    dark: '8.3:1',
    against: 'Label on its background. Hover is unchanged.',
  },
  {
    appearance: 'Ghost',
    light: '15.3:1',
    dark: '16.2:1',
    against: 'Label on Background Primary. Hover drops to 12.6:1 and 12.4:1.',
  },
  {
    appearance: 'Overlay',
    light: '5.3:1',
    dark: '7.4:1',
    against: 'The lowest over any gray from black to white, standing in for the media underneath.',
  },
  {
    appearance: 'Focus ring',
    light: '7.1:1',
    dark: '6.8:1',
    against: 'Outer ring on Canvas or Background Primary, whichever is lower.',
  },
]

const CONTRAST_COLUMNS: TableColumn<Contrast>[] = [
  { key: 'appearance', header: 'Appearance', width: pixel(120) },
  { key: 'light', header: 'Light', width: pixel(80) },
  { key: 'dark', header: 'Dark', width: pixel(80) },
  {
    key: 'against',
    header: 'Measured against',
    width: proportional(1, 200),
    renderCell: ({ against }) => against,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-button--all-variants"
          code={heroCode}
          description="The five appearances at the default size. One primary per view, and secondary or ghost beside it."
          preview={
            <>
              <Button>Primary</Button>
              <Button appearance="secondary">Secondary</Button>
              <Button appearance="destructive">Destructive</Button>
              <Button appearance="ghost">Ghost</Button>
              <Button appearance="overlay">Overlay</Button>
            </>
          }
        />,
        <ComponentUsage key="usage" name="Button" registry="button">
          Button triggers an immediate action or submits a form. Use it for the actions on a page,
          and let its appearance carry the hierarchy so a user can tell the primary action from the
          rest. One that goes to another page takes an <Code>href</Code> and renders a real link.
          For a link inside a sentence, use Link.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-icons"
              title="Button — Icons"
              subtitle="Icons reinforce the action"
            >
              <ExampleCard
                storybook="components-button--with-icons"
                code={iconsCode}
                description="Buttons with a leading icon, and an icon-only button. An icon-only button still needs a label for assistive technology."
                preview={
                  <>
                    <Button startIcon={Plus}>New item</Button>
                    <Button appearance="secondary" startIcon={Download}>
                      Download
                    </Button>
                    <Button appearance="ghost" startIcon={Settings}>
                      Settings
                    </Button>
                    <Button appearance="secondary" startIcon={Ellipsis} aria-label="More actions" />
                  </>
                }
              />
            </Example>
            <Example id="example-sizes" title="Button — Sizes" subtitle="Small, default and large">
              <ExampleCard
                storybook="components-button--all-variants"
                code={sizesCode}
                description="Small is for fitting inside something, large is for a page's main action. Default is for everything else."
                preview={
                  <>
                    <Button size="small">Small</Button>
                    <Button>Default</Button>
                    <Button size="large">Large</Button>
                    <Button appearance="secondary" size="small">
                      Small
                    </Button>
                    <Button appearance="secondary">Default</Button>
                    <Button appearance="secondary" size="large">
                      Large
                    </Button>
                  </>
                }
              />
            </Example>
            <Example
              id="example-states"
              title="Button — States"
              subtitle="Default, hover, focus and disabled"
            >
              {/* Hover and focus are drawn with the classes the states would apply, so
                  the row is a picture: inert, out of the tab order and the pointer's way. */}
              <ExampleCard
                storybook="components-button--states"
                code={statesCode}
                description="The primary appearance in each interaction state."
                previewInert
                preview={
                  <>
                    <Button>Default</Button>
                    <Button className="border-action-primary-border-hover bg-action-primary-background-hover">
                      Hover
                    </Button>
                    <Button className="ring-2 ring-focus-focus-outer-border ring-offset-2 ring-offset-focus-focus-inner-border">
                      Focus
                    </Button>
                    <Button disabled>Disabled</Button>
                  </>
                }
              />
            </Example>
            <Example
              id="example-links"
              title="Button — Links"
              subtitle="A button that goes somewhere is an anchor"
            >
              <ExampleCard
                storybook="components-button--as-link"
                code={linksCode}
                description={
                  <>
                    <Code>href</Code> renders an <Code>{'<a>'}</Code> in the button’s clothes, so it
                    can be middle-clicked and opened in a new tab. <Code>render</Code> takes your
                    router’s link instead. The second one is live: it opens Link’s page.
                  </>
                }
                preview={
                  <>
                    <StayHere>
                      <Button href="/start">Get started</Button>
                    </StayHere>
                    <Button
                      appearance="secondary"
                      endIcon={ArrowRight}
                      render={<RouterLink to="/docs/components/link" />}
                    >
                      Go to Link
                    </Button>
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
              ['Icon Start', 'A leading icon that reinforces the label.'],
              ['Label', 'The visible text describing the action.'],
              ['Icon End', 'A trailing icon after the label, such as an arrow or a chevron.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Button/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Say what the button does. A verb and its object beats OK, Submit or Continue.',
            },
            {
              kind: 'do',
              text: 'Keep one primary button per view, and let everything beside it be secondary or ghost.',
            },
            {
              kind: 'do',
              text: 'Give an icon-only button an aria-label. The props are a union, so one without a label will not compile.',
            },
            {
              kind: 'dont',
              text: 'Do not navigate from onClick. Pass href, or render a router link, so the button is an anchor people can open in a new tab.',
            },
            {
              kind: 'dont',
              text: 'Do not lean on destructive alone to signal danger. The label itself has to say what will happen.',
            },
            {
              kind: 'dont',
              text: "Do not reach past the default size. Small is for fitting inside something, large is for a page's main action.",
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
            It is a native button, or a native link with an <Code>href</Code>, so the browser
            handles every key. Nothing here is custom.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Enter', 'Activates the button.'],
              ['Space', 'Activates the button. On a link it scrolls the page, as on any link.'],
              ['Tab', 'Moves focus to the next control. A disabled button is skipped.'],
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
                  A native <Code>{'<button>'}</Code>, announced as a button with no ARIA added. With
                  an <Code>href</Code> it is a native <Code>{'<a>'}</Code>, announced as a link.
                </>,
              ],
              [
                'Name',
                <>
                  The label. An icon-only button takes <Code>aria-label</Code> instead, and its
                  props won’t compile without one.
                </>,
              ],
              [
                'Disabled',
                <>
                  The native disabled attribute, or <Code>aria-disabled</Code> on a link. Announced
                  as unavailable and skipped by Tab either way.
                </>,
              ],
              [
                'Type',
                <>
                  Defaults to <Code>type="button"</Code>, so a button inside a form never submits it
                  by accident.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured from the Semantic Theme tokens as they render together, in both themes. Text
            needs 4.5:1 and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). Disabled buttons are
            exempt.
          </Text>
          <Table
            label="Color contrast"
            columns={CONTRAST_COLUMNS}
            data={CONTRAST}
            idKey="appearance"
            textOverflow="wrap"
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Button` and its Properties and Accessibility frames (`40006700:14559`). */
export function ButtonPage() {
  return (
    <ComponentPage
      title="Button"
      source="src/components/Button"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ButtonPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
