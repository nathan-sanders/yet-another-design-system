// Writes the doc comment above `const meta` in every component story file: what
// the component is for, where it imports from, and its Best practices.
//
// It exists for the Storybook MCP (`@storybook/addon-mcp`). An agent calls
// `list-all-documentation` to pick a component and `get-documentation` to learn
// how to use it, and both read the components manifest Storybook builds. The
// manifest takes a component's description from the `/** */` comment above
// `const meta` in its story file, and the one-line summary the list shows from
// that comment's `@summary` tag. Before this script, 87 of 100 entries had no
// description, and the 13 that did showed whatever comment sat on the
// component's source, written for someone reading the code.
//
// Nothing here is written by hand. The purpose is the component's row in the
// index table of src/components/CLAUDE.md and the rules are its record's
// `## Best practices`, the same sources as docs/component-index.md, so editing
// either one is how the description changes. `src/story-docs.test.ts` fails
// when a story file's comment no longer matches what this script would write.
//
//   node scripts/build-story-docs.ts     rewrite the comments
//   npm run component-index              the same, after rebuilding the index
//
// A story file whose `meta` names no `component` is skipped: Storybook cannot
// resolve one, reports an error for the entry instead of its description, and
// the page is a worked example rather than something to import.
//
// The script owns the one `/** */` block directly above `const meta`. A comment
// for people reading the story file goes above it as a plain `/* */` block,
// which Storybook does not read: every `/**` block there would be joined into
// the description, and the first one's text would come before the generated one.

import fs from 'node:fs'
import path from 'node:path'

import { drawsPlot, readPractices, readTable, type PracticeGroup } from './build-component-index.ts'

const WIDTH = 100

type Row = { folder: string; name: string; purpose: string }

/** `component: Table<Row>` names Table; `Radio.Card` stays as written. */
function componentName(story: string): string | null {
  const m = /\n {2}component: ([\w.]+)/.exec(story)
  return m ? m[1] : null
}

/** "Input Group" and "InputGroup" are one part. */
const same = (a: string, b: string) =>
  a.replace(/[\s.]/g, '').toLowerCase() === b.replace(/[\s.]/g, '').toLowerCase()

/** Wraps one paragraph or bullet to the comment width, continuing a bullet under its text. */
function wrap(text: string, first: string, rest: string): string[] {
  const lines: string[] = []
  let line = first
  for (const word of text.split(/\s+/)) {
    const candidate = line.trimEnd() === first.trimEnd() ? first + word : line + ' ' + word
    if (candidate.length > WIDTH - 3 && line.trim() !== first.trim()) {
      lines.push(line)
      line = rest + word
    } else line = candidate
  }
  lines.push(line)
  return lines
}

function practiceLines(groups: PracticeGroup[]): string[] {
  const out: string[] = []
  const labelled = groups.length > 1
  for (const g of groups) {
    for (const [label, items] of [
      ['Do', g.dos],
      ["Don't", g.donts],
    ] as const) {
      if (!items.length) continue
      out.push(labelled && g.part ? `**${label}, for ${g.part}**` : `**${label}**`, '')
      for (const item of items) out.push(...wrap(item, '- ', '  '))
      out.push('')
    }
  }
  return out
}

/** The registry item a folder installs as, read off registry.json rather than guessed. */
function registryName(root: string, folder: string): string | null {
  const registry = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8')) as {
    items: { name: string; files: { path: string }[] }[]
  }
  const index = `src/components/${folder}/index.ts`
  return registry.items.find((i) => i.files.some((f) => f.path === index))?.name ?? null
}

export type StoryDoc = { file: string; name: string; summary: string; body: string[] }

/**
 * Parts that share a record whose Best practices are about props they don't
 * take. DateInput is one date in a field: Calendar's rules are about `min`,
 * `max`, `dateConstraints`, a range `value` and `numberOfMonths`.
 */
const NOT_COVERED = new Set(['DateInput'])

