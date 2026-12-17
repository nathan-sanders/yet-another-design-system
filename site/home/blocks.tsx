import { Mail, TrendingUp, X } from 'lucide-react'
import type { ReactNode } from 'react'

import { Avatar, AvatarGroup } from '../../src/components/Avatar'
import { Badge } from '../../src/components/Badge'
import { Button } from '../../src/components/Button'
import { Card } from '../../src/components/Card'
import { ChartLegend } from '../../src/components/Chart'
import { Checkbox } from '../../src/components/Checkbox'
import { Divider } from '../../src/components/Divider'
import { Field } from '../../src/components/Field'
import { Gauge } from '../../src/components/Gauge'
import { Icon } from '../../src/components/Icon'
import { InputGroup } from '../../src/components/Input'
import { Link } from '../../src/components/Link'
import { OTPInput } from '../../src/components/OTPInput'
import { ProgressBar } from '../../src/components/ProgressBar'
import { Radio } from '../../src/components/Radio'
import { Select } from '../../src/components/Select'
import { Slider } from '../../src/components/Slider'
import { StackedBar } from '../../src/components/StackedBar'
import { Switch } from '../../src/components/Switch'
import { Text } from '../../src/components/Text'
import { TextArea } from '../../src/components/TextArea'
import { Token } from '../../src/components/Token'
import { VerticalBar } from '../../src/components/VerticalBar'

/**
 * The eight blocks Home's "How it was built" wall is made of. Each is a card
 * from the Customize showcase on `↪ Doc site` (`40006666:53299`), drawn there
 * 408 wide, and each wears its own theme here the way it does on the Home
 * frame (`How it was built · End state`, `40006906:174070`). Real components,
 * not pictures of them, so every block follows the library as it changes.
 */

/** The showcase's card width. The wall scales a block down from this. */
export const BLOCK_WIDTH = 408

export interface BlockTheme {
  neutral?: string
  primary?: string
  radius?: string
  dark?: boolean
}

export interface WallBlock {
  key: string
  /** The theme's name, as the tag under the block reads in Figma. */
  label: string
  theme: BlockTheme
  Block: () => ReactNode
}

/** A block's header: the showcase's Titles, with an optional control at the end. */
function Header({
  title,
  description,
  end,
}: {
  title: string
  description: string
  end?: ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex flex-col">
        <Text size="lg" weight="semibold">
          {title}
        </Text>
        <Text color="subtle">{description}</Text>
      </div>
      {end}
    </div>
  )
}

function Block({ children }: { children: ReactNode }) {
  return (
    <Card floating>
      <div className="flex flex-col gap-4">{children}</div>
    </Card>
  )
}

/** The showcase's `Tile`: a subtle card holding a small mono label over a value. */
function Tile({ label, value, children }: { label: string; value: string; children?: ReactNode }) {
  return (
    <Card emphasis="subtle" className="flex-1">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col">
          <Text size="sm" color="subtle" mono>
            {label}
          </Text>
          <Text size="xl" weight="semibold" mono>
            {value}
          </Text>
        </div>
        {children}
      </div>
    </Card>
  )
}

const REACH = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
].map((month, i) => ({
  month,
  email: [520, 640, 610, 700, 420, 520, 360, 610, 480, 460, 560, 400][i],
  social: [700, 760, 820, 640, 460, 520, 880, 720, 780, 760, 520, 560][i],
  search: [240, 300, 460, 400, 120, 260, 560, 380, 380, 260, 340, 260][i],
}))

function CampaignReach() {
  return (
    <Block>
      <Header title="Campaign reach" description="Last 12 months across all channels" />
      <VerticalBar
        label="Campaign reach by channel, by month"
        data={REACH}
        xKey="month"
        xPreset="categories"
        stacked
        height={210}
        series={[
          { key: 'email', label: 'Email' },
          { key: 'social', label: 'Social' },
          { key: 'search', label: 'Search' },
        ]}
      />
      <div className="flex gap-3">
        <Tile label="Next post" value="Nov 28">
          <Text size="sm" color="subtle">
            3 posts scheduled
          </Text>
        </Tile>
        <Tile label="Plan" value="Growth">
          <Text size="sm" color="subtle">
            Renews monthly
          </Text>
        </Tile>
      </div>
      <Divider />
      <Button appearance="primary">View full report</Button>
    </Block>
  )
}

