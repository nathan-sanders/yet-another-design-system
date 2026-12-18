import { AudioLines, ChevronDown, Copy, Plus, RefreshCw, ThumbsDown, ThumbsUp } from 'lucide-react'

import { AreaSeries } from '../../../src/components/AreaSeries'
import { AspectRatio } from '../../../src/components/AspectRatio'
import { Avatar } from '../../../src/components/Avatar'
import { Banner as BannerMessage } from '../../../src/components/Banner'
import { Button } from '../../../src/components/Button'
import { Carousel } from '../../../src/components/Carousel'
import { ChatComposer, ChatMessage, ThoughtProcess, ToolCall } from '../../../src/components/Chat'
import { Mark } from '../../../src/components/Chat/story-mark'
import { HeatMap } from '../../../src/components/HeatMap'
import { LineSeries } from '../../../src/components/LineSeries'
import { Menu } from '../../../src/components/Menu'
import { MetricCard, MetricGrid } from '../../../src/components/Metric'
import { Skeleton } from '../../../src/components/Skeleton'
import { Tabs } from '../../../src/components/Tabs'
import { Text } from '../../../src/components/Text'
import { Block, Header } from '../../blocks/kit'

/**
 * Eight cards from the Customize showcase on `↪ Doc site` (`40006666:53299`),
 * built from real components at their 408px showcase width — Revenue is one of
 * the two 841px span cards. Controls are presentational: they hold their own
 * state, and nothing here talks to a network.
 */

/** `count` consecutive ISO dates from `start`, in UTC, for a chart's x axis. */
function days(start: string, count: number): string[] {
  const first = Date.parse(`${start}T00:00:00Z`)
  return Array.from({ length: count }, (_, i) =>
    new Date(first + i * 864e5).toISOString().slice(0, 10),
  )
}

export function EmptyState() {
  return (
    <Block>
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <Button appearance="secondary" startIcon={Plus} aria-label="New project" />
        <div className="flex flex-col gap-1">
          <Text size="lg" weight="semibold">
            Start a new project
          </Text>
          <Text color="subtle">Create a board, invite your team and plan the first sprint.</Text>
        </div>
        <Button appearance="primary">Create project</Button>
      </div>
    </Block>
  )
}

/** Figma's 30 days, Oct 27 to Nov 25, read off the chart. */
const VISITORS_30 = [
  2540, 2510, 2320, 2200, 2350, 2580, 2560, 2440, 2480, 2780, 2990, 2950, 2760, 2780, 2960, 3110,
  3000, 2900, 3050, 3360, 3550, 3460, 3400, 3520, 3770, 3840, 3700, 3600, 3820, 4200,
]
const SIGNUPS_30 = [
  700, 660, 720, 830, 880, 800, 730, 780, 880, 890, 820, 790, 900, 1060, 1080, 1010, 1000, 1100,
  1170, 1140, 1060, 1090, 1310, 1330, 1290, 1300, 1460, 1520, 1470, 1400,
]
/** The sixty days before them, for the 90-day tab: a slower climb to the same start. */
const VISITORS_90 = [
  ...Array.from({ length: 60 }, (_, i) => 1700 + i * 13 + ((i * 37) % 11) * 22),
  ...VISITORS_30,
]
const SIGNUPS_90 = [
  ...Array.from({ length: 60 }, (_, i) => 420 + i * 4 + ((i * 53) % 7) * 18),
  ...SIGNUPS_30,
]
const TRAFFIC = days('2026-08-28', 90).map((date, i) => ({
  date,
  visitors: VISITORS_90[i],
  signups: SIGNUPS_90[i],
}))
const RANGES = [
  { value: '7', label: '7 days' },
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
]

