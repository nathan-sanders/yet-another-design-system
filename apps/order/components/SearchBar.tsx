import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router'

import { Button, Icon, InputGroup } from 'yet-another-design-system'

import { FloatingBar } from './Footer'
import { YakMark } from './YakMark'

/** Search and Yak, over the bottom of Home and Orders. */
export function SearchBar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [query, setQuery] = useState('')
  return (
    <FloatingBar>
      <form
        role="search"
        className="w-full"
        onSubmit={(event) => {
          event.preventDefault()
          if (query.trim()) navigate('/soon/search')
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
            value={query}
            onValueChange={setQuery}
          />
          <InputGroup.Addon align="inline-end">
            <Button
              size="small"
              appearance="secondary"
              render={<RouterLink to="/yak" state={{ back: pathname }} />}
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
