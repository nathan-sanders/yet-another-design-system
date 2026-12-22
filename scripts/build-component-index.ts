// Writes docs/component-index.md: every component, what it is for, where it
// imports from, and the Don'ts from its Best practices.
//
// It exists for work in apps/. A component's record (src/components/<X>/CLAUDE.md)
// only loads when a file in that folder is read, so a session composing screens
// out of the library never sees the rules about *using* a component unless it
// happens to open the component's source first. apps/CLAUDE.md imports this
// file, so the index is in context for every app session.
//
// Nothing here is written by hand. The names and purposes are read off the
// index table in src/components/CLAUDE.md, and the Don'ts off each record's
// `## Best practices` section, so editing either one is how the index changes.
// `src/component-index.test.ts` fails when the committed file no longer matches
// what this script would write.
//
//   node scripts/build-component-index.ts     write docs/component-index.md
//   npm run component-index                   the same
//
// Only the Don'ts come across. They are the guard rails, and the whole of every
// Best practices section would put about 17,000 tokens into each app session;
// the Do's live in the record, which loads as soon as the component's source is
// opened. Run with Node 24's built-in TypeScript support, like build-registry.ts.

import fs from 'node:fs'
import path from 'node:path'

export const OUT = 'docs/component-index.md'

type Entry = { name: string; purpose: string }
type DontGroup = { part: string | null; items: string[] }
export type PracticeGroup = { part: string | null; dos: string[]; donts: string[] }
type Folder = {
  folder: string
  entries: Entry[]
  donts: DontGroup[]
  hasPractices: boolean
  chart: boolean
  plot: boolean
}

/** `| [Name](Folder/CLAUDE.md) | purpose | notes |` rows of the index table, in table order. */
export function readTable(markdown: string): { folder: string; entry: Entry }[] {
  const rows: { folder: string; entry: Entry }[] = []
  for (const line of markdown.split('\n')) {
    const m = /^\| \[([^\]]+)\]\(([^/)]+)\/CLAUDE\.md\) \| ([^|]+) \|/.exec(line)
    if (m) rows.push({ folder: m[2], entry: { name: m[1], purpose: m[3].trim() } })
  }
  return rows
}

/**
 * The Do's and Don'ts of a record's `## Best practices` section, grouped by its
 * `###` part headings when it has them (Checkbox and Checkbox Group share a
 * record). Two spellings are read: a `**Do**` or `**Don't**` label over a bullet
 * list, and Calendar's `| **Don't** | text |` table rows. Returns null when there
 * is no section.
 */
