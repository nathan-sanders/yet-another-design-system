import { Copy, Plus, RefreshCw, Sparkles, ThumbsDown, ThumbsUp } from 'lucide-react'

import { Avatar } from '../../../src/components/Avatar'
import { Badge } from '../../../src/components/Badge'
import { Button } from '../../../src/components/Button'
import { Card } from '../../../src/components/Card'
import { ChatComposer, ChatMessage, ThoughtProcess, ToolCall } from '../../../src/components/Chat'
import { Code } from '../../../src/components/Code'
import { Icon } from '../../../src/components/Icon'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ChatPlayground } from './ChatPlayground'

/** The conversation the stories draw (`story-data.ts`), the reply cut to its first sentences. */
const PROMPT = 'Does the default chat bubble still read in dark mode? It looks close to the page.'
const REPLY =
  'It reads, but only on a primary surface. The default bubble is surface-background-subtle, which is the canvas color in both themes, so on the page canvas it vanishes.'
const TOOL_CALLS = [
  'Read tokens/semantic.json',
  'Measured surface-background-subtle on both canvases',
  'Checked the record for the surface rule',
]

const heroCode = `<div role="log" aria-label="Conversation">
  <ChatMessage
    direction="sent"
    sender="You"
    metadata={<ChatMessage.Metadata timestamp="12:30 PM" dateTime="2026-09-17T12:30" />}
  >
    <ChatMessage.Bubble>
      Does the default chat bubble still read in dark mode? It looks close to the page.
    </ChatMessage.Bubble>
  </ChatMessage>
  <ThoughtProcess label="Checked the bubble against both surfaces">
    <ToolCall status="done">Read tokens/semantic.json</ToolCall>
    <ToolCall status="done">Measured surface-background-subtle on both canvases</ToolCall>
    <ToolCall status="done">Checked the record for the surface rule</ToolCall>
  </ThoughtProcess>
  <ChatMessage
    sender="Assistant"
    layout="fill"
    metadata={
      <ChatMessage.Metadata
        timestamp="12:31 PM"
        dateTime="2026-09-17T12:31"
        actions={
          <>
            <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy" />
            <Button appearance="ghost" size="small" startIcon={RefreshCw} aria-label="Regenerate" />
          </>
        }
      />
    }
  >
    <ChatMessage.Bubble appearance="ghost">
      It reads, but only on a primary surface. The default bubble is
      surface-background-subtle, which is the canvas color in both themes, so on
      the page canvas it vanishes.
    </ChatMessage.Bubble>
  </ChatMessage>
</div>
<ChatComposer aria-label="Reply" placeholder="Reply" onSubmit={send} />`

const bubblesCode = `<ChatMessage.Bubble>Chat message</ChatMessage.Bubble>
<ChatMessage.Bubble appearance="emphasized">Chat message</ChatMessage.Bubble>
<ChatMessage.Bubble appearance="ghost">Chat message</ChatMessage.Bubble>
<ChatMessage.Bubble direction="sent">Chat message</ChatMessage.Bubble>
<ChatMessage.Bubble direction="sent" size="small">Chat message</ChatMessage.Bubble>`

const groupCode = `<ChatMessage
  direction="sent"
  avatar={<Avatar size="small" name="Nathan Sanders" />}
  metadata={<ChatMessage.Metadata status="delivered" timestamp="11:00 AM" />}
>
  <ChatMessage.Bubble>I have a couple of questions about the new API.</ChatMessage.Bubble>
  <ChatMessage.Bubble>First, how should we handle pagination?</ChatMessage.Bubble>
</ChatMessage>
<ChatMessage
  sender="Agent"
  avatar={<Avatar size="small" name="Agent" />}
  metadata={<ChatMessage.Metadata timestamp="11:01 AM" actions={<Actions />} />}
>
  <ChatMessage.Bubble>
    For pagination, use cursor-based with a limit parameter.
  </ChatMessage.Bubble>
</ChatMessage>`

