import { describe, expect, it } from 'vitest'

import { BREADCRUMBS_DEFAULTS, breadcrumbsCode } from './breadcrumbsCode'

describe('breadcrumbsCode', () => {
  it('leaves every default out', () => {
    expect(breadcrumbsCode(BREADCRUMBS_DEFAULTS)).toBe(`<Breadcrumbs>
  <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
  <Breadcrumbs.Item>My Project</Breadcrumbs.Item>
</Breadcrumbs>`)
  })

  it('writes the root props and the crumb props where they land', () => {
    expect(
      breadcrumbsCode({
        separator: 'chevron',
        ariaLabel: 'Project trail',
        startIcon: true,
        disabled: true,
      }),
    ).toBe(`<Breadcrumbs separator="chevron" aria-label="Project trail">
  <Breadcrumbs.Item href="/" startIcon={House}>Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/projects" disabled>Projects</Breadcrumbs.Item>
  <Breadcrumbs.Item>My Project</Breadcrumbs.Item>
</Breadcrumbs>`)
  })

  it('breaks a long opening tag and still opens it', () => {
    expect(
      breadcrumbsCode({
        ...BREADCRUMBS_DEFAULTS,
        separator: 'arrow',
        ariaLabel: 'Where this report sits in the workspace hierarchy',
      }),
    ).toBe(`<Breadcrumbs
  separator="arrow"
  aria-label="Where this report sits in the workspace hierarchy"
>
  <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
  <Breadcrumbs.Item>My Project</Breadcrumbs.Item>
</Breadcrumbs>`)
  })
})