export function SiteTraffic() {
  return (
    <Block>
      <Header title="Site traffic" description="Visitors and sign-ups over the last 30 days." />
      <Tabs defaultValue="30" className="flex flex-col gap-4">
        <Tabs.List aria-label="Date range">
          {RANGES.map((range) => (
            <Tabs.Tab key={range.value} value={range.value}>
              {range.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {RANGES.map((range) => (
          <Tabs.Panel key={range.value} value={range.value}>
            <LineSeries
              label={`Visitors and sign-ups per day, last ${range.label}`}
              data={TRAFFIC.slice(-Number(range.value))}
              xKey="date"
              xPreset="days"
              showPoints={false}
              yLines={6}
              height={304}
              series={[
                { key: 'visitors', label: 'Visitors' },
                { key: 'signups', label: 'Sign-ups' },
              ]}
            />
          </Tabs.Panel>
        ))}
      </Tabs>
    </Block>
  )
}

const MODELS = [
  { value: 'opus', label: 'Opus 5' },
  { value: 'sonnet', label: 'Sonnet 5' },
  { value: 'haiku', label: 'Haiku 4.5' },
]

function ModelPicker() {
  return (
    <Menu>
      <Menu.Trigger
        render={
          <Button appearance="ghost" size="small" endIcon={ChevronDown}>
            Opus 5
          </Button>
        }
      />
      <Menu.Popup align="end">
        <Menu.Group>
          <Menu.RadioGroup defaultValue="opus">
            {MODELS.map((model) => (
              <Menu.RadioItem key={model.value} value={model.value}>
                {model.label}
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Group>
      </Menu.Popup>
    </Menu>
  )
}

export function AskYak() {
  return (
    <Block>
      <Header title="Ask Yak" description="Your assistant, inside any page." />
      <div role="log" aria-label="Conversation with Yak" className="flex flex-col gap-3">
        <ChatMessage
          direction="sent"
          sender="You"
          avatar={<Avatar size="small" src="/customize/avatar.png" name="Nathan Sanders" />}
          metadata={<ChatMessage.Metadata status="read" timestamp="12:30 PM" />}
        >
          <ChatMessage.Bubble>How did orders do last week?</ChatMessage.Bubble>
        </ChatMessage>
        {/* Figma's `Agent Reply`: the thought row, the reply, its metadata and
            the mark, a 4px stack. */}
        <div className="flex flex-col gap-1">
          <ThoughtProcess label="Thought for 4s">
            <ToolCall status="done">Read last week's orders</ToolCall>
            <ToolCall status="done">Compared with the week before</ToolCall>
          </ThoughtProcess>
          <ChatMessage
            sender="Yak"
            layout="fill"
            metadata={
              <ChatMessage.Metadata
                timestamp="12:30 PM"
                actions={
                  <>
                    <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy" />
                    <Button
                      appearance="ghost"
                      size="small"
                      startIcon={RefreshCw}
                      aria-label="Regenerate"
                    />
                    <Button
                      appearance="ghost"
                      size="small"
                      startIcon={ThumbsUp}
                      aria-label="Good response"
                    />
                    <Button
                      appearance="ghost"
                      size="small"
                      startIcon={ThumbsDown}
                      aria-label="Bad response"
                    />
                  </>
                }
              />
            }
          >
            <ChatMessage.Bubble appearance="ghost">
              48 orders, up 12% on the week before. Email drove most of them, and two were refunded.
            </ChatMessage.Bubble>
          </ChatMessage>
          <div className="p-3 text-content-emphasized">
            <Mark />
          </div>
        </div>
      </div>
      <ChatComposer
        aria-label="Follow-up"
        placeholder="Ask a follow-up…"
        size="small"
        actions={<Button appearance="ghost" size="small" startIcon={Plus} aria-label="Attach" />}
        endActions={
          <>
            <ModelPicker />
            <Button appearance="ghost" size="small" startIcon={AudioLines} aria-label="Voice" />
          </>
        }
      />
    </Block>
  )
}

export function WeeklyReport() {
  return (
    <Block>
      <Header title="Weekly report" description="Putting your summary together…" />
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Skeleton.Text />
          <Skeleton.Text className="w-40" />
        </div>
      </div>
      <Skeleton className="h-24 w-full" />
      <div className="flex flex-col gap-2">
        <Skeleton.Text />
        <Skeleton.Text />
        <Skeleton.Text className="w-55" />
      </div>
    </Block>
  )
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const HOURS = Array.from({ length: 24 }, (_, h) =>
  h === 0 ? '12AM' : h === 12 ? '12PM' : String(h % 12),
)
/**
 * Figma's cells as steps of the A ramp (1–10), hour by step, per day; an hour
 * left out is an empty cell. Saturday is read off the drawing.
 */
const STEPS: Record<string, Record<number, number>> = {
  Sun: { 8: 2, 9: 2, 10: 3, 11: 2, 12: 2, 13: 3, 14: 3, 15: 3, 16: 2 },
  Mon: {
    6: 2,
    7: 3,
    8: 3,
    9: 5,
    10: 7,
    11: 5,
    12: 5,
    13: 4,
    14: 2,
    15: 2,
    16: 4,
    17: 3,
    18: 2,
    20: 2,
    21: 2,
  },
  Tue: {
    5: 2,
    6: 3,
    7: 4,
    8: 5,
    9: 6,
    10: 8,
    11: 10,
    12: 7,
    13: 6,
    14: 4,
    17: 4,
    18: 6,
    19: 9,
    20: 4,
    21: 2,
    22: 2,
  },
  Wed: {
    4: 2,
    7: 2,
    8: 2,
    9: 2,
    10: 3,
    11: 3,
    12: 6,
    13: 7,
    14: 5,
    15: 2,
    17: 2,
    18: 3,
    19: 4,
    20: 8,
    21: 2,
  },
  Thu: { 6: 2, 7: 2, 9: 2, 10: 2, 11: 6, 12: 2, 15: 2, 16: 3, 17: 2, 19: 2 },
  Fri: { 5: 2, 6: 5, 7: 4, 8: 2, 10: 6, 11: 2, 14: 2, 16: 2, 17: 3, 18: 4, 19: 2, 21: 2 },
  Sat: { 6: 2, 7: 2, 10: 2, 11: 2, 13: 2, 14: 5, 15: 2 },
}
/** Forty engagements a step, so the scale's 40–400 lands each cell on its Figma step. */
const ENGAGEMENT = WEEKDAYS.map((day) =>
  HOURS.map((_, hour) => {
    const step = STEPS[day]?.[hour]
    return step === undefined ? null : step * 40
  }),
)

export function BestTimeToPost() {
  return (
    <Block>
      <Header title="Best time to post" description="Engagement by day and hour, last 90 days." />
      <HeatMap
        label="Engagement by day of the week and hour of the day, last 90 days"
        rows={WEEKDAYS}
        columns={HOURS}
        values={ENGAGEMENT}
        min={40}
        max={400}
        cellHeight={34}
        columnLabelEvery={4}
        legend={{ start: 'Fewer', end: 'More' }}
        valueLabel="Engagements"
      />
    </Block>
  )
}

const TEMPLATES = [
  { src: '/customize/street-corn.png', alt: 'Grilled street corn with lime' },
  { src: '/customize/salad-bowls.png', alt: 'A table of salad bowls' },
  { src: '/customize/bento-lunch.png', alt: 'Bento lunch boxes' },
  { src: '/customize/mango-shaved-ice.png', alt: 'Mango shaved ice' },
]

export function FeaturedTemplates() {
  return (
    <Block>
      <Header
        title="Featured templates"
        description="Start from a layout the team already likes."
      />
      <Carousel aria-label="Featured templates">
        {TEMPLATES.map((template) => (
          <AspectRatio
            key={template.src}
            ratio="16/9"
            fit="cover"
            className="overflow-hidden rounded-container-outer"
          >
            <img src={template.src} alt={template.alt} />
          </AspectRatio>
        ))}
      </Carousel>
    </Block>
  )
}

/**
 * Figma's Banner is the card itself, with no Card round it, so this one is not
 * a `Block`.
 */
export function Banner() {
  return (
    <BannerMessage
      type="warning"
      title="Your trial ends in 3 days"
      action={
        <Button appearance="overlay" size="small">
          Add payment
        </Button>
      }
      onDismiss={() => {}}
      dismissLabel="Dismiss"
    >
      Add a payment method to keep your workspace.
    </BannerMessage>
  )
}

/** Figma's January, read off the chart, in dollars a day. */
const ONLINE = [
  1320, 1860, 1420, 1870, 1210, 1680, 750, 1320, 550, 1260, 800, 1750, 1210, 1650, 1080, 1080, 1940,
  1350, 1350, 1810, 920, 1380, 620, 620, 1110, 1110, 550, 1220, 440, 1110, 1110,
]
const IN_STORE = [
  1210, 1810, 990, 1570, 930, 1510, 500, 1260, 550, 1080, 620, 1200, 550, 1230, 680, 680, 1260, 770,
  770, 1450, 750, 1380, 440, 440, 870, 870, 440, 920, 440, 870, 440,
]
const SALES = days('2026-01-01', 31).map((date, i) => ({
  date,
  online: ONLINE[i],
  inStore: IN_STORE[i],
}))

export function Revenue() {
  return (
    <Block>
      <Header title="Revenue" description="Gross sales by channel through January." />
      <MetricGrid columns={3}>
        <MetricCard label="Gross sales" value="$48.2k" trend={8} />
        <MetricCard label="Orders" value="1,284" trend={12} />
        <MetricCard label="Avg. order" value="$37.50" trend={-2} />
      </MetricGrid>
      <AreaSeries
        label="Gross sales per day by channel, January"
        data={SALES}
        xKey="date"
        xPreset="days"
        height={304}
        series={[
          { key: 'online', label: 'Online' },
          { key: 'inStore', label: 'In store' },
        ]}
      />
    </Block>
  )
}