const STORAGE = [
  { label: 'Design', value: 28.4 },
  { label: 'Video', value: 26.1 },
  { label: 'Docs', value: 9.7 },
]

function TeamGoals() {
  return (
    <Block>
      <Header
        title="Team goals"
        description="Active milestones for Q4"
        end={<Button appearance="secondary">New goal</Button>}
      />
      <Tile label="ACTIVATION" value="8,420">
        <ProgressBar value={60} label="60% of goal" valueLabel formatValue={() => '5,052'} />
      </Tile>
      <Tile label="STORAGE" value="64.2 GB">
        <StackedBar label="Storage by type" segments={STORAGE} formatValue={(n) => `${n} GB`} />
        <ChartLegend series={STORAGE.map((s) => ({ key: s.label, label: s.label }))} />
      </Tile>
      <Divider />
      <Text color="subtle">2 of 4 goals are on track this quarter.</Text>
    </Block>
  )
}

function DeliverySettings() {
  return (
    <Block>
      <Header
        title="Delivery settings"
        description="Set how far and how fast orders go out."
        end={<Button appearance="ghost" startIcon={X} aria-label="Close" />}
      />
      <Field label="Delivery zone">
        <Select placeholder="Choose a zone">
          {['Downtown', 'Eastside', 'Westside'].map((zone) => (
            <Select.Item key={zone} value={zone}>
              {zone}
            </Select.Item>
          ))}
        </Select>
      </Field>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <Text weight="semibold">Maximum distance</Text>
          <Text size="xl" weight="semibold" mono>
            8 km
          </Text>
        </div>
        <Slider
          aria-label="Maximum distance"
          min={1}
          max={25}
          defaultValue={8}
          bounds={false}
          numberInput={false}
        />
        <div className="flex justify-between">
          <Text size="sm" color="subtle">
            1 km (min)
          </Text>
          <Text size="sm" color="subtle">
            25 km (max)
          </Text>
        </div>
      </div>
      <Field label="Courier notes">
        <TextArea placeholder="Add any notes for couriers…" rows={3} />
      </Field>
      <Divider />
      <Button appearance="primary">Save settings</Button>
    </Block>
  )
}

const TARGET = [
  { name: 'Email', value: 9800 },
  { name: 'Social', value: 8600 },
  { name: 'Search', value: 5600 },
]

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <Text color="subtle">{label}</Text>
      <Text weight="semibold">{value}</Text>
    </div>
  )
}

function QuarterlyTarget() {
  return (
    <Block>
      <Gauge
        label="Quarterly target by channel"
        data={TARGET}
        nameKey="name"
        valueKey="value"
        legend={false}
        height={150}
        center={
          <>
            <Text render={<span />} size="sm" color="subtle">
              Quarterly target
            </Text>
            <span className="flex items-center gap-2">
              <Text render={<span />} size="xl" weight="bold" mono className="tabular-nums">
                $24,000
              </Text>
              <Badge color="green" startIcon={TrendingUp}>
                8%
              </Badge>
            </span>
          </>
        }
      />
      <Divider />
      <Row label="Projected finish" value="March 2027" />
      <Divider />
      <Row label="Monthly average" value="$1,250" />
      <Divider />
      <Row label="Top channel" value="Email" />
    </Block>
  )
}

function Notifications() {
  return (
    <Block>
      <Header title="Notifications" description="Choose what you want to hear about." />
      <div className="flex flex-col">
        <Checkbox label="Mentions" description="When someone @mentions you." defaultChecked />
        <Checkbox
          label="Order updates"
          description="Status changes on active orders."
          defaultChecked
        />
        <Checkbox label="Weekly digest" description="A summary every Monday." />
        <Checkbox label="Product news" description="New features and releases." />
      </div>
      <Divider />
      <Button appearance="secondary">Save preferences</Button>
    </Block>
  )
}

