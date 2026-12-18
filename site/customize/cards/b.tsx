import { useId } from 'react'

import { Badge } from '../../../src/components/Badge'
import { Breadcrumbs } from '../../../src/components/Breadcrumbs'
import { Button } from '../../../src/components/Button'
import { DatePicker } from '../../../src/components/Calendar'
import { Combobox, type ComboboxItemData } from '../../../src/components/Combobox'
import { Donut } from '../../../src/components/Donut'
import { Field } from '../../../src/components/Field'
import { FileInput } from '../../../src/components/FileInput'
import { Input } from '../../../src/components/Input'
import { NumberInput } from '../../../src/components/NumberInput'
import { Pagination } from '../../../src/components/Pagination'
import { ProgressBar } from '../../../src/components/ProgressBar'
import { Select } from '../../../src/components/Select'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { TreeMap, type TreeMapGroup } from '../../../src/components/TreeMap'
import { Block, Header } from '../../blocks/kit'

/**
 * Seven of the Customize showcase's cards (`40006666:53299`), drawn there 408
 * wide except Recent orders, which spans two columns (841). Real components,
 * so each card follows the library and the page's theme as they change.
 */

/* ------------------------------------------------------------ Channel mix */

/** Shares of this month's revenue, read off the Figma ring. */
const CHANNELS = [
  { channel: 'Email', share: 50 },
  { channel: 'Social', share: 24 },
  { channel: 'Search', share: 13 },
  { channel: 'Direct', share: 5 },
  { channel: 'Referral', share: 4 },
  { channel: 'Other', share: 4 },
]

export function ChannelMix() {
  return (
    <Block>
      <Header title="Channel mix" description="Where this month’s revenue came from." />
      <Donut
        label="Share of this month’s revenue by channel, in percent"
        data={CHANNELS}
        nameKey="channel"
        valueKey="share"
        height={264}
      />
    </Block>
  )
}

/* ---------------------------------------------------------- Upload assets */

export function UploadAssets() {
  return (
    <Block>
      <Header title="Upload assets" description="Images, video and PDFs up to 50 MB." />
      <FileInput
        mode="dropzone"
        multiple
        accept="image/*,video/*,.pdf"
        maxSize={50 * 1024 * 1024}
        placeholder="Drag files here or browse"
        aria-label="Upload assets"
      />
      <div className="flex flex-col gap-4">
        <ProgressBar label="hero-banner.png" value={72} valueLabel />
        <ProgressBar label="launch-teaser.mp4" value={null} />
        <ProgressBar
          label="brand-guide.pdf"
          type="success"
          value={100}
          valueLabel
          formatValue={() => 'Done'}
        />
        <ProgressBar
          label="old-logo.svg"
          type="danger"
          value={100}
          valueLabel
          formatValue={() => 'Too large'}
        />
      </div>
    </Block>
  )
}

/* ----------------------------------------------------------- Edit product */

export function EditProduct() {
  const stockLabel = useId()
  return (
    <Block>
      <Breadcrumbs>
        <Breadcrumbs.Item>Products</Breadcrumbs.Item>
        <Breadcrumbs.Item>Plants</Breadcrumbs.Item>
        <Breadcrumbs.Item>Monstera</Breadcrumbs.Item>
      </Breadcrumbs>
      <Header title="Edit product" description="Changes go live when you save." />
      <Field label="Product name">
        <Input defaultValue="Monstera deliciosa" />
      </Field>
      <div className="flex items-center gap-3">
        <Text id={stockLabel} color="subtle" className="min-w-0 flex-1">
          Units in stock
        </Text>
        <div className="w-70 shrink-0">
          <NumberInput aria-labelledby={stockLabel} defaultValue={24} min={0} />
        </div>
      </div>
      <Button appearance="primary">Save product</Button>
    </Block>
  )
}

/* ------------------------------------------------------- Assign reviewers */

const PEOPLE: ComboboxItemData[] = [
  { value: 'ada', label: 'Ada Lovelace', description: 'Design' },
  { value: 'grace', label: 'Grace Hopper', description: 'Engineering' },
  { value: 'alan', label: 'Alan Turing', description: 'Engineering' },
  { value: 'katherine', label: 'Katherine Johnson', description: 'Research' },
]

export function AssignReviewers() {
  return (
    <Block>
      <Header title="Assign reviewers" description="Everyone picked gets a review request." />
      <Combobox
        multiple
        items={PEOPLE}
        // Matched by identity, so the chosen rows are the list's own objects.
        defaultValue={[PEOPLE[0], PEOPLE[1]]}
        placeholder="Add people…"
        aria-label="Reviewers"
      />
    </Block>
  )
}

/* ------------------------------------------------------ Storage by folder */

/**
 * 64.2 GB in three folders, each tile sized to its area in the Figma map
 * (a 12 × 8 grid split into equal thirds).
 */
