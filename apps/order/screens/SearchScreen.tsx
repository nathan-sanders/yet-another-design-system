import { ChevronRight, Search } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'

import { Button, cn, Heading, Icon, Text, Token } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import { AddButton, ItemLink } from '../components/ItemCard'
import { Photo } from '../components/Photo'
import { SearchField } from '../components/SearchBar'
import { Rating } from '../components/StoreCard'
import { TopBar } from '../components/TopBar'
import { isSearch, popular, search, storeOfItem, suggestions } from '../data/search'
import type { MenuItem, Store } from '../data/types'
import { backFrom, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { countLabel, money } from '../state/pricing'
import { Message } from './Message'

/** The file shows three dishes, with the rest behind See all. */
const SHOWN = 3

/** Search (`40006545:1198`) and Search / No results (`40006607:3670`). The words are `?q=`. */
export function SearchScreen() {
  useTitle('Search')
  const location = useLocation()
  const back = backFrom(location, '/home')
  const { remember } = useOrder()
  const [params, setParams] = useSearchParams()
  // The field keeps its own copy: the address lags a keystroke, which would move the caret.
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [all, setAll] = useState(false)

  const look = (next: string) => {
    setQuery(next)
    setAll(false)
    setParams(next.trim() ? { q: next.trim() } : {}, { replace: true, state: location.state })
  }
  const pick = (term: string) => {
    look(term)
    remember(term)
  }

  const typed = query.trim()
  const { stores, dishes, loose } = search(query)
  const searching = isSearch(query)
  const none = searching && stores.length + dishes.length === 0
  const here = `/search${typed ? `?q=${encodeURIComponent(typed)}` : ''}`
  const kept = () => remember(typed)

  return (
    <>
      {/* Room for the last dish to scroll clear of "Added to cart", which sits over the field. */}
      <main className={cn('flex flex-1 flex-col gap-5 px-4 pt-2', none ? 'pb-8' : 'pb-28')}>
        <TopBar title="Search" to={back} back="Back" />
        <p role="status" className="sr-only">
          {searching && !none
            ? `${stores.length} stores and ${countLabel(dishes.length)} found`
            : ''}
        </p>
        {none ? (
          <Message
            icon={Search}
            level={2}
            title={`No results for “${typed}”`}
            body="Check the spelling, or try a dish, a cuisine or a store name."
          >
            <Button
              size="large"
              render={
                <Link
                  to={`/yak?ask=${encodeURIComponent(`Find me ${typed}`)}`}
                  state={{ back: here }}
                />
              }
            >
              Ask Yak
            </Button>
          </Message>
        ) : (
          <>
            <Recent onPick={pick} />
            {loose ? (
              <Text color="subtle">Nothing matches all of “{typed}”. These come close.</Text>
            ) : null}
            {stores.length > 0 ? (
              <section aria-labelledby="stores" className="flex flex-col gap-3">
                <Heading level={2} size="lg" weight="bold" id="stores">
                  Stores
                </Heading>
                <ul className="flex flex-col">
                  {stores.map((s) => (
                    <StoreRow key={s.id} store={s} onOpen={kept} />
                  ))}
                </ul>
              </section>
            ) : null}
            <Suggestions terms={searching ? suggestions(query) : popular} onPick={pick} />
            {dishes.length > 0 ? (
              <section aria-labelledby="dishes" className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <Heading level={2} size="lg" weight="bold" id="dishes">
                    Dishes
                  </Heading>
                  {dishes.length > SHOWN && !all ? (
                    <button
                      type="button"
                      aria-label={`See all ${dishes.length} dishes`}
                      onClick={() => setAll(true)}
                      className={cn(
                        'cursor-pointer rounded-sm font-semibold text-(--order-offer)',
                        ...focusRing,
                      )}
                    >
                      See all
                    </button>
                  ) : null}
                </div>
                <ul className="flex flex-col">
                  {(all ? dishes : dishes.slice(0, SHOWN)).map((d) => (
                    <DishRow key={d.id} item={d} onOpen={kept} />
                  ))}
                </ul>
              </section>
            ) : null}
          </>
        )}
      </main>
      <SearchField
        value={query}
        onValueChange={look}
        onSubmit={() => {
          if (searching) remember(typed)
        }}
        back={here}
        autoFocus={(location.state as { focus?: boolean } | null)?.focus}
      />
    </>
  )
}

function Recent({ onPick }: { onPick: (term: string) => void }) {
  const { searches, forget } = useOrder()
  if (searches.length === 0) return null
  return (
    <section aria-labelledby="recent" className="flex flex-col gap-2">
      <Heading level={2} size="lg" weight="bold" id="recent">
        Recent
      </Heading>
      <ul className="flex flex-wrap gap-2">
        {searches.map((term) => (
          <li key={term} className="flex max-w-full">
            <Token onClick={() => onPick(term)} onRemove={() => forget(term)}>
              {term}
            </Token>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Suggestions({ terms, onPick }: { terms: string[]; onPick: (term: string) => void }) {
  if (terms.length === 0) return null
  return (
    <ul aria-label="Suggestions" className="-my-3 flex flex-col">
      {terms.map((term) => (
        <li key={term} className="border-t border-surface-border first:border-t-0">
          <button
            type="button"
            onClick={() => onPick(term)}
            className={cn(
              'flex w-full cursor-pointer items-center gap-3 rounded-sm py-3 text-left',
              ...focusRing,
            )}
          >
            <Icon icon={Search} size="large" />
            {term}
          </button>
        </li>
      ))}
    </ul>
  )
}

function StoreRow({ store, onOpen }: { store: Store; onOpen: () => void }) {
  return (
    <li className="relative flex items-center gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0">
      <Photo src={store.photo} className="size-12 shrink-0 rounded-full" />
      <div className="flex min-w-0 flex-1 flex-col">
        <Link
          to={`/store/${store.id}`}
          onClick={onOpen}
          className={cn(
            'self-start rounded-sm text-base font-semibold after:absolute after:inset-0',
            ...focusRing,
          )}
        >
          {store.name}
        </Link>
        <Rating
          store={store}
        >{`(${store.reviews}) · ${store.miles} mi · ${store.minutes} min`}</Rating>
        <Text size="sm" color="subtle">
          {[...store.tags, ...(store.alsoServes ?? [])].join(', ')}
        </Text>
      </div>
      <Icon icon={ChevronRight} />
    </li>
  )
}

function DishRow({ item, onOpen }: { item: MenuItem; onOpen: () => void }) {
  const store = storeOfItem(item)
  return (
    <li className="relative flex items-center gap-3 border-t border-surface-border py-3 first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {/* Only Protein Plates' dishes have a page to go to. */}
        {item.section ? (
          <ItemLink item={item} onClick={onOpen} className="text-base font-semibold" />
        ) : (
          <Text weight="semibold">{item.name}</Text>
        )}
        <Text size="sm" color="subtle">
          {store.name} · {store.minutes} min
        </Text>
        <Text size="sm">{money(item.price)}</Text>
      </div>
      <div className="relative">
        <Photo src={item.photo} className="size-22" />
        <AddButton item={item} className="absolute right-2 bottom-2 z-10" />
      </div>
    </li>
  )
}
