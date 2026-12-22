import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import {
  buildStoryDocs,
  currentComment,
  storyFiles,
  withComment,
} from '../scripts/build-story-docs.ts'

/**
 * The comment above `const meta` in each component story file is what the
 * Storybook MCP tells an agent about the component: `list-all-documentation`
 * shows its `@summary`, and `get-documentation` shows the rest above the props
 * and stories. It is generated from the index table in src/components/CLAUDE.md
 * and the record's Best practices, so the failure to guard against is either of
 * those changing without the story files following. Nothing else would notice:
 * Storybook still builds, and agents keep reading the old rules.
 *
 * When the first test fails, run `npm run component-index` and commit the result.
 */

const ROOT = join(import.meta.dirname, '..')

describe('the doc comment above each story meta', () => {
  const generated = buildStoryDocs(ROOT)

  it('matches what scripts/build-story-docs.ts generates', () => {
    const stale = [...generated]
      .filter(
        ([file, comment]) => currentComment(readFileSync(join(ROOT, file), 'utf8')) !== comment,
      )
      .map(([file]) => file)
    expect(stale, 'run `npm run component-index`; these story files are stale').toEqual([])
  })

  it('covers every component story file but the worked examples', () => {
    const skipped = storyFiles(ROOT).filter((f) => !generated.has(f))
    // A story file is skipped only when its meta names no component. Add to this
    // list on purpose, never to quiet the test.
    expect(skipped).toEqual(['src/components/Chart/Dashboard.stories.tsx'])
  })

  it('gives every component a summary', () => {
    const missing = [...generated].filter(([, c]) => !/\n \* @summary \S/.test(c)).map(([f]) => f)
    expect(missing).toEqual([])
  })

  it("keeps the data-viz family's rules under a chart's own", () => {
    // A chart gaining rules of its own used to lose the family's from its docs.
    const family = "The data-viz family's rules apply too"
    const withFamily = [...generated]
      .filter(([, c]) => c.includes(family))
      .map(([f]) => f.split('/')[2])
      .sort()
    expect(withFamily).toEqual([
      'AreaSeries',
      'Donut',
      'Gauge',
      'HeatMap',
      'HorizontalBar',
      'LineSeries',
      'Radar',
      'Radial',
      'Sankey',
      'Scatter',
      'TreeMap',
      'VerticalBar',
    ])
  })
})

describe('withComment', () => {
  const comment = '/**\n * New.\n *\n * @summary new\n */'

  it('replaces the generated block and leaves a plain comment above it alone', () => {
    const story =
      "import x from 'x'\n\n/*\n * For readers.\n */\n/**\n * Old.\n */\nconst meta = {}\n"
    expect(withComment(story, comment)).toBe(
      "import x from 'x'\n\n/*\n * For readers.\n */\n" + comment + '\nconst meta = {}\n',
    )
  })

  it('adds the block where there was none', () => {
    expect(withComment("import x from 'x'\n\nconst meta = {}\n", comment)).toBe(
      "import x from 'x'\n\n" + comment + '\nconst meta = {}\n',
    )
  })

  it('reads back what it wrote', () => {
    expect(currentComment(withComment('\nconst meta = {}\n', comment))).toBe(comment)
  })
})