export function describeStory(root: string, file: string, rows: Row[]): StoryDoc {
  const story = fs.readFileSync(path.join(root, file), 'utf8')
  const folder = file.split('/')[2]
  const base = path.basename(file, '.stories.tsx')
  const inFolder = rows.filter((r) => r.folder === folder)
  // The file's name first (Chart.stories.tsx documents Chart, though its
  // `component` is ChartContainer), then the component it names.
  const component = componentName(story) ?? base
  const own =
    inFolder.find((r) => same(r.name, base)) ?? inFolder.find((r) => same(r.name, component))
  const name = own?.name ?? component
  const row = own ?? inFolder[0]
  if (!row) throw new Error(`${file}: no row for ${folder} in src/components/CLAUDE.md`)

  const components = path.join(root, 'src/components')
  const record = fs.readFileSync(path.join(components, folder, 'CLAUDE.md'), 'utf8')
  let practices = readPractices(record)
  let family = false
  if (practices === null && folder !== 'Chart') {
    const usesChart = fs
      .readdirSync(path.join(components, folder))
      .filter((f) => /\.tsx?$/.test(f) && !/\.(stories|test)\.tsx?$/.test(f))
      .some((f) =>
        /from '\.\.\/Chart/.test(fs.readFileSync(path.join(components, folder, f), 'utf8')),
      )
    if (usesChart) {
      practices = readPractices(fs.readFileSync(path.join(components, 'Chart/CLAUDE.md'), 'utf8'))
      family = true
    }
  }
  // A record shared by several components splits its rules by part. When the
  // parts have story files of their own (Input, InputGroup), each gets its own
  // part; when one story file covers them all (Checkbox and Checkbox Group), it
  // gets every part.
  const siblings = fs
    .readdirSync(path.join(components, folder))
    .filter((f) => f.endsWith('.stories.tsx')).length
  const mine = siblings > 1 ? practices?.filter((g) => g.part && same(g.part, name)) : undefined
  // A part the record's unsplit rules don't fit, because every rule names a prop
  // it doesn't take, gets none rather than its sibling's (site FINDINGS 57).
  const groups =
    NOT_COVERED.has(name) && !mine?.length ? [] : mine?.length ? mine : (practices ?? [])

  const summary = own ? row.purpose : `part of ${row.name}: ${row.purpose}`
  // What the import names: the export, so `Radio.Card` imports `Radio`.
  const exportName = component.split('.')[0]
  // Components the examples render from the story folder's own `story-*`
  // files (Nav's `Logo`) are stand-ins; Storybook lists them on the import
  // line all the same.
  const placeholders = [...story.matchAll(/import \{([^}]*)\} from '\.\/story-[^']*'/g)]
    .flatMap((m) => m[1].split(',').map((n) => n.trim().split(' as ')[0].trim()))
    .filter((n) => /^[A-Z]/.test(n) && new RegExp(`<${n}[\\s.>/]`).test(story))
  const item = registryName(root, folder)
  const body: string[] = [
    ...wrap(`**${name}**: ${summary}.`, '', ''),
    '',
    ...wrap(
      `Import it as the examples below do, \`import { ${exportName} } from` +
        ` 'yet-another-design-system'\`. In this repo that name is \`src/index.ts\`, so it works` +
        ` in \`apps/\` and anywhere outside \`src/\`. Inside \`src/\`, import from the folder` +
        ` (\`../${folder}\`) instead, because the index imports every component.` +
        (item
          ? ` In another project, install it with \`npx shadcn@latest add @yads/${item}\` and import it` +
            ` from \`@/components/${folder}\`.`
          : ''),
      '',
      '',
    ),
    '',
    ...(placeholders.length
      ? [
          ...wrap(
            `${placeholders.map((p) => `\`${p}\``).join(' and ')} in the examples ` +
              `${placeholders.length > 1 ? 'are placeholders' : 'is a placeholder'} from the story ` +
              `file, not part of the library; pass your own.`,
            '',
            '',
          ),
          '',
        ]
      : []),
  ]
  if (groups.length) {
    if (family)
      body.push(
        ...wrap(
          "No Best practices of its own yet. These are the data-viz family's, from Chart's record.",
          '',
          '',
        ),
        '',
      )
    body.push(...practiceLines(groups))
    // A chart's own rules add to the family's; they don't replace them.
    if (!family && folder !== 'Chart' && drawsPlot(path.join(components, folder)))
      body.push(
        ...wrap("The data-viz family's rules apply too, from Chart's record.", '', ''),
        '',
        ...practiceLines(
          readPractices(fs.readFileSync(path.join(components, 'Chart/CLAUDE.md'), 'utf8')) ?? [],
        ),
      )
  } else if (NOT_COVERED.has(name))
    body.push(
      ...wrap(
        `No Best practices of its own yet. The ${folder} record's rules are about props` +
          ` ${name} doesn't take.`,
        '',
        '',
      ),
      '',
    )
  else body.push('No Best practices section in its record yet.', '')
  body.push(
    ...wrap(
      `Why each rule holds, and the decisions behind the props, are in` +
        ` \`src/components/${folder}/CLAUDE.md\`.`,
      '',
      '',
    ),
  )
  return { file, name, summary, body }
}

export function renderComment(doc: StoryDoc): string {
  const lines = [...doc.body, '', ...wrap(`@summary ${doc.summary}`, '', '')]
  const clean = (l: string) => l.replaceAll('*/', '*\\/')
  return ['/**', ...lines.map((l) => (l ? ` * ${clean(l)}` : ' *')), ' */'].join('\n')
}

/** Every story file under src/components, in a stable order. */
export function storyFiles(root: string): string[] {
  return fs
    .globSync('src/components/**/*.stories.tsx', { cwd: root })
    .map((f) => f.split(path.sep).join('/'))
    .sort()
}

const META = /\n(\/\*\*(?:(?!\*\/)[\s\S])*\*\/\n)?const meta\b/

/** The story file with its generated comment in place, and any old `/**` above it demoted. */
export function withComment(story: string, comment: string): string {
  const m = META.exec(story)
  if (!m) throw new Error('no `const meta` in the story file')
  return (
    story.slice(0, m.index) + '\n' + comment + '\nconst meta' + story.slice(m.index + m[0].length)
  )
}

/** The comment currently above `const meta`, or null. */
export function currentComment(story: string): string | null {
  return META.exec(story)?.[1]?.trimEnd() ?? null
}

export function buildStoryDocs(root: string): Map<string, string> {
  const rows = readTable(fs.readFileSync(path.join(root, 'src/components/CLAUDE.md'), 'utf8')).map(
    ({ folder, entry }) => ({ folder, ...entry }),
  )
  const out = new Map<string, string>()
  for (const file of storyFiles(root)) {
    // A story file that names no component (Dashboard) is a worked example, not
    // a component: the manifest has no props to show for it and drops its
    // description, so there is nothing to write.
    if (!componentName(fs.readFileSync(path.join(root, file), 'utf8'))) continue
    out.set(file, renderComment(describeStory(root, file, rows)))
  }
  return out
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = path.join(import.meta.dirname, '..')
  let changed = 0
  for (const [file, comment] of buildStoryDocs(root)) {
    const full = path.join(root, file)
    const story = fs.readFileSync(full, 'utf8')
    const next = withComment(story, comment)
    if (next !== story) {
      fs.writeFileSync(full, next)
      changed++
    }
  }
  console.log(`rewrote the doc comment in ${changed} story files`)
}
