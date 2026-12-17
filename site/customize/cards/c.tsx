import {
  ChevronDown,
  Copy,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  Send,
  Table,
  Trash2,
} from 'lucide-react'
import { useRef } from 'react'

import { Accordion } from '../../../src/components/Accordion'
import { Avatar } from '../../../src/components/Avatar'
import { Button } from '../../../src/components/Button'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Divider } from '../../../src/components/Divider'
import { HorizontalBar } from '../../../src/components/HorizontalBar'
import { InputGroup } from '../../../src/components/Input'
import { Kbd } from '../../../src/components/Kbd'
import { Menu } from '../../../src/components/Menu'
import { Radar } from '../../../src/components/Radar'
import { SegmentedControl } from '../../../src/components/SegmentedControl'
import { Stepper } from '../../../src/components/Stepper'
import { Text } from '../../../src/components/Text'
import { Toast as ToastCard } from '../../../src/components/Toast'
import { Tooltip } from '../../../src/components/Tooltip'
import { Block, Header } from '../../blocks/kit'

/**
 * Nine of the Customize showcase's cards, from `↪ Doc site` (`40006666:53299`),
 * each built from real components at the showcase's 408px column width.
 */

const ACTIVITY = [
  { name: 'Ada Lovelace', action: 'Merged pull request #482', when: '2m' },
  { name: 'Grace Hopper', action: 'Approved the campaign brief', when: '1h' },
  { name: 'Alan Turing', action: 'Commented on Checkout flow', when: 'Yesterday' },
  { name: 'Katherine Johnson', action: 'Uploaded 3 assets', when: 'Nov 21' },
]

export function RecentActivity() {
  return (
    <Block>
      <Header title="Recent activity" description="Latest changes in your workspace." />
      <div className="flex flex-col gap-3">
        {ACTIVITY.map(({ name, action, when }, i) => (
          <div key={name} className="flex flex-col gap-3">
            {i > 0 && <Divider />}
            <div className="flex items-center gap-3">
              <Avatar name={name} />
              <div className="flex min-w-0 flex-1 flex-col">
                <Text weight="semibold">{name}</Text>
                <Text size="sm" color="subtle">
                  {action}
                </Text>
              </div>
              <Text size="sm" color="subtle" className="whitespace-nowrap">
                {when}
              </Text>
            </div>
          </div>
        ))}
      </div>
    </Block>
  )
}

export function Help() {
  return (
    <Block>
      <SegmentedControl aria-label="Help topic" layout="fill" defaultValue="general">
        <SegmentedControl.Item value="general">General</SegmentedControl.Item>
        <SegmentedControl.Item value="billing">Billing</SegmentedControl.Item>
      </SegmentedControl>
      <Accordion container={false} defaultValue={['storage']}>
        <Accordion.Item value="storage">
          <Accordion.Trigger>How is my data stored?</Accordion.Trigger>
          <Accordion.Panel>
            <Text color="subtle">
              Everything lives in your workspace, encrypted at rest. You can export or delete it at
              any time.
            </Text>
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="team">
          <Accordion.Trigger>Can I invite my whole team?</Accordion.Trigger>
          <Accordion.Panel>
            <Text color="subtle">
              Yes. Every plan includes unlimited viewers, and editors are billed per seat.
            </Text>
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="export">
          <Accordion.Trigger>How do I export a theme?</Accordion.Trigger>
          <Accordion.Panel>
            <Text color="subtle">
              Pick your options above, then copy theme.css or the attributes for your html tag.
            </Text>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
      <Divider />
      <Button type="button" appearance="secondary">
        Contact support
      </Button>
    </Block>
  )
}

const REGIONS = [
  { country: 'USA', users: 5330 },
  { country: 'UK', users: 3850 },
  { country: 'Germany', users: 3050 },
  { country: 'Canada', users: 2560 },
  { country: 'France', users: 1960 },
  { country: 'Australia', users: 1570 },
  { country: 'Japan', users: 1060 },
  { country: 'Brazil', users: 760 },
]

export function TopRegions() {
  return (
    <Block>
      <Header title="Top regions" description="Active users by country this week." />
      <HorizontalBar
        label="Active users by country this week"
        data={REGIONS}
        yKey="country"
        series={[{ key: 'users', label: 'Active users' }]}
        height={304}
      />
    </Block>
  )
}

export function LaunchChecklist() {
  return (
    <Block>
      <Header title="Launch checklist" description="Five steps until your store goes live." />
      <Stepper
        aria-label="Launch checklist"
        orientation="vertical"
        layout="separated"
        activeStep={2}
      >
        <Stepper.Step label="Create your store" description="Name, logo and currency." />
        <Stepper.Step label="Add products" description="12 products added." />
        <Stepper.Step label="Connect payments" description="Link a bank account to get paid." />
        <Stepper.Step label="Set up shipping" description="Zones, rates and carriers." />
        <Stepper.Step label="Go live" description="Publish and share your link." />
      </Stepper>
      <Button type="button" appearance="primary">
        Continue setup
      </Button>
    </Block>
  )
}

