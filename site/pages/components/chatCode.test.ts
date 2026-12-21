import { describe, expect, it } from 'vitest'

import { CHAT_DEFAULTS, NONE, chatCode, type ChatValues } from './chatCode'

const bare: ChatValues = {
  ...CHAT_DEFAULTS,
  children: 'Looks solid',
  sender: '',
  avatar: false,
  metadata: NONE,
}

describe('chatCode', () => {
  it('leaves every default out and puts the bubble on its own line', () => {
    expect(chatCode(bare)).toBe(`<ChatMessage>
  <ChatMessage.Bubble>Looks solid</ChatMessage.Bubble>
</ChatMessage>`)
  })

  it('writes the props a caller changed, on one line while they fit', () => {
    expect(chatCode({ ...bare, direction: 'sent', layout: 'fill', sender: 'You' })).toBe(
      `<ChatMessage direction="sent" layout="fill" sender="You">
  <ChatMessage.Bubble>Looks solid</ChatMessage.Bubble>
</ChatMessage>`,
    )
  })

  it('braces an awkward bubble and self-closes an empty one', () => {
    expect(chatCode({ ...bare, children: 'Use {cursor}' })).toContain(
      '<ChatMessage.Bubble>{"Use {cursor}"}</ChatMessage.Bubble>',
    )
    expect(chatCode({ ...bare, children: '' })).toContain('<ChatMessage.Bubble />')
  })

  it('indents the slots as JSX values, one attribute a line', () => {
    expect(chatCode({ ...bare, avatar: true, metadata: 'status' })).toBe(`<ChatMessage
  avatar={<Avatar size="small" name="Katie Powell" />}
  metadata={<ChatMessage.Metadata status="read" timestamp="11:01 AM" />}
>
  <ChatMessage.Bubble>Looks solid</ChatMessage.Bubble>
</ChatMessage>`)
  })

  it('writes the starting state the playground opens on', () => {
    expect(chatCode(CHAT_DEFAULTS)).toBe(`<ChatMessage
  sender="Katie Powell"
  avatar={<Avatar size="small" name="Katie Powell" />}
  metadata={
    <ChatMessage.Metadata
      timestamp="11:01 AM"
      actions={
        <>
          <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy" />
          <Button appearance="ghost" size="small" startIcon={RefreshCw} aria-label="Regenerate" />
        </>
      }
    />
  }
>
  <ChatMessage.Bubble>
    Cursor-based, with a limit parameter. The response includes a nextCursor field.
  </ChatMessage.Bubble>
</ChatMessage>`)
  })
})
