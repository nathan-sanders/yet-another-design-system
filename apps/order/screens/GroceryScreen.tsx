import { Search, SearchX, ShoppingBasket, ShoppingCart } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { Link as RouterLink, useLocation, useSearchParams } from 'react-router'

import { Button, Card, cn, Heading, Input, Switch } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { Chip } from '../components/FilterBar'
import { FloatingBar } from '../components/Footer'
import { ProductTile } from '../components/ItemCard'
import { Scroller } from '../components/Scroller'
import { FavoriteButton } from '../components/StoreCard'
import { TopBar } from '../components/TopBar'
import { resultsLabel } from '../data/filters'
import { aisles, boughtBefore, findGroceries, inAisle, SHOWN } from '../data/groceries'
import type { MenuItem, Store } from '../data/types'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { feeLabel } from '../state/pricing'
import { Message } from './Message'

/**
 * Grocery store (`40006546:1652`), which Store shows for Green Basket Market.
 * `?aisle=` is the one open, `?q=` a search of the store, and `?all=` the
 * section, `again` or `aisle`, that "See all" opened.
 */
export function GroceryPage({ store }: { store: Store }) {
  useTitle(store.name)
  const { count, orders, substitutions, setSubstitutions } = useOrder()
  const location = useLocation()
  const back = backFrom(location, '/home')
  const [params, setParams] = useSearchParams()

  const aisle = aisles.find((a) => a.id === params.get('aisle')) ?? aisles[0]!
  const query = params.get('q') ?? ''
  const all = params.get('all')
  const again = boughtBefore(orders)

  /** Sets what is given and drops what is empty. */
  const change = (next: Record<string, string>) =>
    setParams(
      (now) => {
        const params = new URLSearchParams(now)
        for (const [key, value] of Object.entries(next)) {
          if (value) params.set(key, value)
          else params.delete(key)
        }
        return params
      },
      { replace: true, preventScrollReset: true, state: location.state },
    )
  const toggle = (section: string) => change({ all: all === section ? '' : section })

  return (
    <main className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-5 px-4 pt-2 pb-8">
        <TopBar
          title={store.name}
          detail={[
            ...store.tags,
            `${store.minutes}–${store.minutes + 10} min`,
            feeLabel(store.deliveryFee),
          ].join(' · ')}
          to={back}
          back={back === '/home' ? 'Back to Home' : 'Back'}
        >
          <FavoriteButton store={store} size="large" appearance="ghost" />
        </TopBar>

        <Input
          type="search"
          size="large"
          aria-label={`Search ${store.name}`}
          placeholder={`Search ${store.name}`}
          value={query}
          onValueChange={(q) => change({ q })}
        />

        {query.trim() ? (
          <Results query={query} onClear={() => change({ q: '' })} />
        ) : (
          <>
            <Scroller label="Aisles" gap="gap-2">
              {aisles.map((a) => (
                <Chip
                  key={a.id}
                  on={a === aisle}
                  onClick={() =>
                    change({
                      aisle: a === aisles[0] ? '' : a.id,
                      all: all === 'aisle' ? '' : (all ?? ''),
                    })
                  }
                >
                  {a.label}
                </Chip>
              ))}
            </Scroller>

            {again.length > 0 ? (
              <Section
                title="Buy it again"
                items={again}
                open={all === 'again'}
                onToggle={() => toggle('again')}
                row
              />
            ) : null}
            <Section
              title={aisle.label}
              items={inAisle(aisle.id)}
              open={all === 'aisle'}
              onToggle={() => toggle('aisle')}
            />
          </>
        )}

        <Card>
          <Switch
            label="Allow substitutions"
            description="Your shopper picks the closest match."
            checked={substitutions}
            onCheckedChange={setSubstitutions}
          />
        </Card>
      </div>

      <FloatingBar>
        <Button
          appearance="secondary"
          size="large"
          startIcon={Search}
          aria-label="Search stores and dishes"
          className="w-10 px-0 shadow-low"
          render={<RouterLink to="/search" state={{ back: `/store/${store.id}`, focus: true }} />}
        />
        {count > 0 ? (
          <Button
            size="large"
            startIcon={ShoppingCart}
            render={<RouterLink to="/cart" />}
            className="shadow-low"
          >
            View Cart · {count}
          </Button>
        ) : null}
      </FloatingBar>
    </main>
  )
}

/** Four of them, and the rest on "See all". A `row` scrolls sideways until then. */
function Section({
  title,
  items,
  open,
  onToggle,
  row = false,
}: {
  title: string
  items: MenuItem[]
  open: boolean
  onToggle: () => void
  row?: boolean
}) {
  const id = useId()
  const shown = open ? items : items.slice(0, SHOWN)
  const inRow = row && !open
  const tiles = shown.map((i) => <ProductTile key={i.id} item={i} compact={inRow} />)
  return (
    <section aria-labelledby={id} className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <Heading level={2} size="lg" weight="bold" id={id}>
          {title}
        </Heading>
        {items.length > SHOWN ? (
          <button
            type="button"
            aria-expanded={open}
            aria-describedby={id}
            onClick={onToggle}
            className={cn(
              'cursor-pointer rounded-sm font-semibold text-(--order-offer)',
              ...focusRing,
            )}
          >
            {open ? 'See fewer' : 'See all'}
          </button>
        ) : null}
      </div>
      {items.length === 0 ? (
        <Message
          icon={ShoppingBasket}
          level={3}
          title={`Nothing in ${title} yet`}
          body="This demo stocks Produce, with a little in the other aisles."
        />
      ) : inRow ? (
        <Scroller label={title}>{tiles}</Scroller>
      ) : (
        <Grid label={title}>{tiles}</Grid>
      )}
    </section>
  )
}

function Results({ query, onClear }: { query: string; onClear: () => void }) {
  const found = findGroceries(query)
  return (
    <section className="flex flex-col gap-5">
      <p role="status" className="sr-only">
        {resultsLabel(found.length)}
      </p>
      {found.length > 0 ? (
        <>
          <Heading level={2} size="lg" weight="bold">
            {resultsLabel(found.length)}
          </Heading>
          <Grid label="Results">
            {found.map((i) => (
              <ProductTile key={i.id} item={i} />
            ))}
          </Grid>
        </>
      ) : (
        <Message
          icon={SearchX}
          level={2}
          title={`Nothing found for “${query.trim()}”`}
          body="Check the spelling, or look through the aisles."
        >
          <Button appearance="secondary" onClick={onClear}>
            See the aisles
          </Button>
        </Message>
      )}
    </section>
  )
}

function Grid({ label, children }: { label: string; children: ReactNode }) {
  return (
    <ul aria-label={label} className="grid grid-cols-2 gap-x-3 gap-y-4">
      {children}
    </ul>
  )
}
