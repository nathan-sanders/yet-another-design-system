import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { OUT, buildIndex, collect, readDonts, readTable } from '../scripts/build-component-index.ts'

/**
 * docs/component-index.md is what a session working in apps/ knows about the
 * library: apps/CLAUDE.md imports it. It is generated from the index table in
 * src/components/CLAUDE.md and from each record's Best practices, so the
 * failure to guard against is either of those changing without the index
 * following. Nothing else would notice: the app still builds, and the next
 * session composes screens against rules that are no longer the rules.
 *
 * When the first test fails, run `npm run component-index` and commit the result.
 */

const ROOT = join(import.meta.dirname, '..')
const COMPONENTS = join(ROOT, 'src/components')

describe('docs/component-index.md', () => {
  it('matches what scripts/build-component-index.ts generates', () => {
    expect(readFileSync(join(ROOT, OUT), 'utf8')).toBe(buildIndex(ROOT))
  })

  it('lists every component folder, so a new one cannot be missing from it', () => {
    const folders = readdirSync(COMPONENTS, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
    const listed = new Set(collect(ROOT).map((f) => f.folder))
    const missing = folders.filter((f) => !listed.has(f))
    expect(
      missing,
      `these folders have no row in the index table of src/components/CLAUDE.md:\n  ${missing.join('\n  ')}\n`,
    ).toEqual([])
    for (const f of folders)
      expect(existsSync(join(COMPONENTS, f, 'CLAUDE.md')), `${f} has no record`).toBe(true)
  })

  it("finds at least one Don't in every Best practices section", () => {
    const empty = collect(ROOT)
      .filter((f) => f.hasPractices && f.donts.every((g) => g.items.length === 0))
      .map((f) => f.folder)
    expect(
      empty,
      "a Best practices section the parser read no Don'ts from — a new spelling?",
    ).toEqual([])
  })
})

describe('the parser', () => {
  it('reads the index table', () => {
    expect(
      readTable('| [Menu](Menu/CLAUDE.md) | actions in a popup | items, separators |'),
    ).toEqual([{ folder: 'Menu', entry: { name: 'Menu', purpose: 'actions in a popup' } }])
  })

  it("reads a bulleted Don't list, its wrapped lines and its parts", () => {
    const record = [
      '# X',
      '## Best practices',
      '### Checkbox',
      '**Do**',
      '- Do this.',
      "**Don't**",
      '- Do not do that,',
      '  across two lines.',
      '### Checkbox Group',
      "**Don't**",
      '- Do not compute it by hand.',
      '## Testing',
      "**Don't**",
      '- Not part of Best practices.',
    ].join('\n')
    expect(readDonts(record)).toEqual([
      { part: 'Checkbox', items: ['Do not do that, across two lines.'] },
      { part: 'Checkbox Group', items: ['Do not compute it by hand.'] },
    ])
  })

  it("reads Calendar's table spelling", () => {
    const record =
      "## Best practices\n| | |\n|---|---|\n| **Do** | Set min. |\n| **Don't** | Disable large blocks. |\n"
    expect(readDonts(record)).toEqual([{ part: null, items: ['Disable large blocks.'] }])
  })

  it('returns null for a record with no Best practices', () => {
    expect(readDonts('# X\n## The decisions\n')).toBeNull()
  })
})
