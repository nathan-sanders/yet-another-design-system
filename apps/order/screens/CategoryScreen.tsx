import { Map, SearchX, Store as StoreIcon } from 'lucide-react'
import { Link as RouterLink, useParams } from 'react-router'

import { Button, Heading } from 'yet-another-design-system'

import { FilterBar } from '../components/FilterBar'
import { SearchBar } from '../components/SearchBar'
import { StoreCard } from '../components/StoreCard'
import { TopBar } from '../components/TopBar'
import { ALL, categories, inCategory } from '../data/categories'
import { applyFilters, isFiltered, resultsLabel } from '../data/filters'
import { useNotBuilt, useTitle } from '../shell/hooks'
import { useStoreFilters } from '../state/useStoreFilters'
import { Message } from './Message'
import { NotBuilt } from './NotBuilt'

/**
 * Category results (`40006548:2404`). `#/category/healthy?rating=4.5` is the
 * frame, and with `&open=filters` its Filter and sort sheet (`40006603:2838`).
 */
export function CategoryScreen() {
  const { category } = useParams()
  const known = [...categories, ALL].find((c) => c.id === category)
  return known ? <CategoryPage key={known.id} {...known} /> : <NotBuilt />
}

function CategoryPage({ id, label }: { id: string; label: string }) {
  useTitle(label)
  const notBuilt = useNotBuilt()
  const filters = useStoreFilters()
  const stores = inCategory(id)
  const shown = applyFilters(stores, filters.filters)

  return (
    <>
      <main className="flex flex-1 flex-col gap-5 px-4 pt-2 pb-8">
        <TopBar title={label} to="/home" back="Back to Home">
          <Button
            appearance="ghost"
            size="large"
            startIcon={Map}
            aria-label="Show on a map"
            onClick={() => notBuilt('The map')}
          />
        </TopBar>
        {stores.length === 0 ? (
          <Message
            icon={StoreIcon}
            level={2}
            title={`No ${label.toLowerCase()} near you yet`}
            body="No store here serves it in this demo. Yak can find you something close."
          >
            <Button
              size="large"
              render={
                <RouterLink
                  to={`/yak?ask=${encodeURIComponent(`Find me ${label.toLowerCase()}`)}`}
                  state={{ back: `/category/${id}` }}
                />
              }
            >
              Ask Yak
            </Button>
          </Message>
        ) : (
          <>
            <FilterBar stores={stores} filters={filters} />
            <div className="flex items-center justify-between">
              <div role="status">
                <Heading level={2} size="lg" weight="bold">
                  {resultsLabel(shown.length)}
                </Heading>
              </div>
              {isFiltered(filters.filters) ? (
                <Button size="small" appearance="secondary" onClick={filters.reset}>
                  Reset
                </Button>
              ) : null}
            </div>
            {shown.length > 0 ? (
              <ul className="flex flex-col gap-5">
                {shown.map((s) => (
                  <StoreCard key={s.id} store={s} />
                ))}
              </ul>
            ) : (
              <Message
                icon={SearchX}
                level={2}
                title="Nothing fits all of that"
                body="Turn off a filter, or reset them to see every store."
              />
            )}
          </>
        )}
      </main>
      <SearchBar />
    </>
  )
}
