import { useState } from 'react'
import { Copy, RefreshCw } from 'lucide-react'

import { Avatar } from '../../../src/components/Avatar'
import { Badge } from '../../../src/components/Badge'
import { Button } from '../../../src/components/Button'
import { ChatMessage } from '../../../src/components/Chat'
import { Code } from '../../../src/components/Code'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  CHAT_DEFAULTS,
  DIRECTIONS,
  LAYOUTS,
  METADATA,
  NONE,
  PERSON,
  chatCode,
  type ChatValues,
} from './chatCode'

/**
 * The Properties tab: a live ChatMessage, the code for it, and a table of the
 * props a caller sets, each with a control. The bubble, header and metadata
 * are the parts as the code writes them; their own props are in the Overview.
 */
export function ChatPlayground() {
  const [values, setValues] = useState(CHAT_DEFAULTS)
  const set =
    <K extends keyof ChatValues>(key: K) =>
    (value: ChatValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const metadata =
    values.metadata === 'status' ? (
      <ChatMessage.Metadata status="read" timestamp="11:01 AM" />
    ) : values.metadata === 'actions' ? (
      <ChatMessage.Metadata
        timestamp="11:01 AM"
        actions={
          <>
            <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy" />
            <Button appearance="ghost" size="small" startIcon={RefreshCw} aria-label="Regenerate" />
          </>
        }
      />
    ) : undefined

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: (
        <>
          The bubbles, one <Code>ChatMessage.Bubble</Code> per paragraph of the turn. The control
          sets one bubble’s text.
        </>
      ),
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'direction',
      type: union(DIRECTIONS),
      description:
        'Which side it sits on. Sent is the person using the app. The bubbles and metadata inside follow it. Defaults to received.',
      control: (
        <ChoiceControl
          label="direction"
          value={values.direction}
          options={DIRECTIONS}
          onChange={set('direction')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'layout',
      type: union(LAYOUTS),
      description:
        'Hug caps the message at three quarters of the column; fill gives a long reply the whole column. Defaults to hug.',
      control: (
        <ChoiceControl
          label="layout"
          value={values.layout}
          options={LAYOUTS}
          onChange={set('layout')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'sender',
      type: 'ReactNode',
      description:
        'Who sent it, read out before the text and not drawn. Ignored when there is a header.',
      control: <TextControl label="sender" value={values.sender} onChange={set('sender')} />,
    },
    {
      name: 'header',
      type: 'ReactNode',
      description: (
        <>
          A visible sender row, <Code>ChatMessage.Header</Code>, for a thread with more than two
          people in it. The avatar moves up beside it.
        </>
      ),
      control: <ToggleControl label="header" checked={values.header} onChange={set('header')} />,
    },
    {
      name: 'avatar',
      type: 'ReactNode',
      description: (
        <>
          The picture beside the bubbles, an <Code>Avatar size="small"</Code>. It lines up with the
          last bubble.
        </>
      ),
      control: <ToggleControl label="avatar" checked={values.avatar} onChange={set('avatar')} />,
    },
    {
      name: 'metadata',
      type: 'ReactNode',
      description: (
        <>
          The row under the bubbles, a <Code>ChatMessage.Metadata</Code>: a delivery status for a
          sent message, or actions for a received one. Never both.
        </>
      ),
      control: (
        <ChoiceControl
          label="metadata"
          value={values.metadata}
          options={METADATA}
          onChange={set('metadata')}
          labelOf={(option) => (option === NONE ? NONE : capitalize(option))}
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      preview={
        <div className="flex w-full max-w-120 flex-col">
          <ChatMessage
            direction={values.direction}
            layout={values.layout}
            sender={values.sender || undefined}
            header={
              values.header ? (
                <ChatMessage.Header
                  name={PERSON}
                  badge={<Badge>Internal</Badge>}
                  timestamp="11:01 AM"
                />
              ) : undefined
            }
            avatar={values.avatar ? <Avatar size="small" name={PERSON} /> : undefined}
            metadata={metadata}
          >
            <ChatMessage.Bubble>{values.children}</ChatMessage.Bubble>
          </ChatMessage>
        </div>
      }
      code={chatCode(values)}
      rows={rows}
      nameWidth={124}
      note={
        <>
          Every other <Code>{'<article>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>. <Code>ChatMessage.Bubble</Code> takes{' '}
          <Code>appearance</Code>, <Code>size</Code> and <Code>reactions</Code>;{' '}
          <Code>ChatMessage.Metadata</Code> takes <Code>status</Code>, <Code>actions</Code>,{' '}
          <Code>timestamp</Code> and <Code>dateTime</Code>. <Code>ThoughtProcess</Code>,{' '}
          <Code>ToolCall</Code> and <Code>ChatComposer</Code> are separate components; their props
          are listed under Parts in the Overview.
        </>
      }
    />
  )
}
