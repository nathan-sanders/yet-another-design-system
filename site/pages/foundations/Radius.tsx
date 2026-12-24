import type { ReactNode } from 'react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Input } from '../../../src/components/Input'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { DocPage, DocSection } from '../../docs/DocPage'
import {
  RADIUS_MODES,
  RADIUS_ROLES,
  RADIUS_SCALE,
  stepPx,
  type RadiusMode,
  type RadiusRole,
  type RadiusStep,
} from './radiusScale'

const mono = (text: ReactNode, color?: 'subtle') => (
  <Text render={<span />} mono color={color} className="whitespace-nowrap">
    {text}
  </Text>
)

const SCALE_COLUMNS: TableColumn<RadiusStep>[] = [
  {
    key: 'token',
    header: 'Token',
    width: pixel(200),
    renderCell: (s) => mono(`--radius-${s.step}`),
  },
  {
    key: 'value',
    header: 'Value',
    width: pixel(120),
    renderCell: (s) => mono(s.px === 0 ? '0' : `${s.px}px`, 'subtle'),
  },
  {
    key: 'figma',
    header: 'Figma variable',
    width: pixel(300),
    renderCell: (s) => mono(`border-radius/rounded-${s.step}`),
  },
  {
    key: 'sample',
    header: 'Sample',
    width: proportional(1, 100),
    renderCell: (s) => (
      <span
        aria-hidden
        className={`block h-12 w-16 border border-content-primary bg-surface-background-subtle ${s.sample}`}
      />
    ),
  },
]

const MODE_NAMES: Record<RadiusMode, string> = {
  default: 'Default',
  soft: 'Soft',
  round: 'Round',
  sharp: 'Sharp',
}

const ROLE_COLUMNS: TableColumn<RadiusRole>[] = [
  { key: 'role', header: 'Role', width: pixel(150), renderCell: (r) => r.name },
  {
    key: 'utility',
    header: 'Utility',
    width: pixel(230),
    renderCell: (r) => mono(`rounded-${r.token}`),
  },
  ...RADIUS_MODES.map((mode): TableColumn<RadiusRole> => ({
    key: mode,
    header: MODE_NAMES[mode],
    width: proportional(1, 100),
    renderCell: (r) => mono(`${r.steps[mode]} · ${stepPx(r.steps[mode])}`, 'subtle'),
  })),
]

/** The Shape modes demo: one card, input and button, rounded by the mode its frame sets. */
function ModeSample({ mode }: { mode: RadiusMode }) {
  return (
    <div className="flex min-w-0 flex-1 basis-40 flex-col gap-2">
      <Text size="sm" weight="semibold" color="subtle">
        {MODE_NAMES[mode]}
      </Text>
      <div
        data-radius={mode}
        className="flex flex-col items-start gap-3 rounded-container-outer border border-surface-border bg-surface-background-primary p-4"
      >
        <Text weight="semibold">Invite a teammate</Text>
        <Input
          aria-label={`Email, ${MODE_NAMES[mode]} mode`}
          placeholder="Placeholder..."
          className="w-full"
        />
        <Button>Send invite</Button>
      </div>
    </div>
  )
}

const component = `<section className="rounded-container-outer border border-surface-border p-4">
  <input className="rounded-input border border-input-border px-3" />
  <button className="rounded-button bg-action-primary-background px-3">Send invite</button>
</section>`

const root = `<html data-radius="soft">`

/** `Foundations / Radius` (`40006764:39006`). */
export function Radius() {
  return (
    <DocPage
      title="Radius"
      meta="src/styles/theme.css · Figma: Border Radius, Design Tokens / border-radius"
      lede="An eleven-step scale, and eight roles that pick a step for each shape mode. Components round with the role, so one switch reshapes the whole library."
    >
      <DocSection id="overview" title="Overview">
        <Text>
          Most corners don’t pick from the scale directly. Where a shape has a role (Button, Input,
          Container Outer and the rest) the component rounds with the role,{' '}
          <Code>rounded-button</Code>, and the role points at a step.
        </Text>
        <Text>
          Roles resolve through the Border Radius collection, which has four modes: Default, Soft,
          Round and Sharp. Set <Code>data-radius</Code> on <Code>{'<html>'}</Code> in code, or
          switch the collection’s mode on a frame in Figma. Default matches the original classes, so
          choosing it changes nothing.
        </Text>
        <Text>
          The scale is what the roles point at, and what the few unbound corners use: pills, avatars
          and charts.
        </Text>
      </DocSection>

      <DocSection id="shape-modes" title="Shape modes">
        <Text>
          The same card, input and button in each mode. Each frame sets its own{' '}
          <Code>data-radius</Code>, the way it does on <Code>{'<html>'}</Code> for the whole page.
        </Text>
        <div
          data-demo
          className="flex flex-wrap gap-4 rounded-lg border border-surface-border bg-surface-background-primary p-6"
        >
          {RADIUS_MODES.map((mode) => (
            <ModeSample key={mode} mode={mode} />
          ))}
        </div>
      </DocSection>

      <DocSection id="scale" title="Scale">
        <Text>
          Eleven steps from square to pill. <Code>2xs</Code> was added with the roles, for Sharp
          mode’s inner corners.
        </Text>
        <Table label="Radius scale" columns={SCALE_COLUMNS} data={RADIUS_SCALE} idKey="step" />
      </DocSection>

      <DocSection id="roles" title="Roles">
        <Text>
          What each role points at in each mode. Input Inner is a control nested inside an input,
          Container Inner is a surface inside a card, and Bubble Tip is the tighter corner of a chat
          message.
        </Text>
        <Table label="Radius roles" columns={ROLE_COLUMNS} data={RADIUS_ROLES} idKey="token" />
        <Text>
          Two components depart on purpose. NumberInput’s steppers use <Code>rounded-l-input</Code>{' '}
          and <Code>rounded-r-input</Code> so they sit flush, unlike Figma’s inset Input Inner, and
          Link keeps <Code>rounded-[0.4em]</Code>.
        </Text>
      </DocSection>

      <DocSection id="using-radius-tokens" title="Using radius tokens">
        <Text>
          Round with the role utility, and switch the mode once, on <Code>{'<html>'}</Code>. A
          section can set its own <Code>data-radius</Code> too, as the frames above do.
        </Text>
        <CodeBlock code={component} language="tsx" title="InviteCard.tsx" lineNumbers />
        <CodeBlock code={root} language="html" title="index.html" lineNumbers />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: (
              <>
                Round with a role when the shape has one: <Code>rounded-button</Code>,{' '}
                <Code>rounded-input</Code>, <Code>rounded-container-outer</Code>.
              </>
            ),
          },
          {
            kind: 'do',
            text: 'Use the Inner roles for a surface nested inside another, so the inner curve stays tighter than the outer one.',
          },
          {
            kind: 'do',
            text: 'Bind Figma corners to the Border Radius variables, so the file follows the mode switch the way the code does.',
          },
          {
            kind: 'dont',
            text: 'Hard-code a step on a shape that has a role. It looks right in Default and wrong in the other three modes.',
          },
          {
            kind: 'dont',
            text: (
              <>
                Reach for <Code>rounded-full</Code> to make buttons pills. Round mode already does
                that wherever the design wants it.
              </>
            ),
          },
        ]}
      />
    </DocPage>
  )
}
