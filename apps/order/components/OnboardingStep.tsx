import { ArrowLeft } from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router'

import { Button, Heading, Text } from 'yet-another-design-system'

import { useTitle } from '../shell/hooks'
import { Footer } from './Footer'

/** One step after Welcome: the way back, the question, and the buttons pinned under it. */
export function OnboardingStep({
  title,
  body,
  back,
  footer,
  onSubmit,
  children,
}: {
  title: string
  body: string
  back: string
  footer: ReactNode
  /** For a step with something to type. */
  onSubmit?: () => void
  children: ReactNode
}) {
  useTitle(title)
  const parts = (
    <>
      <main className="flex flex-col gap-5 px-4 pt-2 pb-6">
        <BackTo to={back} />
        <div className="flex flex-col gap-1">
          <Heading level={1} size="2xl" weight="bold">
            {title}
          </Heading>
          <Text color="subtle">{body}</Text>
        </div>
        {children}
      </main>
      <OnboardingFooter>{footer}</OnboardingFooter>
    </>
  )
  if (!onSubmit) return parts
  return (
    <form
      noValidate
      className="flex flex-1 flex-col"
      onSubmit={(event: FormEvent) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      {parts}
    </form>
  )
}

export function BackTo({ to }: { to: string }) {
  return (
    <Button
      appearance="ghost"
      size="large"
      startIcon={ArrowLeft}
      aria-label="Back"
      className="self-start"
      render={<Link to={to} />}
    />
  )
}

/** Stacked, and without the line the ordering screens have over theirs. */
export function OnboardingFooter({ children }: { children: ReactNode }) {
  return <Footer className="flex-col gap-2 border-t-0">{children}</Footer>
}
