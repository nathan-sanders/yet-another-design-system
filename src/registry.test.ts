import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import {
  buildRegistry,
  describeComponents,
  serialize,
  toItemName,
} from '../scripts/build-registry.ts'

/**
 * registry.json is what `npx shadcn add @yads/<name>` installs from, and it is
 * generated: `node scripts/build-registry.ts` reads every component's imports
 * and writes the file list, the YADS components it pulls in, and the npm
 * packages it needs.
 *
 * So the failure to guard against is a component that changed after the file
 * was last written — a new import of `../Tooltip`, a new helper file, a new
 * npm package. Nothing else would notice: Storybook imports from `src`
 * directly, so every story stays green while somebody's install comes back
 * missing a file. This test regenerates the registry in memory and compares.
 *
 * When it fails, run `npm run registry` and commit the result.
 */

const ROOT = join(import.meta.dirname, '..')

describe('registry.json', () => {
  it('matches what scripts/build-registry.ts generates from the source', () => {
    const committed = readFileSync(join(ROOT, 'registry.json'), 'utf8')
    expect(committed).toBe(serialize(buildRegistry(ROOT)))
  })

  it('has one item per component folder, plus the theme and the design skill', () => {
    const registry = buildRegistry(ROOT)
    const names = registry.items.map((i) => i.name)
    expect(names[0]).toBe('theme')
    expect(new Set(names).size).toBe(names.length)
  })

  it('installs the whole design skill at the root of the project', () => {
    const skill = buildRegistry(ROOT).items.find((i) => i.name === 'design-skill')
    expect(skill?.files.map((f) => f.target)).toEqual([
      '~/.claude/skills/yads-design/SKILL.md',
      '~/.claude/skills/yads-design/references/recipes.md',
    ])
  })

  it('names items the way the docs spell them', () => {
    expect(toItemName('Button')).toBe('button')
    expect(toItemName('AlertDialog')).toBe('alert-dialog')
    expect(toItemName('OTPInput')).toBe('otp-input')
    expect(toItemName('TextArea')).toBe('text-area')
  })

  it('says what each component is for, never a stock line', () => {
    const components = buildRegistry(ROOT).items.filter((i) => i.type === 'registry:component')
    // The same sentence with only the name swapped in is what made every search
    // match everything, so take the name out and look for repeats.
    const seen = new Map<string, string>()
    for (const { name, title, description } of components) {
      const text = description.replaceAll(title, '').trim()
      expect(text, `${name} has no description`).not.toMatch(/^\W*$/)
      expect(description, `${name} has the stock description`).not.toMatch(/\bYADS\b|components\//)
      expect(seen.get(text), `${name} is described in the same words as another item`).toBe(
        undefined,
      )
      seen.set(text, name)
    }
  })

  it('takes the description from the index table, naming each part of a shared folder', () => {
    const table = [
      '| [Menu](Menu/CLAUDE.md) | actions in a `popup` | notes |',
      '| [Calendar](Calendar/CLAUDE.md) | pick a date | notes |',
      '| [DateInput](Calendar/CLAUDE.md) | one date, typed | notes |',
    ].join('\n')
    expect([...describeComponents(['Calendar', 'Menu'], table)]).toEqual([
      ['Calendar', 'Calendar: pick a date. DateInput: one date, typed.'],
      ['Menu', 'Actions in a popup.'],
    ])
    expect(() => describeComponents(['Menu', 'Gadget'], table)).toThrow(
      /No row in the index table of src\/components\/CLAUDE\.md for: Gadget\./,
    )
  })

  it('ships no story, test or story-only helper', () => {
    const paths = buildRegistry(ROOT).items.flatMap((i) => i.files.map((f) => f.path))
    for (const p of paths) {
      expect(p).not.toMatch(/\.(stories|test)\.tsx?$|story-|sample-/)
    }
  })

  it('pulls in the parts the docs promise for Button and Radial', () => {
    const items = new Map(buildRegistry(ROOT).items.map((i) => [i.name, i]))
    expect(items.get('button')?.registryDependencies).toEqual(
      expect.arrayContaining(['@yads/icon', '@yads/lib-cn', '@yads/lib-focus']),
    )
    expect(items.get('radial')?.registryDependencies).toContain('@yads/chart')
    expect(items.get('lib-cn')?.files[0].target).toBe('@lib/cn.ts')
    expect(items.get('button')?.files.map((f) => f.target)).toContain('@components/Button/index.ts')
  })
})