const MEMBERS = ['Ana Ruiz', 'Ben Okafor', 'Chloe Park', 'Dev Mehta']

function InviteTeammates() {
  return (
    <Block>
      <Header title="Invite teammates" description="They get access as soon as they accept." />
      <InputGroup>
        <InputGroup.Addon>
          <Icon icon={Mail} />
        </InputGroup.Addon>
        <InputGroup.Input aria-label="Email address" placeholder="name@company.com" />
        <InputGroup.Addon align="inline-end">
          <Button appearance="primary" size="small">
            Invite
          </Button>
        </InputGroup.Addon>
      </InputGroup>
      <Radio.Group aria-label="Role" defaultValue="editor">
        <Radio value="viewer" label="Viewer" description="Can see projects and leave comments." />
        <Radio value="editor" label="Editor" description="Can create and edit anything." />
        <Radio value="admin" label="Admin" description="Also manages billing and members." />
      </Radio.Group>
      <div className="flex items-center gap-2">
        <AvatarGroup size="x-small">
          {MEMBERS.map((name) => (
            <Avatar key={name} name={name} />
          ))}
          <Avatar count={1} />
        </AvatarGroup>
        <Text color="subtle">5 people are already here</Text>
      </div>
    </Block>
  )
}

function FocusMode() {
  return (
    <Block>
      <Header
        title="Focus mode"
        description="Mute notifications while you work."
        end={<Switch aria-label="Focus mode" defaultChecked />}
      />
      <div className="flex flex-wrap gap-2">
        <Token>Deep work</Token>
        <Token>Meetings</Token>
        <Token>Breaks</Token>
      </div>
      <div className="flex flex-col gap-2">
        <Switch inContainer label="Mute mentions" defaultChecked />
        <Switch inContainer label="Hide badges" defaultChecked />
        <Switch inContainer label="Pause email digests" />
      </div>
    </Block>
  )
}

function TwoStep() {
  return (
    <Block>
      <Header
        title="Two-step verification"
        description="Enter the 6-digit code we sent to your phone."
      />
      <OTPInput length={6} defaultValue="482" aria-label="Verification code" />
      <div className="flex items-center gap-1">
        <Text color="subtle">Didn't get it?</Text>
        <Link render={<button type="button" />}>Resend code</Link>
      </div>
      <Button appearance="primary">Verify</Button>
    </Block>
  )
}

/**
 * In the order the wall drops them into its shortest column, which at four
 * columns gives the Figma end state's columns exactly.
 */
export const WALL: readonly WallBlock[] = [
  {
    key: 'campaign-reach',
    label: 'Mauve Purple',
    theme: { neutral: 'mauve', primary: 'purple' },
    Block: CampaignReach,
  },
  { key: 'team-goals', label: 'Default', theme: {}, Block: TeamGoals },
  {
    key: 'delivery-settings',
    label: 'Slate Blue',
    theme: { neutral: 'slate', primary: 'blue' },
    Block: DeliverySettings,
  },
  {
    key: 'quarterly-target',
    label: 'Olive Green Dark',
    theme: { neutral: 'olive', primary: 'green', dark: true },
    Block: QuarterlyTarget,
  },
  { key: 'notifications', label: 'Dark', theme: { dark: true }, Block: Notifications },
  {
    key: 'invite-teammates',
    label: 'Slate Blue Round',
    theme: { neutral: 'slate', primary: 'blue', radius: 'round' },
    Block: InviteTeammates,
  },
  { key: 'focus-mode', label: 'Red', theme: { primary: 'red' }, Block: FocusMode },
  {
    key: 'two-step',
    label: 'Mauve Purple Sharp',
    theme: { neutral: 'mauve', primary: 'purple', radius: 'sharp' },
    Block: TwoStep,
  },
]
