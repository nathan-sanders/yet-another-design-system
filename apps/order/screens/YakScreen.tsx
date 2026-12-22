import {
  AudioLines,
  CircleHelp,
  Copy,
  Ellipsis,
  Plus,
  RefreshCw,
  ShoppingCart,
  SquarePen,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link as RouterLink, useLocation, useNavigate, useSearchParams } from 'react-router'

import {
  Button,
  ChatComposer,
  ChatMessage,
  cn,
  Heading,
  Menu,
  Text,
  ThoughtProcess,
  ToolCall,
  Tooltip,
  useToast,
} from 'yet-another-design-system'

import { Mark } from '../../../src/components/Chat/story-mark'
import { YakMark } from '../components/YakMark'
import { framed } from '../shell/host'
import { backFrom, useNotBuilt, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { countLabel } from '../state/pricing'
import { clock } from '../state/tracking'
import { useYakChat, type Turn } from '../yak/chat'
import { DishCard, NarrowCard, OrderCard } from '../yak/ReplyCards'
import { starters } from '../yak/replies'

/** Yak (`40006545:1449`). `#/yak?ask=…` opens it with that already asked. */
export function YakScreen() {
  useTitle('Yak')
  const chat = useYakChat()
  const location = useLocation()
  const navigate = useNavigate()
  const back = backFrom(location, '/home')
  const notBuilt = useNotBuilt()

  const [params] = useSearchParams()
  const asked = params.get('ask')?.trim()
  const { start } = chat
  const opened = useRef<string>(undefined)
  useEffect(() => {
    if (!asked || opened.current === asked) return
    opened.current = asked
    start(asked)
    // Out of the address, so coming back to the chat does not ask again.
    navigate('/yak', { replace: true, state: location.state })
  }, [asked, start, navigate, location.state])

  return (
    <>
      <main className="flex flex-1 flex-col gap-5 px-4 pb-6">
        <YakBar back={back} />
        {chat.turns.length > 0 ? (
          <Conversation />
        ) : (
          <div className="flex flex-1 flex-col justify-end gap-5">
            <div className="flex flex-col gap-1">
              <Heading level={2} size="2xl" weight="bold">
                What can I get you?
              </Heading>
              <Text color="subtle">
                Tell me what you’re in the mood for, or ask about an order.
              </Text>
            </div>
            <Chips label="Try asking" prompts={back === '/help' ? starters.help : starters.home} />
          </div>
        )}
      </main>
      <footer className="sticky bottom-0 z-20 bg-surface-canvas px-4 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <ChatComposer
          aria-label="Message Yak"
          placeholder="Ask Yak anything"
          streaming={chat.thinking}
          onStop={chat.stop}
          onSubmit={chat.ask}
          className="w-full"
          actions={
            <Button
              appearance="ghost"
              startIcon={Plus}
              aria-label="Add a photo"
              onClick={() => notBuilt('Adding a photo')}
            />
          }
          endActions={
            <Button
              appearance="ghost"
              startIcon={AudioLines}
              aria-label="Voice input"
              onClick={() => notBuilt('Voice input')}
            />
          }
        />
      </footer>
    </>
  )
}

/** Stays put, so a long chat can always be closed. */
function YakBar({ back }: { back: string }) {
  const { clear } = useYakChat()
  const { count } = useOrder()
  const navigate = useNavigate()
  return (
    <div
      className={cn(
        '-mx-4 sticky z-10 flex items-center gap-2 bg-surface-canvas px-4 pt-2',
        framed ? 'top-12' : 'top-0',
      )}
    >
      <Button
        appearance="ghost"
        size="large"
        startIcon={X}
        aria-label="Close Yak"
        render={<RouterLink to={back} />}
      />
      <div className="flex flex-1 items-center gap-2">
        <YakMark className="size-5" />
        <Heading level={1} size="lg" weight="bold">
          Yak
        </Heading>
      </div>
      {count > 0 ? (
        <Button
          appearance="ghost"
          size="large"
          startIcon={ShoppingCart}
          aria-label={`Cart, ${countLabel(count)}`}
          render={<RouterLink to="/cart" />}
        >
          {count}
        </Button>
      ) : null}
      <Menu>
        <Menu.Trigger
          render={
            <Button
              appearance="ghost"
              size="large"
              startIcon={Ellipsis}
              aria-label="More options"
            />
          }
        />
        <Menu.Popup align="end">
          <Menu.Group>
            <Menu.Item startIcon={SquarePen} onClick={clear}>
              New chat
            </Menu.Item>
            <Menu.Item
              startIcon={CircleHelp}
              onClick={() => navigate('/help', { state: { back: '/yak' } })}
            >
              Help
            </Menu.Item>
          </Menu.Group>
        </Menu.Popup>
      </Menu>
    </div>
  )
}

function Conversation() {
  const { turns } = useYakChat()
  const last = turns.at(-1)!
  const latest = useRef<HTMLDivElement>(null)

  // A reply can be taller than the phone, so show where the turn starts, not where it ends.
  useEffect(() => {
    const turn = latest.current
    turn?.scrollIntoView({ block: 'start' })
    // The chip or form that asked is gone, and focus with it.
    if (document.activeElement === document.body) turn?.focus({ preventScroll: true })
  }, [last.id, last.state])

  return (
    <div role="log" aria-label="Conversation with Yak" className="flex flex-col gap-5">
      {turns.map((turn) => (
        <div
          key={turn.id}
          ref={turn === last ? latest : undefined}
          tabIndex={-1}
          className="flex scroll-mt-14 flex-col gap-5 outline-none"
        >
          {turn.prompt === undefined ? null : (
            <ChatMessage
              direction="sent"
              sender="You"
              metadata={
                <ChatMessage.Metadata
                  status={turn.state === 'thinking' ? 'delivered' : 'read'}
                  timestamp={clock(turn.sentAt)}
                  dateTime={new Date(turn.sentAt).toISOString()}
                />
              }
            >
              <ChatMessage.Bubble>{turn.prompt}</ChatMessage.Bubble>
            </ChatMessage>
          )}
          <YakTurn turn={turn} last={turn === last} />
        </div>
      ))}
    </div>
  )
}

function YakTurn({ turn, last }: { turn: Turn; last: boolean }) {
  const { reply, state } = turn
  if (state === 'thinking')
    return (
      <ThoughtProcess
        thinking
        icon={<Mark animate />}
        phrases={['Thinking', 'Reading the menus', 'Checking the kitchens', 'Almost there']}
      >
        {reply.tools.map((tool, i) => (
          <ToolCall key={tool} status={i === reply.tools.length - 1 ? 'running' : 'done'}>
            {tool}
          </ToolCall>
        ))}
      </ThoughtProcess>
    )

  const at = turn.repliedAt ?? turn.sentAt
  const stopped = state === 'stopped'
  return (
    <>
      <div className="flex flex-col gap-1">
        {stopped ? null : (
          <ThoughtProcess label={reply.summary} defaultOpen>
            {reply.tools.map((tool) => (
              <ToolCall key={tool} status="done">
                {tool}
              </ToolCall>
            ))}
          </ThoughtProcess>
        )}
        <ChatMessage
          sender="Yak"
          layout="fill"
          metadata={
            <ChatMessage.Metadata
              timestamp={clock(at)}
              dateTime={new Date(at).toISOString()}
              actions={<ReplyActions turn={turn} />}
            />
          }
        >
          {(stopped ? ['Stopped. Ask again whenever you’re ready.'] : reply.text).map((line) => (
            <ChatMessage.Bubble key={line} appearance="ghost">
              {line}
            </ChatMessage.Bubble>
          ))}
          {stopped ? null : (
            <div className="flex w-full flex-col gap-2 py-1 empty:hidden">
              {reply.dishes?.length && reply.wants ? (
                <DishCard ids={reply.dishes} wants={reply.wants} />
              ) : null}
              {reply.order ? <OrderCard order={reply.order} /> : null}
              {reply.narrow ? <NarrowCard turn={turn} /> : null}
            </div>
          )}
        </ChatMessage>
        {last ? (
          <div aria-hidden className="p-3">
            <YakMark className="size-6" />
          </div>
        ) : null}
      </div>
      {last && !stopped && reply.followUps.length > 0 ? (
        <Chips label="Next, I can" prompts={reply.followUps} />
      ) : null}
    </>
  )
}

/** Copy, regenerate and the two thumbs, as the file draws them. */
function ReplyActions({ turn }: { turn: Turn }) {
  const { again, setThumb, turns, thinking } = useYakChat()
  const { add } = useToast()
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(turn.reply.text.join('\n'))
      add({ title: 'Copied' })
    } catch {
      add({ title: 'Couldn’t copy that' })
    }
  }
  const thumb = (value: 'up' | 'down') => ({
    'aria-pressed': turn.thumb === value,
    appearance: turn.thumb === value ? ('primary' as const) : ('ghost' as const),
    onClick: () => setThumb(turn.id, turn.thumb === value ? undefined : value),
  })
  return (
    <>
      {turn.state === 'done' ? (
        <Tooltip label="Copy">
          <Button
            appearance="ghost"
            size="small"
            startIcon={Copy}
            aria-label="Copy"
            onClick={copy}
          />
        </Tooltip>
      ) : null}
      {turn === turns.at(-1) && !thinking ? (
        <Tooltip label="Regenerate">
          <Button
            appearance="ghost"
            size="small"
            startIcon={RefreshCw}
            aria-label="Regenerate"
            onClick={() => again(turn.id)}
          />
        </Tooltip>
      ) : null}
      {turn.state === 'done' ? (
        <>
          <Tooltip label="Good response">
            <Button size="small" startIcon={ThumbsUp} aria-label="Good response" {...thumb('up')} />
          </Tooltip>
          <Tooltip label="Bad response">
            <Button
              size="small"
              startIcon={ThumbsDown}
              aria-label="Bad response"
              {...thumb('down')}
            />
          </Tooltip>
        </>
      ) : null}
    </>
  )
}

function Chips({ label, prompts }: { label: string; prompts: string[] }) {
  const { ask } = useYakChat()
  return (
    <div className="flex flex-col gap-2">
      <Text size="sm" weight="semibold" color="subtle">
        {label}
      </Text>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <Button key={prompt} appearance="secondary" size="small" onClick={() => ask(prompt)}>
            {prompt}
          </Button>
        ))}
      </div>
    </div>
  )
}
