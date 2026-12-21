import { describe, expect, it } from 'vitest'

import { NONE, TOP_BAR_DEFAULTS, topBarCode } from './topBarCode'

describe('topBarCode', () => {
  it('writes an empty bar as one line', () => {
    expect(topBarCode({ start: NONE, middle: NONE, end: NONE })).toBe('<TopBar />')
  })

  it('writes the stories’ Playground: the search in the start, bare', () => {
    expect(topBarCode(TOP_BAR_DEFAULTS)).toBe(`<TopBar
  start={
    <Autocomplete
      items={recent}
      placeholder="Search…"
      appearance="ghost"
      aria-label="Search"
    />
  }
  end={
    <>
      <Button appearance="ghost" startIcon={Share} aria-label="Share" />
      <ThemeControl />
    </>
  }
/>`)
  })

  it('washes the search in the middle and puts the trail in the start', () => {
    expect(topBarCode({ start: 'breadcrumbs', middle: 'search', end: NONE })).toBe(`<TopBar
  start={
    <Breadcrumbs>
      <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
      <Breadcrumbs.Item>Atlas</Breadcrumbs.Item>
    </Breadcrumbs>
  }
  middle={
    <TopBar.Search>
      <Autocomplete
        items={recent}
        placeholder="Search…"
        appearance="ghost"
        aria-label="Search"
      />
    </TopBar.Search>
  }
/>`)
  })
})
