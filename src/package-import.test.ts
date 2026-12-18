import { readFileSync, globSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import * as library from 'yet-another-design-system'
import { Button } from './components/Button'

/**
 * `yet-another-design-system` resolves to src/index.ts, through `paths` in
 * tsconfig.app.json and `resolve.alias` in both Vite configs. It exists because
 * Storybook writes that name on the import line of every example the Storybook
 * MCP serves, and an agent copies the line as it stands. These tests hold the
 * three things that keep the line true.
 */

const ROOT = join(import.meta.dirname, '..')
const read = (file: string) => readFileSync(join(ROOT, file), 'utf8')

/** Every name src/index.ts re-exports. It is a flat list of `export { … } from`, with no `export *`. */
function indexExports(): Set<string> {
  const index = read('src/index.ts')
  expect(index, 'src/index.ts grew an `export *`; read its names some other way').not.toMatch(
    /export \*/,
  )
  const names = new Set<string>()
  for (const m of index.matchAll(/export (?:type )?\{([^}]*)\}/g))
    for (const part of m[1].split(',')) {
      const name = part
        .replace(/^\s*type\s+/, '')
        .split(' as ')
        .pop()!
        .trim()
      if (name) names.add(name)
    }
  return names
}

describe('the package name', () => {
  it('is the public index, the same modules as a relative import', () => {
    expect(library.Button).toBe(Button)
  })

  it('is never imported from inside src/, where the index would import itself', () => {
    const offenders = globSync('src/**/*.{ts,tsx}', { cwd: ROOT })
      .filter((f) => !f.endsWith('.test.ts'))
      // A real import, single-line or the closing line of a long one; the
      // generated story comments quote the name, and those lines start with ` *`.
      .filter((f) => /^(?:import\b.*|\}) from ['"]yet-another-design-system['"]/m.test(read(f)))
    expect(offenders).toEqual([])
  })

  it('exports every component a story renders, so the examples import what exists', () => {
    const exported = indexExports()
    const missing: string[] = []
    for (const file of globSync('src/components/**/*.stories.tsx', { cwd: ROOT })) {
      const story = read(file)
      for (const m of story.matchAll(/import \{([^}]*)\} from '(\.[^']*)'/g)) {
        // Placeholders that live in the story folder (`./story-logo`) are not
        // the library's; the generated description says so.
        if (/(^|\/)story-/.test(m[2])) continue
        for (const part of m[1].split(',')) {
          const name = part.trim().split(' as ')[0].trim()
          if (!/^[A-Z]/.test(name) || name.startsWith('type ')) continue
          if (new RegExp(`<${name}[\\s.>/]`).test(story) && !exported.has(name))
            missing.push(`${file}: ${name}`)
        }
      }
    }
    expect(missing, 'add these to src/index.ts, or the examples name an import that fails').toEqual(
      [],
    )
  })
})