const reactionsCode = `<ChatMessage
  direction="sent"
  metadata={<ChatMessage.Metadata status="read" timestamp="12:30 PM" />}
>
  <ChatMessage.Bubble
    reactions={<ChatMessage.Reactions items={[{ emoji: "👍" }, { emoji: "❤️" }]} />}
  >
    Chat message
  </ChatMessage.Bubble>
</ChatMessage>
<ChatMessage metadata={<ChatMessage.Metadata timestamp="12:31 PM" />}>
  <ChatMessage.Bubble
    reactions={<ChatMessage.Reactions items={[{ emoji: "👍", count: 3 }]} />}
  >
    Chat message
  </ChatMessage.Bubble>
</ChatMessage>`

const teamCode = `<div role="log" aria-label="Team notes">
  <ChatMessage
    layout="fill"
    avatar={<Avatar name="Nathan Sanders" size="small" />}
    header={
      <ChatMessage.Header
        name="Nathan Sanders"
        badge={<Badge>Internal</Badge>}
        timestamp="16d"
      />
    }
  >
    <ChatMessage.Bubble>
      Can we swap the hero for the overhead shot? It reads better at thumbnail size.
    </ChatMessage.Bubble>
  </ChatMessage>
  <ChatMessage
    layout="fill"
    avatar={<Avatar name="Katie Powell" size="small" />}
    header={
      <ChatMessage.Header
        name="Katie Powell"
        badge={<Badge>Internal</Badge>}
        timestamp="16d"
        dateTime="2026-10-01T09:00"
      />
    }
  >
    <ChatMessage.Bubble>
      Swapped. I also moved it to 9 am so it lands before the lunch rush.
    </ChatMessage.Bubble>
  </ChatMessage>
</div>`

const thoughtCode = `{/* The mark is your application's: pass it through icon. */}
<ThoughtProcess thinking elapsed={1} icon={<Mark />}>
  <ToolCall status="done">Read the design system</ToolCall>
  <ToolCall status="running">Checking the token layer</ToolCall>
  <ToolCall>Drafting a reply</ToolCall>
</ThoughtProcess>
<ThoughtProcess defaultOpen>
  <ToolCall status="done">Toolcall label</ToolCall>
  <ToolCall status="done">Toolcall label</ToolCall>
</ThoughtProcess>`

const toolCallCode = `<Card>
  <ToolCall status="pending">Drafting a reply</ToolCall>
  <ToolCall status="running">Checking the token layer</ToolCall>
  <ToolCall status="done">Read the design system</ToolCall>
  <ToolCall status="error">Fetch the changelog</ToolCall>
  <ToolCall
    status="done"
    detail="src/components/Button/Button.tsx — 214 lines, 1 export."
  >
    Read Button.tsx
  </ToolCall>
</Card>`

const composerCode = `<ChatComposer
  aria-label="Message"
  placeholder="How can I help today?"
  onSubmit={send}
  actions={<Button appearance="ghost" startIcon={Plus} aria-label="Attach" />}
/>
<ChatComposer
  aria-label="Message"
  size="small"
  defaultValue="Wait, one more thing"
  streaming
  onStop={stop}
/>`

/** The ghost buttons a received message offers, as the stories draw them (Tooltips left out). */
function Actions({ rate = false }: { rate?: boolean }) {
  return (
    <>
      <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy" />
      <Button appearance="ghost" size="small" startIcon={RefreshCw} aria-label="Regenerate" />
      {rate && (
        <>
          <Button appearance="ghost" size="small" startIcon={ThumbsUp} aria-label="Good response" />
          <Button
            appearance="ghost"
            size="small"
            startIcon={ThumbsDown}
            aria-label="Bad response"
          />
        </>
      )}
    </>
  )
}

/** A stand-in for the application's mark: the `icon` slot is the app's, at 24px. */
function Mark() {
  return <Icon icon={Sparkles} size="x-large" className="text-content-emphasized" />
}

/** The examples' column: as wide as the card allows, up to a chat column's measure. */
const column = 'flex w-full max-w-140 flex-col gap-4'