const THEME_HTML = `<link rel="stylesheet"
      href="theme.css">

<html data-primary-theme="violet"
      data-radius="soft"
      data-nav-theme="canvas">`

export function Install() {
  return (
    <Block>
      <Header
        title="Apply your theme"
        description="Load theme.css, then set the options you picked."
      />
      <CodeBlock code={THEME_HTML} language="html" title="index.html" container="section" />
      <div className="flex items-center gap-2">
        <Text color="subtle" className="min-w-0 flex-1">
          Search the docs from anywhere
        </Text>
        <Kbd keys="mod+k" />
      </div>
    </Block>
  )
}

/**
 * The "Copied!" tooltip is held open, as the Figma card draws it. It portals
 * into a box inside the card rather than the body, so it scrolls with the card
 * and never floats over the page, and it keeps to the top side so it lands in
 * the room reserved for it above the field. It is anchored to the field, not
 * the button, because Figma lines its right edge up with the field's.
 */
export function ShareLink() {
  const layer = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLDivElement>(null)

  return (
    <Block>
      <Header title="Share link" description="Anyone with the link can view this page." />
      <div className="flex flex-col">
        {/* h-9 = the 32px tooltip plus Figma's 4px gap above the field. */}
        <div ref={layer} className="relative isolate h-9" />
        <div ref={field}>
          <InputGroup>
            <InputGroup.Addon icon={LinkIcon} />
            <InputGroup.Input
              aria-label="Share link"
              readOnly
              defaultValue="example.com/customize?theme=violet"
            />
            <InputGroup.Addon align="inline-end">
              <Tooltip.Root open>
                <Tooltip.Trigger
                  render={
                    <Button
                      type="button"
                      appearance="ghost"
                      size="small"
                      startIcon={Copy}
                      aria-label="Copy link"
                    />
                  }
                />
                <Tooltip.Portal container={layer}>
                  <Tooltip.Positioner
                    anchor={field}
                    side="top"
                    align="end"
                    sideOffset={4}
                    collisionAvoidance={{ side: 'none', align: 'none' }}
                  >
                    <Tooltip.Popup>Copied!</Tooltip.Popup>
                  </Tooltip.Positioner>
                </Tooltip.Portal>
              </Tooltip.Root>
            </InputGroup.Addon>
          </InputGroup>
        </div>
      </div>
    </Block>
  )
}

/**
 * Figma draws the menu open under its trigger. Here it is closed until clicked:
 * a Base UI menu moves focus into its popup when it opens, so one held open on
 * a doc page would pull the page to it on load.
 */
export function ExportReport() {
  return (
    <Block>
      <Header title="Export report" description="Download a copy or send it to your team." />
      <Menu>
        <Menu.Trigger
          render={
            <Button
              type="button"
              appearance="secondary"
              endIcon={ChevronDown}
              className="self-start"
            >
              Export
            </Button>
          }
        />
        <Menu.Popup className="w-60">
          <Menu.Group label="Download as">
            <Menu.Item startIcon={FileText} endSlot={<Kbd keys="mod+p" />}>
              PDF
            </Menu.Item>
            <Menu.Item startIcon={Table}>CSV</Menu.Item>
            <Menu.Item startIcon={ImageIcon}>PNG image</Menu.Item>
          </Menu.Group>
          <Menu.Group>
            <Menu.Item startIcon={LinkIcon} endSlot={<Kbd keys="mod+c" />}>
              Copy link
            </Menu.Item>
            <Menu.Submenu label="Send to" startIcon={Send}>
              <Menu.Group>
                <Menu.Item>Design team</Menu.Item>
                <Menu.Item>Marketing</Menu.Item>
                <Menu.Item>Leadership</Menu.Item>
              </Menu.Group>
            </Menu.Submenu>
          </Menu.Group>
          <Menu.Group>
            <Menu.Item startIcon={Trash2} destructive>
              Delete report
            </Menu.Item>
          </Menu.Group>
        </Menu.Popup>
      </Menu>
    </Block>
  )
}

/** Figma's Toast card is the toast itself, with no Card around it. */
export function Toast() {
  return (
    <ToastCard
      type="success"
      title="Theme copied"
      description="Paste theme.css into your project."
      onDismiss={() => {}}
    />
  )
}

const HEALTH = [
  { signal: 'Growth', downtown: 60, harbor: 47, online: 27 },
  { signal: 'Reach', downtown: 70, harbor: 39, online: 18 },
  { signal: 'Engagement', downtown: 5, harbor: 39, online: 32 },
  { signal: 'Sentiment', downtown: 58, harbor: 34, online: 44 },
  { signal: 'Trust', downtown: 58, harbor: 33, online: 45 },
]

export function BrandHealth() {
  return (
    <Block>
      <Header title="Brand health" description="How each store scores on five signals." />
      <Radar
        label="Brand health score by store across five signals"
        data={HEALTH}
        axisKey="signal"
        series={[
          { key: 'downtown', label: 'Downtown' },
          { key: 'harbor', label: 'Harbor' },
          { key: 'online', label: 'Online' },
        ]}
        height={384}
        showScale
      />
    </Block>
  )
}
