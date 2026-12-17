import { useState } from 'react'
import { useNavigate } from 'react-router'

import { Autocomplete } from '../../src/components/Autocomplete'
import { pages } from '../paths'

const items = pages.map((page) => ({
  value: page.path,
  label: page.title,
  description: page.group,
}))

/**
 * The top bar's search (Figma's `Search` frame): the site's pages, by title.
 *
 * An Autocomplete, not a Combobox, because it is a search box: what you type
 * is yours, and the list only suggests. Picking a row goes to that page and
 * clears the box. Base UI reports the pick as an `item-press` change, which
 * is how a pick is told apart from typing a title out in full.
 */
export function SiteSearch() {
  const navigate = useNavigate()
  const [value, setValue] = useState('')

  return (
    <Autocomplete
      items={items}
      value={value}
      onValueChange={(next, details) => {
        if (details.reason === 'item-press') {
          const page = pages.find((p) => p.title === next)
          if (page) {
            setValue('')
            navigate(page.path)
            return
          }
        }
        setValue(next)
      }}
      placeholder="Search..."
      appearance="ghost"
      aria-label="Search the docs"
      emptyMessage="No page by that name."
    />
  )
}
