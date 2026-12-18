import type { ComponentType } from 'react'

import { Heading, Text } from '../../src/components/Text'
import { BlockFloating } from '../blocks/kit'
import {
  CampaignReach,
  DeliverySettings,
  FocusMode,
  InviteTeammates,
  Notifications,
  QuarterlyTarget,
  TeamGoals,
  TwoStep,
} from '../home/blocks'
import {
  BrandHealth,
  ExportReport,
  Help,
  Install,
  LaunchChecklist,
  RecentActivity,
  ShareLink,
  Toast,
  TopRegions,
} from '../customize/cards/c'
import {
  AssignReviewers,
  ChannelMix,
  EditProduct,
  PublishDate,
  RecentOrders,
  StorageByFolder,
  UploadAssets,
} from '../customize/cards/b'
import {
  AskYak,
  Banner,
  BestTimeToPost,
  EmptyState,
  FeaturedTemplates,
  Revenue,
  SiteTraffic,
  WeeklyReport,
} from '../customize/cards/a'

/**
 * The Customize page, from the Doc site's Customize frame (`40006666:53299`):
 * a showcase of as many components and charts as fit, in three columns, then
 * a row of wider cards, all repainting as the Customize panel beside the page
 * changes the theme. The panel lives in the shell (`SiteShell`), since its
 * App frame, Page and Navigation options redraw the shell too.
 *
 * How many columns is the page's own width, not the window's (the panel
 * takes 384 of it): Figma's three from 66rem, about 340px a card; below that
 * the same cards in the same order flow into two CSS columns, then one. The page stops at
 * Figma's showcase width, 1274, so a wide window doesn't stretch the cards.
 */

const COLUMNS: readonly (readonly ComponentType[])[] = [
  [
    CampaignReach,
    EmptyState,
    Notifications,
    SiteTraffic,
    AskYak,
    WeeklyReport,
    BestTimeToPost,
    FeaturedTemplates,
    Banner,
  ],
  [
    DeliverySettings,
    QuarterlyTarget,
    FocusMode,
    ChannelMix,
    InviteTeammates,
    UploadAssets,
    EditProduct,
    AssignReviewers,
    StorageByFolder,
  ],
  [
    TeamGoals,
    RecentActivity,
    Help,
    TopRegions,
    LaunchChecklist,
    Install,
    TwoStep,
    ShareLink,
    ExportReport,
    Toast,
  ],
]

export function Customize() {
  return (
    <BlockFloating.Provider value={false}>
      <div className="@container mx-auto flex w-full max-w-318.5 flex-col gap-4">
        <header className="flex flex-col gap-1">
          <Heading level={1} size="2xl" weight="bold">
            Customize
          </Heading>
          <Text color="subtle">
            Changes preview on this page only, including the shell around it. Copy theme.css to take
            them with you.
          </Text>
        </header>

        {/* From 66rem, Figma's three columns exactly. Narrower, each column
          is `display: contents`, so its cards flow into CSS columns in the
          same order, and the last card's margin comes back off so the gap to
          the Spans grid stays the page's 16. */}
        <div className="-mb-6 gap-6 @[42rem]:columns-2 @[66rem]:mb-0 @[66rem]:grid @[66rem]:columns-auto @[66rem]:grid-cols-3 @[66rem]:items-start">
          {COLUMNS.map((cards, i) => (
            <div key={i} className="contents @[66rem]:flex @[66rem]:flex-col @[66rem]:gap-6">
              {cards.map((Card, j) => (
                <div key={j} className="mb-6 break-inside-avoid @[66rem]:mb-0">
                  <Card />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Figma's Spans grid: the same three columns, with the table and the
          area chart each taking two. At two columns, dense packing moves Brand
          health up beside Publish date rather than leaving a hole. */}
        <div className="grid grid-flow-row-dense grid-cols-1 items-start gap-6 @[42rem]:grid-cols-2 @[66rem]:grid-cols-3">
          <PublishDate />
          <div className="@[42rem]:col-span-2">
            <RecentOrders />
          </div>
          <div className="@[42rem]:col-span-2">
            <Revenue />
          </div>
          <BrandHealth />
        </div>
      </div>
    </BlockFloating.Provider>
  )
}
