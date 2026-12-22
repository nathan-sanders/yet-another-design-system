import { ChevronDown, SlidersHorizontal, Star, Tag } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'

import { Button, Radio, SegmentedControl, Switch, Text } from 'yet-another-design-system'

import {
  applyFilters,
  noFilters,
  prices,
  ratings,
  resultsLabel,
  sorts,
  times,
  type Filters,
  type Price,
  type Sort,
} from '../data/filters'
import type { Store } from '../data/types'
import type { StoreFilters } from '../state/useStoreFilters'
import { Scroller } from './Scroller'
import { Sheet } from './Sheet'

const score = (n: number) => n.toFixed(1)

/**
 * The row of filters over Home and Category results, with the two sheets it
 * opens. `stores` is what they filter, for "Show 3 results". A chip says what
 * the sheet set it to: "Over 4.8".
 */
export function FilterBar({
  stores,
  filters: { filters, apply, sheet, setSheet },
  before,
}: {
  stores: Store[]
  filters: StoreFilters
  /** More chips, after the first button. */
  before?: ReactNode
}) {
  const price = prices.find((p) => p.value === filters.price)!
  // What no chip shows, this button does.
  const more = filters.sort !== 'recommended' || filters.freeDelivery
  return (
    <>
      <Scroller label="Filters" gap="gap-2">
        <li>
          <Button
            appearance={more ? 'primary' : 'secondary'}
            startIcon={SlidersHorizontal}
            aria-label={more ? 'Filter and sort, on' : 'Filter and sort'}
            aria-haspopup="dialog"
            onClick={() => setSheet('filters')}
          />
        </li>
        {before}
        <Chip
          on={filters.rating > 0}
          icon={Star}
          onClick={() => apply({ rating: filters.rating > 0 ? 0 : 4.5 })}
        >
          Over {score(filters.rating || 4.5)}
        </Chip>
        <Chip
          on={filters.minutes > 0}
          onClick={() => apply({ minutes: filters.minutes > 0 ? 0 : 30 })}
        >
          Under {filters.minutes || 30} min
        </Chip>
        <li className="shrink-0">
          <Button
            appearance={filters.price === 'any' ? 'secondary' : 'primary'}
            endIcon={ChevronDown}
            aria-label={filters.price === 'any' ? 'Price' : `Price, ${price.chip}`}
            aria-haspopup="dialog"
            onClick={() => setSheet('price')}
          >
            {price.chip}
          </Button>
        </li>
        <Chip on={filters.deals} icon={Tag} onClick={() => apply({ deals: !filters.deals })}>
          Deals
        </Chip>
      </Scroller>

      <Sheet
        title="Filter and sort"
        open={sheet === 'filters'}
        onOpenChange={(open) => setSheet(open ? 'filters' : undefined)}
      >
        <FilterForm stores={stores} from={filters} onShow={apply} />
      </Sheet>
      <Sheet
        title="Price"
        open={sheet === 'price'}
        onOpenChange={(open) => setSheet(open ? 'price' : undefined)}
      >
        <PriceForm stores={stores} from={filters} onShow={apply} />
      </Sheet>
    </>
  )
}

export function Chip({
  on,
  icon,
  onClick,
  children,
}: {
  on: boolean
  icon?: typeof Star
  onClick: () => void
  children: ReactNode
}) {
  return (
    <li className="shrink-0">
      <Button
        appearance={on ? 'primary' : 'secondary'}
        startIcon={icon}
        aria-pressed={on}
        onClick={onClick}
      >
        {children}
      </Button>
    </li>
  )
}

interface FormProps {
  stores: Store[]
  from: Filters
  onShow: (next: Filters) => void
}

/**
 * Filter and sort (`40006603:2838`). Nothing behind it changes until "Show",
 * so closing it any other way leaves things as they were.
 */
function FilterForm({ stores, from, onShow }: FormProps) {
  const [draft, setDraft] = useState(from)
  const set = (next: Partial<Filters>) => setDraft((now) => ({ ...now, ...next }))
  const sortId = useId()
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Text weight="semibold" id={sortId}>
          Sort by
        </Text>
        <Radio.Group
          aria-labelledby={sortId}
          value={draft.sort}
          onValueChange={(sort) => set({ sort: sort as Sort })}
        >
          {sorts.map((s) => (
            <Radio key={s.value} value={s.value} label={s.label} />
          ))}
        </Radio.Group>
      </div>
      <Steps
        label="Rating"
        value={draft.rating}
        steps={ratings}
        say={(n) => `${score(n)}+`}
        onChange={(rating) => set({ rating })}
      />
      <Steps
        label="Delivery time"
        value={draft.minutes}
        steps={times}
        say={(n) => `${n} min`}
        onChange={(minutes) => set({ minutes })}
      />
      <div className="flex flex-col gap-3">
        <Switch
          label="Has deals"
          checked={draft.deals}
          onCheckedChange={(deals) => set({ deals })}
        />
        <Switch
          label="$0 delivery fee"
          checked={draft.freeDelivery}
          onCheckedChange={(freeDelivery) => set({ freeDelivery })}
        />
      </div>
      <Actions
        // Price has its own sheet, so resetting this one leaves it.
        onReset={() => setDraft({ ...noFilters, price: from.price })}
        count={applyFilters(stores, draft).length}
        onShow={() => onShow(draft)}
      />
    </div>
  )
}

function PriceForm({ stores, from, onShow }: FormProps) {
  const [price, setPrice] = useState(from.price)
  const draft = { ...from, price }
  return (
    <div className="flex flex-col gap-4">
      <Radio.Group
        aria-label="Price"
        value={price}
        onValueChange={(next) => setPrice(next as Price)}
      >
        {prices.map((p) => (
          <Radio key={p.value} value={p.value} label={p.label} />
        ))}
      </Radio.Group>
      <Actions
        onReset={() => setPrice('any')}
        count={applyFilters(stores, draft).length}
        onShow={() => onShow(draft)}
      />
    </div>
  )
}

function Steps({
  label,
  value,
  steps,
  say,
  onChange,
}: {
  label: string
  value: number
  steps: number[]
  say: (step: number) => string
  onChange: (step: number) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <Text weight="semibold" aria-hidden>
        {label}
      </Text>
      <SegmentedControl
        aria-label={label}
        layout="fill"
        value={String(value)}
        onValueChange={(next) => onChange(Number(next))}
      >
        {steps.map((step) => (
          <SegmentedControl.Item key={step} value={String(step)}>
            {step === 0 ? 'Any' : say(step)}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>
    </div>
  )
}

/** Reset, and a Show that counts: under every sheet that filters. */
export function Actions({
  count,
  onReset,
  onShow,
}: {
  count: number
  onReset: () => void
  onShow: () => void
}) {
  return (
    <div className="flex gap-2">
      <Button size="large" appearance="secondary" onClick={onReset}>
        Reset
      </Button>
      <Button size="large" className="flex-1" onClick={onShow}>
        Show {resultsLabel(count)}
      </Button>
    </div>
  )
}
