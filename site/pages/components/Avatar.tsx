import { AtSign, Heart, MessageCircle } from 'lucide-react'

import { Avatar, AvatarGroup } from '../../../src/components/Avatar'
import samplePhoto from '../../../src/components/Avatar/sample-photo.png'
import { Code } from '../../../src/components/Code'
import { Icon } from '../../../src/components/Icon'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { AvatarPlayground } from './AvatarPlayground'

/** The stories' team: one photo, the rest initials. */
const TEAM = [
  { name: 'Nathan Sanders', src: samplePhoto },
  { name: 'Ada Lovelace' },
  { name: 'Grace Hopper' },
  { name: 'Katherine Johnson' },
  { name: 'Margaret Hamilton' },
]

const heroCode = `<Avatar name="Nathan Sanders" src={photo} status="online" />
<Avatar name="Ada Lovelace" status="unavailable" />
<Avatar name="Grace Hopper" status="offline" />
<AvatarGroup>
  <Avatar name="Nathan Sanders" src={photo} />
  <Avatar name="Ada Lovelace" />
  <Avatar name="Grace Hopper" />
  <AvatarGroup.Overflow count={2} />
</AvatarGroup>`

const contentCode = `<Avatar size="large" name="Nathan Sanders" src={photo} />
<Avatar size="large" name="Nathan Sanders" />
<Avatar size="large" name="Ada" />
<Avatar size="large" />
<Avatar size="large" count={3} />`

const statusCode = `<Avatar name="Nathan Sanders" src={photo} status="online" />
<Avatar name="Nathan Sanders" src={photo} status="offline" />
<Avatar name="Nathan Sanders" src={photo} status="unavailable" />
<Avatar size="x-large" name="Nathan Sanders" src={photo} status="online" />`

const badgeCode = `<Avatar name="Nathan Sanders" src={photo} badge={<Icon icon={AtSign} size="small" />} />
<Avatar name="Maria Lopez" badge={<Icon icon={MessageCircle} size="small" />} />
<Avatar
  name="Ada Lovelace"
  badge={<Icon icon={Heart} size="small" />}
  badgeLabel="Liked"
/>`

const groupCode = `<AvatarGroup>
  {people.slice(0, 4).map((person) => (
    <Avatar key={person.id} src={person.photo} name={person.name} />
  ))}
  <AvatarGroup.Overflow count={people.length - 4} />
</AvatarGroup>
<AvatarGroup size="small">…</AvatarGroup>
<AvatarGroup surface="card-primary">…</AvatarGroup>`

function Group({ size, shown = 4 }: { size?: 'small' | 'base'; shown?: number }) {
  return (
    <AvatarGroup size={size}>
      {TEAM.slice(0, shown).map((person) => (
        <Avatar key={person.name} name={person.name} src={person.src} />
      ))}
      <AvatarGroup.Overflow count={TEAM.length - shown} />
    </AvatarGroup>
  )
}

