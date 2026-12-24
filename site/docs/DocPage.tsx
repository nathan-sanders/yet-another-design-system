import { Fragment, useMemo, useRef, type ReactNode } from 'react'

import { Badge, type BadgeProps } from '../../src/components/Badge'
import { Divider } from '../../src/components/Divider'
import { Outline, useOutlineFromDOM } from '../../src/components/Outline'
import { Heading, Text } from '../../src/components/Text'
import { useShellScroll } from '../shell/scroll'
import { usePlain } from './plain'

/**
 * A docs page as the Doc site frames draw it: the article, at most 800 wide,
 * and the Outline beside it, 280 wide and sticky, 40 between them. The two
 * are one 1120-wide block centered in the page area (800 alone below `lg`).
 * The article is a page header, then sections with a Divider before each.
 *
 * The Outline is read off the article's own `h2`s by `useOutlineFromDOM`, so
 * it cannot disagree with the page, and follows the shell's `<main>`, which
 * is what scrolls. It goes below `lg`, where the article needs the room.
 */
export function DocPage({
  title,
  meta,
  lede,
  nav,
  children,
}: {
  title: string
  /**
   * The Foundations frames' mono line under the title: where the tokens live
   * in code and in Figma (`src/styles/theme.css · Figma: Semantic Theme`).
   */
  meta?: string
  lede?: ReactNode
  /**
   * What sits under the header in place of the first Divider: the component
   * frames' Overview / Properties / Accessibility strip. With it, `children`
   * go in as they are, and divide their own sections with `Sections`.
   */
  nav?: ReactNode
  children: ReactNode
}) {
  const article = useRef<HTMLElement>(null)
  // A section may name itself more briefly in the Outline than in its heading
  // (`outlineLabel`, as Choosing a chart's frame does).
  const headings = useOutlineFromDOM(article, { levels: [2] })
  const items = useMemo(
    () =>
      headings.map((item) => ({
        ...item,
        label:
          article.current?.querySelector<HTMLElement>(`[id="${item.id}"]`)?.dataset.outlineLabel ??
          item.label,
      })),
    [headings],
  )
  const scroller = useShellScroll()

  return (
    <div className="mx-auto flex w-full max-w-200 items-start gap-10 lg:max-w-280">
      <article ref={article} className="flex max-w-200 min-w-0 flex-1 flex-col gap-8">
        <header className="flex flex-col gap-2">
          <Heading level={1} size="2xl" weight="bold">
            {title}
          </Heading>
          {meta && (
            <Text mono color="subtle">
              {meta}
            </Text>
          )}
          {lede && <Text>{lede}</Text>}
        </header>
        {nav ? (
          <>
            {nav}
            {children}
          </>
        ) : Array.isArray(children) ? (
          children.map((child, i) => (
            <Fragment key={i}>
              <Divider />
              {child}
            </Fragment>
          ))
        ) : (
          [<Divider key="divider" />, children]
        )}
      </article>
      <Outline
        items={items}
        scrollContainerRef={scroller ?? undefined}
        aria-label="On this page"
        className="sticky top-0 hidden w-70 shrink-0 lg:flex"
      />
    </div>
  )
}

/** Blocks of a page, 32 apart with a Divider between each, as the frames draw them. */
export function Sections({ children }: { children: ReactNode[] }) {
  return (
    <div className="flex flex-col gap-8">
      {children.map((child, i) => (
        <Fragment key={i}>
          {i > 0 && <Divider />}
          {child}
        </Fragment>
      ))}
    </div>
  )
}

/** One section of a docs page: an `h2` the Outline lists, then its body, 12 apart. */
export function DocSection({
  id,
  title,
  outlineLabel,
  children,
}: {
  id: string
  title: string
  /** A shorter name for the Outline beside the page. Defaults to `title`. */
  outlineLabel?: string
  children: ReactNode
}) {
  return (
    // Unnamed on purpose: a name makes a section a landmark, which would nest a
    // preview's own landmarks in it and share its name with the table inside.
    <section className="flex flex-col gap-3">
      <Heading
        id={id}
        data-outline-label={outlineLabel}
        level={2}
        size="lg"
        weight="bold"
        className="scroll-mt-4"
      >
        {title}
      </Heading>
      {children}
    </section>
  )
}

/**
 * A boxed aside with a label: the file's `_Best Practice Guidance` block,
 * which the Getting started and Theming frames use for a rule of thumb (a
 * neutral badge) and for a warning (an amber one). A note, not an `<aside>`,
 * which is for what sits beside the page rather than in it.
 */
export function Callout({
  label,
  color = 'neutral',
  children,
}: {
  label: string
  color?: BadgeProps['color']
  children: ReactNode
}) {
  if (usePlain()) {
    return (
      <p>
        <strong>{label}:</strong> {children}
      </p>
    )
  }
  return (
    <div
      role="note"
      className="flex flex-col items-start gap-2 rounded-lg border border-surface-border bg-surface-background-subtle p-4"
    >
      <Badge color={color}>{label}</Badge>
      <Text>{children}</Text>
    </div>
  )
}
