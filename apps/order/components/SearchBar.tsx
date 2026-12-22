import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router'

import { Button, Icon, InputGroup } from 'yet-another-design-system'

import { isSearch } from '../data/search'
import { useOrder } from '../state/context'
import { FloatingBar } from './Footer'
import { YakMark } from './YakMark'

/** The field over the bottom of Home, Orders and Search, with Yak at its end. */
export function SearchField({
  value,
  onValueChange,
  onSubmit,
  onPress,
  back,
  autoFocus,
}: {
  value: string
  onValueChange: (value: string) => void
  onSubmit: () => void
  /** A press on the field, not focus: Tab has to be able to pass through. */
  onPress?: () => void
  /** Where closing Yak comes back to. */
  back: string
  autoFocus?: boolean
}) {
  return (
    <FloatingBar>
      <form
        role="search"
        className="w-full"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <InputGroup size="large" ring="input" className="shadow-medium">
          <InputGroup.Addon align="inline-start">
            <Icon icon={Search} />
          </InputGroup.Addon>
          <InputGroup.Input
            type="search"
            aria-label="Search stores and dishes"
            placeholder="Looking for something sweet?"
            value={value}
            onValueChange={onValueChange}
            onClick={onPress}
            autoFocus={autoFocus}
          />
          <InputGroup.Addon align="inline-end">
            <Button
              size="small"
              appearance="secondary"
              render={<RouterLink to="/yak" state={{ back }} />}
            >
              <YakMark />
              Yak
            </Button>
          </InputGroup.Addon>
        </InputGroup>
      </form>
    </FloatingBar>
  )
}

/** On Home and Orders: a press opens Search, and so does Enter, with what was typed. */
export function SearchBar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { remember } = useOrder()
  const [query, setQuery] = useState('')
  const open = () => {
    const typed = query.trim()
    if (isSearch(typed)) remember(typed)
    navigate(`/search${typed ? `?q=${encodeURIComponent(typed)}` : ''}`, {
      state: { back: pathname, focus: true },
    })
  }
  return (
    <SearchField
      value={query}
      onValueChange={setQuery}
      onSubmit={open}
      onPress={open}
      back={pathname}
    />
  )
}