const CONTRAST: ContrastPair[] = [
  {
    part: 'Initials',
    foreground: 'decorative-neutral-foreground',
    background: 'decorative-neutral-background',
    against: 'Initials and +N on the fallback circle.',
  },
  {
    part: 'Online dot',
    foreground: 'feedback-success-highlight',
    background: 'surface-canvas',
    against: 'The dot on its canvas-colored ring.',
    minimum: 3,
  },
  {
    part: 'Unavailable dot',
    foreground: 'feedback-danger-highlight',
    background: 'surface-canvas',
    against: 'The dot on its canvas-colored ring.',
    minimum: 3,
  },
  {
    part: 'Offline dot',
    foreground: 'surface-border-emphasized',
    background: 'surface-canvas',
    against: 'The dot’s outline on its canvas-colored ring and fill.',
    minimum: 3,
  },
  {
    part: 'Badge',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'The glyph a caller puts in the badge, in its disc.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'focus-focus-inner-border',
    against: 'Outer ring on the 2px gap inside it, on a linked or clickable avatar.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-avatar--in-context"
          code={heroCode}
          description="A photo, initials when there is none, a presence dot, and a group that ends in a count."
          preview={
            <>
              <Avatar name="Nathan Sanders" src={samplePhoto} status="online" />
              <Avatar name="Ada Lovelace" status="unavailable" />
              <Avatar name="Grace Hopper" status="offline" />
              <AvatarGroup>
                {TEAM.slice(0, 3).map((person) => (
                  <Avatar key={person.name} name={person.name} src={person.src} />
                ))}
                <AvatarGroup.Overflow count={2} />
              </AvatarGroup>
            </>
          }
        />,
        <ComponentUsage key="usage" name="Avatar" registry="avatar">
          Avatar shows a person or a team as a photo, their initials, or a count. AvatarGroup comes
          from the same import, for a set of people. For a logo, a product image or anything that
          isn’t a person or a team, use an image or an Icon.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-content"
              title="Avatar — Content"
              subtitle="Photo, initials, glyph or count, from what you pass"
            >
              <ExampleCard
                storybook="components-avatar--fallbacks"
                code={contentCode}
                description={
                  <>
                    There is no content prop. <Code>src</Code> gives a photo, <Code>name</Code> the
                    initials, <Code>count</Code> a <Code>+N</Code>, and none of them a person glyph.
                  </>
                }
                preview={
                  <>
                    <Avatar size="large" name="Nathan Sanders" src={samplePhoto} />
                    <Avatar size="large" name="Nathan Sanders" />
                    <Avatar size="large" name="Ada" />
                    <Avatar size="large" />
                    <Avatar size="large" count={3} />
                  </>
                }
              />
            </Example>
            <Example id="example-status" title="Avatar — Status" subtitle="A shape and a color">
              <ExampleCard
                storybook="components-avatar--status"
                code={statusCode}
                description="Online is a filled disc, offline a ring, unavailable a disc with a bar, so the three survive without color. The dot scales with the avatar."
                preview={
                  <>
                    <Avatar name="Nathan Sanders" src={samplePhoto} status="online" />
                    <Avatar name="Nathan Sanders" src={samplePhoto} status="offline" />
                    <Avatar name="Nathan Sanders" src={samplePhoto} status="unavailable" />
                    <Avatar
                      size="x-large"
                      name="Nathan Sanders"
                      src={samplePhoto}
                      status="online"
                    />
                  </>
                }
              />
            </Example>
            <Example id="example-badge" title="Avatar — Badge" subtitle="A mark on the corner">
              <ExampleCard
                storybook="components-avatar--badge"
                code={badgeCode}
                description={
                  <>
                    <Code>badge</Code> puts a 20px disc in the corner instead of a status; the
                    corner holds one or the other. Say what it means with <Code>badgeLabel</Code>.
                  </>
                }
                preview={
                  <>
                    <Avatar
                      name="Nathan Sanders"
                      src={samplePhoto}
                      badge={<Icon icon={AtSign} size="small" />}
                    />
                    <Avatar name="Maria Lopez" badge={<Icon icon={MessageCircle} size="small" />} />
                    <Avatar
                      name="Ada Lovelace"
                      badge={<Icon icon={Heart} size="small" />}
                      badgeLabel="Liked"
                    />
                  </>
                }
              />
            </Example>
            <Example
              id="example-group"
              title="AvatarGroup — Overflow"
              subtitle="A few faces, then a count"
            >
              <ExampleCard
                storybook="components-avatargroup--overflow"
                code={groupCode}
                description={
                  <>
                    The group does not count for you: slice the list, and hand the rest to{' '}
                    <Code>AvatarGroup.Overflow</Code>. <Code>size</Code> and <Code>surface</Code>{' '}
                    are set once on the group and reach every avatar in it.
                  </>
                }
                preview={
                  <div className="flex flex-col items-center gap-4">
                    <Group />
                    <Group size="small" shown={2} />
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            The Properties tab drives <Code>Avatar</Code>. The group’s parts take these.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'Props']}
            first={200}
            rows={[
              [
                'AvatarGroup',
                <>
                  <Code>children</Code>, the avatars and an optional Overflow. <Code>size</Code>,
                  for every avatar in it; a child’s own size wins. <Code>surface</Code>, the fill
                  behind the group, which the ring between circles is painted in.
                </>,
              ],
              [
                'AvatarGroup.Overflow',
                <>
                  <Code>count</Code>, required, drawn as <Code>+N</Code>. <Code>children</Code>{' '}
                  replaces the text, for a capped “99+”. <Code>label</Code> is the spoken name, “N
                  more” by default. <Code>onClick</Code> makes it a button that opens the full list.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              ['Circle', 'The photo, cropped to a circle, or the fallback underneath it.'],
              [
                'Fallback',
                'Initials, a +N count or a person glyph, on the Decorative neutral fill.',
              ],
              ['Status', 'A presence dot in the bottom-right, ringed in the surface color.'],
              ['Badge', 'A 20px disc in the same corner, in place of a status.'],
              [
                'Group ring',
                'In a group, a band of the surface color around each circle, so the overlaps read apart.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Avatar/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Always pass a name so the avatar can show initials if the photo fails to load, and so screen readers can announce who it represents.',
            },
            {
              kind: 'do',
              text: 'Add a status dot when knowing someone’s availability matters, like in chat or team views.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Wrap an Avatar in <Code>Tooltip</Code> when it needs to show its name. There is no
                  built-in tooltip to turn off — Astryx’s was left out deliberately, and composing
                  one is the whole answer.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Keep a group to three to five visible avatars when the list is long. There is no{' '}
                  <Code>max</Code> prop — slice the list yourself and pass the remainder to{' '}
                  <Code>AvatarGroup.Overflow</Code>.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Pass the real hidden count to count so the accessible label matches the visible indicator.',
            },
            {
              kind: 'do',
              text: 'Use short custom text such as +12 or 99+. The indicator is circular for short counts and grows into a pill for wider counts so the number always fits.',
            },
            {
              kind: 'do',
              text: 'Provide onClick when the overflow opens a member list, popover, or detail view.',
            },
            {
              kind: 'dont',
              text: 'Use Avatar for logos, product images, or anything that isn’t a person or team. Use an image or icon instead.',
            },
            {
              kind: 'dont',
              text: 'Force a square or custom shape. Avatars are always circular to stay consistent across the system.',
            },
            {
              kind: 'dont',
              text: 'Don’t nest AvatarGroups; use a single group with all avatars.',
            },
            {
              kind: 'dont',
              text: 'Do not use long labels inside the indicator; place longer participant details next to the group instead.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            A plain avatar takes no focus. With <Code>href</Code> it is a link and with{' '}
            <Code>onClick</Code> a button, and the browser handles the keys.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Tab', 'Moves to a linked or clickable avatar, or a clickable Overflow.'],
              ['Enter', 'Follows the link, or presses the button.'],
              ['Space', 'Presses the button.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>One name per avatar, with the status folded into it.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  <Code>role="img"</Code> on a plain avatar; a link or a button when it has{' '}
                  <Code>href</Code> or <Code>onClick</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  <Code>alt</Code>, or else <Code>name</Code>, then the status and the badge label:
                  “Nathan Sanders, Online”. A count with no name is “3 more”.
                </>,
              ],
              [
                'Required',
                <>
                  A link or button avatar won’t compile without <Code>name</Code> or{' '}
                  <Code>alt</Code>.
                </>,
              ],
              [
                'Unnamed',
                <>
                  With nothing to say (no name, alt, count, status or badge label) it is{' '}
                  <Code>aria-hidden</Code>: decoration beside text that already says who it is.
                </>,
              ],
              [
                'Overflow',
                <>
                  <Code>role="img"</Code>, or a button with <Code>onClick</Code>, named by{' '}
                  <Code>label</Code> or “N more”.
                </>,
              ],
              ['Dot and badge', 'Both hidden; their words are in the avatar’s name.'],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, on the default canvas surface. Text needs
            4.5:1; the status dots, the badge glyph and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and
            1.4.11). Each status also has its own shape, so none depends on color alone.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Avatar's (and AvatarGroup's) Overview, Properties and Accessibility, on the Button and Radial template. */
export function AvatarPage() {
  return (
    <ComponentPage
      title="Avatar"
      source="src/components/Avatar"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <AvatarPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
