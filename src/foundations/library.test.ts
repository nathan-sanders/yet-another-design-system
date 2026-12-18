import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { chartSupport, chartTypes, components } from './library'

/**
 * The Introduction prints these counts. A new chart left out of `chartTypes`
 * renders perfectly and adds one to the component count instead, so the list is
 * checked against the story titles that put each folder under Data Viz.
 */

const COMPONENTS = join(import.meta.dirname, '..', 'components')

const folders = readdirSync(COMPONENTS, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

const dataVizFolders = folders.filter((folder) =>
  readdirSync(join(COMPONENTS, folder))
    .filter((file) => file.endsWith('.stories.tsx'))
    .some((file) =>
      /\btitle: ['"]Data Viz\//.test(readFileSync(join(COMPONENTS, folder, file), 'utf8')),
    ),
)

describe('library counts', () => {
  it('names every Data Viz folder, and only those', () => {
    expect([...chartTypes, ...chartSupport].sort()).toEqual(dataVizFolders.sort())
  })

  it('counts every other folder as a component', () => {
    expect([...components].sort()).toEqual(
      folders.filter((folder) => !dataVizFolders.includes(folder)).sort(),
    )
  })
})