export function readPractices(record: string): PracticeGroup[] | null {
  const section = /^## Best practices\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(record)
  if (!section) return null
  const groups: PracticeGroup[] = []
  let part: string | null = null
  let list: 'dos' | 'donts' | null = null
  let last: { items: string[] } | null = null
  const add = (which: 'dos' | 'donts', text: string) => {
    let g = groups.find((x) => x.part === part)
    if (!g) groups.push((g = { part, dos: [], donts: [] }))
    g[which].push(text)
    last = { items: g[which] }
  }
  for (const line of section[1].split('\n')) {
    const heading = /^### (.+)/.exec(line)
    if (heading) {
      part = heading[1].trim()
      list = null
      continue
    }
    const row = /^\| \*\*(Do|Don['’]t)\*\* \| (.+?) \|\s*$/.exec(line)
    if (row) {
      add(row[1] === 'Do' ? 'dos' : 'donts', row[2].trim())
      continue
    }
    if (/^\*\*Do\*\*\s*$/.test(line)) list = 'dos'
    else if (/^\*\*Don['’]t\*\*\s*$/.test(line)) list = 'donts'
    else if (/^\*\*[^*]+\*\*\s*$/.test(line)) list = null
    else if (list && line.startsWith('- ')) add(list, line.slice(2).trim())
    else if (list && /^ {2,}\S/.test(line) && last) {
      const items = (last as { items: string[] }).items
      items[items.length - 1] += ' ' + line.trim()
    }
  }
  return groups
}

/** The Don'ts alone, which are what the index carries. */
export function readDonts(record: string): DontGroup[] | null {
  const practices = readPractices(record)
  if (!practices) return null
  return practices.filter((g) => g.donts.length).map((g) => ({ part: g.part, items: g.donts }))
}

/**
 * A chart drawn in `ChartContainer`, so it has the legend, the series colors and
 * the plot the family's rules are about. Spark, StackedBar and Metric take only
 * the palette, and most of those rules name things they don't have.
 */
export function drawsPlot(dir: string): boolean {
  return fs
    .readdirSync(dir)
    .filter((f) => /\.tsx$/.test(f) && !/\.(stories|test)\.tsx$/.test(f))
    .some((f) => /<ChartContainer\b/.test(fs.readFileSync(path.join(dir, f), 'utf8')))
}

/** A component in the data-viz family builds on Chart, whose record holds the family's rules. */
function importsChart(dir: string): boolean {
  return fs
    .readdirSync(dir)
    .filter((f) => /\.tsx?$/.test(f) && !/\.(stories|test)\.tsx?$/.test(f))
    .some((f) => /from '\.\.\/Chart/.test(fs.readFileSync(path.join(dir, f), 'utf8')))
}

export function collect(root: string): Folder[] {
  const components = path.join(root, 'src/components')
  const byFolder = new Map<string, Folder>()
  for (const { folder, entry } of readTable(
    fs.readFileSync(path.join(components, 'CLAUDE.md'), 'utf8'),
  )) {
    let f = byFolder.get(folder)
    if (!f) {
      const record = fs.readFileSync(path.join(components, folder, 'CLAUDE.md'), 'utf8')
      const donts = readDonts(record)
      f = {
        folder,
        entries: [],
        donts: donts ?? [],
        hasPractices: donts !== null,
        chart: folder !== 'Chart' && importsChart(path.join(components, folder)),
        plot: folder !== 'Chart' && drawsPlot(path.join(components, folder)),
      }
      byFolder.set(folder, f)
    }
    f.entries.push(entry)
  }
  return [...byFolder.values()].sort((a, b) => a.folder.localeCompare(b.folder))
}

export function render(folders: Folder[]): string {
  const out: string[] = [
    '# Component index',
    '',
    '<!-- Generated by scripts/build-component-index.ts from src/components/CLAUDE.md and each',
    "     record's Best practices. Do not edit: change those, then run `npm run component-index`. -->",
    '',
    'Every component in the library: what it is for, where it is imported from, and what not to do',
    "with it. The Do's, the props and the reasoning are in each component's record, which loads by",
    "itself as soon as you open a file in that component's folder, so **read a component's source",
    'before composing with it for the first time in a session**. Which form control to pick is in the',
    'root `CLAUDE.md`; the patterns every component follows are in `src/components/CLAUDE.md`.',
  ]
  for (const f of folders) {
    const link = `\`src/components/${f.folder}\` · [record](../src/components/${f.folder}/CLAUDE.md)`
    out.push('')
    if (f.entries.length === 1) {
      out.push(`## ${f.entries[0].name} — ${f.entries[0].purpose}`, '', link)
    } else {
      out.push(`## ${f.folder}`, '', link, '')
      for (const e of f.entries) out.push(`- **${e.name}** — ${e.purpose}`)
    }
    if (f.donts.length) {
      for (const g of f.donts) {
        out.push('', g.part ? `Don't, for ${g.part}:` : "Don't:", '')
        for (const item of g.items) out.push(`- ${item}`)
      }
      if (f.plot) out.push('', "The data-viz family's rules, under Chart, apply too.")
    } else if (f.chart) {
      out.push('', "No Best practices of its own: the data-viz family's rules are under Chart.")
    } else if (!f.hasPractices) {
      out.push('', 'No Best practices section in its record yet.')
    }
  }
  return out.join('\n') + '\n'
}

export function buildIndex(root: string): string {
  return render(collect(root))
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = path.join(import.meta.dirname, '..')
  fs.mkdirSync(path.join(root, 'docs'), { recursive: true })
  fs.writeFileSync(path.join(root, OUT), buildIndex(root))
  console.log(`wrote ${OUT}`)
}