const CONTRAST: ContrastPair[] = [
  {
    part: 'Bubble',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'Text on the default bubble. Reaction pills paint the same pair.',
  },
  {
    part: 'Emphasized bubble',
    foreground: 'content-inverse',
    background: 'surface-background-emphasized',
    against: 'Text on the inverse fill.',
  },
  {
    part: 'Ghost bubble',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'Text straight on the log’s surface.',
  },
  {
    part: 'Header name',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'The visible sender on the log’s surface.',
  },
  {
    part: 'Quiet text',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against:
      'Timestamps, delivery status, the thought row and tool call labels, on the log’s surface or a Card.',
  },
  {
    part: 'Failed',
    foreground: 'content-danger',
    background: 'surface-background-primary',
    against: 'A failed delivery and a failed tool call. The word says it too.',
  },
  {
    part: 'Composer text',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'What is typed, on the field.',
  },
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'The italic placeholder on the field.',
  },
  {
    part: 'Composer border',
    foreground: 'input-border',
    background: 'surface-background-primary',
    against: 'The box’s edge against the log’s surface, which identifies the field.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-background-primary',
    against: 'Outer ring on the log’s surface.',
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
          surface="primary"
          storybook="components-chatmessage--in-context"
          code={heroCode}
          description="A prompt, the assistant’s folded thought process, its reply as page text, and the composer under the log. The log sits on the primary surface, as every chat log must."
          preview={
            <div className={column}>
              <div role="log" aria-label="Conversation" className="flex flex-col gap-2">
                <ChatMessage
                  direction="sent"
                  sender="You"
                  metadata={
                    <ChatMessage.Metadata timestamp="12:30 PM" dateTime="2026-09-17T12:30" />
                  }
                >
                  <ChatMessage.Bubble>{PROMPT}</ChatMessage.Bubble>
                </ChatMessage>
                <ThoughtProcess label="Checked the bubble against both surfaces">
                  {TOOL_CALLS.map((call) => (
                    <ToolCall key={call} status="done">
                      {call}
                    </ToolCall>
                  ))}
                </ThoughtProcess>
                <ChatMessage
                  sender="Assistant"
                  layout="fill"
                  metadata={
                    <ChatMessage.Metadata
                      timestamp="12:31 PM"
                      dateTime="2026-09-17T12:31"
                      actions={<Actions />}
                    />
                  }
                >
                  <ChatMessage.Bubble appearance="ghost">{REPLY}</ChatMessage.Bubble>
                </ChatMessage>
              </div>
              <ChatComposer aria-label="Reply" placeholder="Reply" />
            </div>
          }
        />,
        <ComponentUsage
          key="usage"
          name="Chat"
          registry="chat"
          imports={['ChatComposer', 'ChatMessage', 'ThoughtProcess', 'ToolCall']}
        >
          The Chat folder is a conversation in four components. <Code>ChatMessage</Code> is one
          turn: who said what and when. <Code>ThoughtProcess</Code> folds away what an assistant did
          before it answered, and <Code>ToolCall</Code> is one step inside it.{' '}
          <Code>ChatComposer</Code> is where the next message is written and sent. Use them for a
          messaging thread or an assistant. For a comment box that is not a conversation, use
          TextArea.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Each part on its own, with the code behind it.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-bubbles"
              title="ChatMessage — Bubbles"
              subtitle="Three appearances, two sizes, a tail on the sender’s side"
            >
              <ExampleCard
                surface="primary"
                storybook="components-chatmessage--variants"
                code={bubblesCode}
                description={
                  <>
                    Default is the quiet fill, emphasized the inverse one, and ghost keeps the
                    padding with no fill, for a long reply that should read as page text. Inside a{' '}
                    <Code>ChatMessage</Code> a bubble takes its direction from the message; on its
                    own it takes <Code>direction</Code>.
                  </>
                }
                preview={
                  <div className="grid grid-cols-2 items-end gap-4">
                    <div className="flex flex-col items-start gap-2">
                      <ChatMessage.Bubble>Chat message</ChatMessage.Bubble>
                      <ChatMessage.Bubble appearance="emphasized">Chat message</ChatMessage.Bubble>
                      <ChatMessage.Bubble appearance="ghost">Chat message</ChatMessage.Bubble>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <ChatMessage.Bubble direction="sent">Chat message</ChatMessage.Bubble>
                      <ChatMessage.Bubble direction="sent" size="small">
                        Chat message
                      </ChatMessage.Bubble>
                    </div>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-group"
              title="ChatMessage — Group"
              subtitle="Consecutive bubbles in one message, one metadata row under them"
            >
              <ExampleCard
                surface="primary"
                storybook="components-chatmessage--group"
                code={groupCode}
                description="A sent message reports whether it arrived; a received one offers things to do with it. The avatar sits beside the last bubble, not beside the timestamp."
                preview={
                  <div className={column}>
                    <ChatMessage
                      direction="sent"
                      avatar={<Avatar size="small" name="Nathan Sanders" />}
                      metadata={<ChatMessage.Metadata status="delivered" timestamp="11:00 AM" />}
                    >
                      <ChatMessage.Bubble>
                        I have a couple of questions about the new API.
                      </ChatMessage.Bubble>
                      <ChatMessage.Bubble>
                        First, how should we handle pagination?
                      </ChatMessage.Bubble>
                    </ChatMessage>
                    <ChatMessage
                      sender="Agent"
                      avatar={<Avatar size="small" name="Agent" />}
                      metadata={
                        <ChatMessage.Metadata timestamp="11:01 AM" actions={<Actions rate />} />
                      }
                    >
                      <ChatMessage.Bubble>
                        For pagination, use cursor-based with a limit parameter.
                      </ChatMessage.Bubble>
                    </ChatMessage>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-reactions"
              title="ChatMessage — Reactions"
              subtitle="Pills on the corner opposite the tail"
            >
              <ExampleCard
                surface="primary"
                storybook="components-chatmessage--with-reactions"
                code={reactionsCode}
                description="Display-only: the pills report what was said back, and nothing toggles one. A count shows when more than one person reacted."
                preview={
                  <div className={`${column} pt-4`}>
                    <ChatMessage
                      direction="sent"
                      metadata={<ChatMessage.Metadata status="read" timestamp="12:30 PM" />}
                    >
                      <ChatMessage.Bubble
                        reactions={
                          <ChatMessage.Reactions items={[{ emoji: '👍' }, { emoji: '❤️' }]} />
                        }
                      >
                        Chat message
                      </ChatMessage.Bubble>
                    </ChatMessage>
                    <ChatMessage metadata={<ChatMessage.Metadata timestamp="12:31 PM" />}>
                      <ChatMessage.Bubble
                        reactions={<ChatMessage.Reactions items={[{ emoji: '👍', count: 3 }]} />}
                      >
                        Chat message
                      </ChatMessage.Bubble>
                    </ChatMessage>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-team-thread"
              title="ChatMessage — Team thread"
              subtitle="A visible sender, for more than two people"
            >
              <ExampleCard
                surface="primary"
                storybook="components-chatmessage--team-thread"
                code={teamCode}
                description={
                  <>
                    In a one-to-one chat the side says who wrote it. In a team’s notes it doesn’t,
                    so <Code>header</Code> takes a <Code>ChatMessage.Header</Code>: the name, a
                    badge, the time at the far end. The avatar moves up beside it.
                  </>
                }
                preview={
                  <div role="log" aria-label="Team notes" className={column}>
                    <ChatMessage
                      layout="fill"
                      avatar={<Avatar name="Nathan Sanders" size="small" />}
                      header={
                        <ChatMessage.Header
                          name="Nathan Sanders"
                          badge={<Badge>Internal</Badge>}
                          timestamp="16d"
                        />
                      }
                    >
                      <ChatMessage.Bubble>
                        Can we swap the hero for the overhead shot? It reads better at thumbnail
                        size.
                      </ChatMessage.Bubble>
                    </ChatMessage>
                    <ChatMessage
                      layout="fill"
                      avatar={<Avatar name="Katie Powell" size="small" />}
                      header={
                        <ChatMessage.Header
                          name="Katie Powell"
                          badge={<Badge>Internal</Badge>}
                          timestamp="16d"
                          dateTime="2026-10-01T09:00"
                        />
                      }
                    >
                      <ChatMessage.Bubble>
                        Swapped. I also moved it to 9 am so it lands before the lunch rush.
                      </ChatMessage.Bubble>
                    </ChatMessage>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-thought-process"
              title="ThoughtProcess"
              subtitle="Thinking, then a summary that opens"
            >
              <ExampleCard
                surface="primary"
                storybook="components-thoughtprocess--thinking"
                code={thoughtCode}
                description={
                  <>
                    While <Code>thinking</Code>, a timer counts up and the label rotates through its
                    phrases under a shimmer. Once it stops, the row reads “Thought summary” and
                    opens onto a Card of tool calls. The mark here is a placeholder for your own.
                  </>
                }
                preview={
                  <div className={column}>
                    <ThoughtProcess thinking elapsed={1} icon={<Mark />}>
                      <ToolCall status="done">Read the design system</ToolCall>
                      <ToolCall status="running">Checking the token layer</ToolCall>
                      <ToolCall>Drafting a reply</ToolCall>
                    </ThoughtProcess>
                    <ThoughtProcess defaultOpen>
                      <ToolCall status="done">Toolcall label</ToolCall>
                      <ToolCall status="done">Toolcall label</ToolCall>
                    </ThoughtProcess>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-tool-call"
              title="ToolCall"
              subtitle="Four statuses, and a detail that opens"
            >
              <ExampleCard
                surface="primary"
                storybook="components-toolcall--statuses"
                code={toolCallCode}
                description={
                  <>
                    The glyph carries the status, and a screen reader hears it. Give a row a{' '}
                    <Code>detail</Code> and it becomes a disclosure; without one there is nothing to
                    open.
                  </>
                }
                preview={
                  <div className="w-full max-w-100">
                    <Card>
                      <ToolCall status="pending">Drafting a reply</ToolCall>
                      <ToolCall status="running">Checking the token layer</ToolCall>
                      <ToolCall status="done">Read the design system</ToolCall>
                      <ToolCall status="error">Fetch the changelog</ToolCall>
                      <ToolCall
                        status="done"
                        detail="src/components/Button/Button.tsx — 214 lines, 1 export."
                      >
                        Read Button.tsx
                      </ToolCall>
                    </Card>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-composer"
              title="ChatComposer"
              subtitle="Send, and stop while a reply arrives"
            >
              <ExampleCard
                surface="primary"
                storybook="components-chatcomposer--playground"
                code={composerCode}
                description={
                  <>
                    Enter sends and Shift+Enter breaks the line. The field grows to eight lines,
                    then scrolls. While <Code>streaming</Code>, the send button becomes stop and
                    Enter is held back.
                  </>
                }
                preview={
                  <div className={column}>
                    <ChatComposer
                      aria-label="Message"
                      placeholder="How can I help today?"
                      actions={<Button appearance="ghost" startIcon={Plus} aria-label="Attach" />}
                    />
                    <ChatComposer
                      aria-label="Message"
                      size="small"
                      defaultValue="Wait, one more thing"
                      streaming
                    />
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            first={200}
            rows={[
              [
                'ChatMessage',
                'One turn: an optional avatar beside a column of bubbles, with a metadata row under them. An <article>; the log around it is yours.',
              ],
              [
                'ChatMessage.Bubble',
                'One paragraph of the turn. Three corners round, the fourth on the sender’s side small: the tail.',
              ],
              [
                'ChatMessage.Header',
                'A visible sender row: name, an optional badge, the time at the far end.',
              ],
              [
                'ChatMessage.Metadata',
                'The row under the bubbles: a delivery status or a row of actions, then the time.',
              ],
              [
                'ChatMessage.Status',
                'Delivered, Read or Failed, a glyph and a word. Metadata draws it from status.',
              ],
              [
                'ChatMessage.Reactions',
                'Emoji pills pinned to the bubble’s top corner, opposite the tail.',
              ],
              [
                'ThoughtProcess',
                'A quiet row that opens onto a Card of what the assistant did. Leads with your mark while thinking.',
              ],
              [
                'ToolCall',
                'A status glyph and a label. With a detail, a chevron and an indented panel.',
              ],
              [
                'ChatComposer',
                'A raised box: a growing field above a row of actions, the send button last.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            The Properties tab drives <Code>ChatMessage</Code>. The other parts take these.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'Props']}
            first={200}
            rows={[
              [
                'ChatMessage.Bubble',
                <>
                  <Code>appearance</Code> (default, emphasized, ghost), <Code>size</Code> (default,
                  small), <Code>reactions</Code>, and <Code>direction</Code> for a bubble outside a
                  message.
                </>,
              ],
              [
                'ChatMessage.Header',
                <>
                  <Code>name</Code> (required), <Code>badge</Code>, <Code>timestamp</Code>,{' '}
                  <Code>dateTime</Code>.
                </>,
              ],
              [
                'ChatMessage.Metadata',
                <>
                  <Code>status</Code> (delivered, read, failed) or <Code>actions</Code>, never both;{' '}
                  <Code>timestamp</Code>, and <Code>dateTime</Code> to make it a{' '}
                  <Code>{'<time>'}</Code>.
                </>,
              ],
              [
                'ChatMessage.Reactions',
                <>
                  <Code>items</Code>: an array of <Code>{'{ emoji, count? }'}</Code>. A count shows
                  above one.
                </>,
              ],
              [
                'ThoughtProcess',
                <>
                  <Code>thinking</Code>, <Code>label</Code> (pins one line), <Code>phrases</Code>{' '}
                  (rotated every 2.4 seconds while thinking), <Code>elapsed</Code> (seconds already
                  spent), <Code>icon</Code>, and Collapsible’s <Code>open</Code>,{' '}
                  <Code>defaultOpen</Code> and <Code>onOpenChange</Code>.
                </>,
              ],
              [
                'ToolCall',
                <>
                  <Code>status</Code> (pending, running, done, error; defaults to pending),{' '}
                  <Code>detail</Code>, and <Code>open</Code>, <Code>defaultOpen</Code>,{' '}
                  <Code>onOpenChange</Code>, which only mean anything with a detail.
                </>,
              ],
              [
                'ChatComposer',
                <>
                  <Code>aria-label</Code> (required), <Code>value</Code> / <Code>defaultValue</Code>
                  , <Code>onValueChange</Code>, <Code>onSubmit</Code>, <Code>streaming</Code> and{' '}
                  <Code>onStop</Code>, <Code>disabled</Code>, <Code>placeholder</Code>,{' '}
                  <Code>size</Code> (default, small), <Code>rows</Code> (defaults to 1),{' '}
                  <Code>actions</Code>, <Code>endActions</Code>, and <Code>id</Code>,{' '}
                  <Code>name</Code>, <Code>autoFocus</Code> for the field.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Chat/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Put a chat log on surface-background-primary. The default bubble is the canvas color and disappears anywhere else.',
            },
            {
              kind: 'do',
              text: 'Set direction on the message and let the bubbles and the row follow. One place decides which side a turn is on.',
            },
            {
              kind: 'do',
              text: 'Stack a sender’s consecutive bubbles in one message, with one metadata row under the last of them.',
            },
            {
              kind: 'do',
              text: 'Wrap the messages in role="log" with a name, and give each message a sender. That is what a screen reader hears arrive.',
            },
            {
              kind: 'do',
              text: 'Reach for a ghost bubble for a long assistant reply, and let the message fill the column. Together they read as page text.',
            },
            {
              kind: 'do',
              text: 'Give the composer an aria-label. There is no Field here to name it, and a placeholder is not a name.',
            },
            {
              kind: 'do',
              text: 'Let streaming swap the send button for stop. There is no type to set, and Enter is held back for you.',
            },
            {
              kind: 'dont',
              text: 'Do not put both a delivery status and an actions row under one message. A sent message reports; a received one offers.',
            },
            {
              kind: 'dont',
              text: 'Do not natively disable a button inside the composer. The box fades on any disabled descendant; use aria-disabled as the send button does.',
            },
            {
              kind: 'dont',
              text: 'Do not build a reaction picker on the pills. They report what was said back; picking is a different component.',
            },
            {
              kind: 'dont',
              text: 'Do not ship the Yet mark from a component. It comes in through avatar and icon slots because it is the application’s.',
            },
            {
              kind: 'dont',
              text: 'Do not make a tool call collapsible with a prop. Give it a detail and it opens; without one there is nothing to open.',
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
            Messages, bubbles and reactions take no focus. The disclosures are native buttons, and
            the composer’s keys are its own.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Moves through the thought row, any tool call with a detail, the actions under a message, then the composer’s field, its actions and the send button. Send stays in the tab order while it is held back.',
              ],
              [
                'Enter or Space',
                'On the thought row or a tool call with a detail, opens or closes its panel.',
              ],
              [
                'Enter',
                'In the composer, sends. Nothing is sent while the text is blank, while streaming, while disabled, or mid-composition in an IME.',
              ],
              ['Shift+Enter', 'In the composer, starts a new line.'],
              [
                'Enter with Alt, Ctrl or Cmd',
                'Left to the browser: the composer does not send on it.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Log',
                <>
                  Yours to write: a <Code>{'<div role="log" aria-label="…">'}</Code> around the
                  messages. A log is a polite live region, so each new message is read once as it
                  lands.
                </>,
              ],
              [
                'Message',
                <>
                  An <Code>{'<article>'}</Code>. <Code>sender</Code> is visually hidden text read
                  before the bubbles (“Katie Powell:”), not an <Code>aria-label</Code>, because a
                  live region reads inserted text. With a <Code>header</Code>, its visible name is
                  read instead.
                </>,
              ],
              [
                'Status',
                'The word: Delivered, Read or Failed. The glyph is hidden, and Failed’s color is a second signal, not the only one.',
              ],
              [
                'Time',
                <>
                  A <Code>{'<time>'}</Code> with <Code>dateTime</Code> when the ISO value is given,
                  plain text otherwise.
                </>,
              ],
              [
                'Reactions',
                <>
                  A list named “Reactions” (<Code>role="list"</Code> restated, since Safari drops it
                  from an unstyled list). The reader names each emoji itself.
                </>,
              ],
              [
                'Thought row',
                <>
                  A button with <Code>aria-expanded</Code>, and <Code>aria-controls</Code> while
                  open. The panel is not in the page while closed. While thinking the root is{' '}
                  <Code>aria-busy</Code>, and the rotating phrases are not announced.
                </>,
              ],
              [
                'Tool call',
                <>
                  The status glyph is an image named Pending, Running, Done or Failed. With a
                  detail, the row is a button with <Code>aria-expanded</Code>, named by the glyph
                  and the label.
                </>,
              ],
              [
                'Composer',
                <>
                  A textbox named by the required <Code>aria-label</Code>. Send is a button named
                  “Send”, <Code>aria-disabled</Code> while the field is empty; while streaming it is
                  “Stop”. <Code>disabled</Code> disables the field natively.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens the parts paint with, in both themes, at this page’s
            neutral ramp and primary theme. Text needs 4.5:1, and the composer’s border and the
            focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). The send button is a primary Button; its
            figures are on Button’s page.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** The Chat folder: ChatMessage, ThoughtProcess, ToolCall and ChatComposer, written in code. */
export function ChatPage() {
  return (
    <ComponentPage
      title="Chat"
      source="src/components/Chat"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ChatPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