const FOLDERS: TreeMapGroup[] = [
  {
    key: 'design',
    label: 'Design',
    tiles: [
      { name: 'Brand', value: 10 },
      { name: 'Social', value: 6 },
      { name: 'Icons', value: 5.4 },
    ],
  },
  {
    key: 'video',
    label: 'Video',
    tiles: [
      { name: 'Ads', value: 5.4 },
      { name: 'Reels', value: 5.4 },
      { name: 'UI', value: 4 },
      { name: 'Shorts', value: 3.3 },
      { name: 'Stories', value: 3.3 },
    ],
  },
  {
    key: 'docs',
    label: 'Docs',
    tiles: [
      { name: 'Guides', value: 6.7 },
      { name: 'Specs', value: 6 },
      { name: 'Notes', value: 3.3 },
      { name: 'Legal', value: 2 },
      { name: 'Briefs', value: 2 },
      { name: 'Archive', value: 1.4 },
    ],
  },
]

export function StorageByFolder() {
  return (
    <Block>
      <Header title="Storage by folder" description="What’s taking up your 64.2 GB." />
      <TreeMap
        label="Storage used by folder, in gigabytes"
        groups={FOLDERS}
        height={288}
        formatValue={(n) => `${n} GB`}
      />
    </Block>
  )
}

/* ---------------------------------------------------------- Recent orders */

type Status = 'Paid' | 'Pending' | 'Refunded' | 'Failed' | 'Shipped'

const STATUS_COLOR = {
  Paid: 'green',
  Pending: 'amber',
  Refunded: 'neutral',
  Failed: 'red',
  Shipped: 'blue',
} as const satisfies Record<Status, string>

interface Order {
  id: string
  customer: string
  channel: string
  status: Status
  date: string
  total: string
}

const ORDERS: Order[] = [
  {
    id: '1048',
    customer: 'Ada Lovelace',
    channel: 'Email',
    status: 'Paid',
    date: 'Nov 24',
    total: '$128.00',
  },
  {
    id: '1047',
    customer: 'Grace Hopper',
    channel: 'Social',
    status: 'Pending',
    date: 'Nov 24',
    total: '$64.50',
  },
  {
    id: '1046',
    customer: 'Alan Turing',
    channel: 'Search',
    status: 'Paid',
    date: 'Nov 23',
    total: '$212.00',
  },
  {
    id: '1045',
    customer: 'Katherine Johnson',
    channel: 'Email',
    status: 'Refunded',
    date: 'Nov 22',
    total: '$39.00',
  },
  {
    id: '1044',
    customer: 'Linus Torvalds',
    channel: 'Direct',
    status: 'Failed',
    date: 'Nov 22',
    total: '$90.00',
  },
  {
    id: '1043',
    customer: 'Margaret Hamilton',
    channel: 'Referral',
    status: 'Paid',
    date: 'Nov 21',
    total: '$156.25',
  },
  {
    id: '1042',
    customer: 'Hedy Lamarr',
    channel: 'Social',
    status: 'Shipped',
    date: 'Nov 20',
    total: '$74.00',
  },
  {
    id: '1041',
    customer: 'Grace Hopper',
    channel: 'Email',
    status: 'Paid',
    date: 'Nov 19',
    total: '$58.00',
  },
  {
    id: '1040',
    customer: 'Dorothy Vaughan',
    channel: 'Search',
    status: 'Pending',
    date: 'Nov 19',
    total: '$120.40',
  },
  {
    id: '1039',
    customer: 'Ada Lovelace',
    channel: 'Direct',
    status: 'Shipped',
    date: 'Nov 18',
    total: '$33.75',
  },
]

const ORDER_COLUMNS: TableColumn<Order>[] = [
  // The number alone in the data: a literal `#1048` reads as a hex color to the lint.
  { key: 'id', header: 'Order', width: pixel(96), renderCell: (order) => `#${order.id}` },
  { key: 'customer', header: 'Customer', width: proportional(1) },
  { key: 'channel', header: 'Channel', width: pixel(120) },
  {
    key: 'status',
    header: 'Status',
    width: pixel(120),
    renderCell: (order) => <Badge color={STATUS_COLOR[order.status]}>{order.status}</Badge>,
  },
  { key: 'date', header: 'Date', width: pixel(120), numeric: true },
  { key: 'total', header: 'Total', width: pixel(110), numeric: true },
]

export function RecentOrders() {
  return (
    <Block>
      <Header title="Recent orders" description="The latest orders across every store." />
      <Table
        label="Recent orders"
        columns={ORDER_COLUMNS}
        data={ORDERS}
        idKey="id"
        density="compact"
        dividers="grid"
      />
      <Pagination totalItems={48} aria-label="Recent orders pages" />
    </Block>
  )
}

/* ----------------------------------------------------------- Publish date */

const DATES = [
  { value: '2026-12-03', label: 'Thu, Dec 3, 2026' },
  { value: '2026-12-04', label: 'Fri, Dec 4, 2026' },
  { value: '2026-12-07', label: 'Mon, Dec 7, 2026' },
]

export function PublishDate() {
  return (
    <Block>
      <Header title="Publish date" description="Pick the day this post goes live." />
      <Field label="Goes live on">
        <Select defaultValue="2026-12-03">
          {DATES.map((date) => (
            <Select.Item key={date.value} value={date.value}>
              {date.label}
            </Select.Item>
          ))}
        </Select>
      </Field>
      <DatePicker
        defaultValue={new Date(2026, 11, 3)}
        monthHeader="picker"
        locale="en-US"
        aria-label="Publish date"
        className="self-start"
      />
    </Block>
  )
}
