import { Skeleton } from 'yet-another-design-system'

/** One line of text, as wide as its words will be. */
const Store = ({ compact = false }: { compact?: boolean }) => (
  <div className={compact ? 'flex w-59 shrink-0 flex-col gap-2' : 'flex flex-col gap-2'}>
    <Skeleton className={`rounded-container-inner ${compact ? 'h-32' : 'h-42'}`} />
    <div>
      <Skeleton.Text size="lg" className={compact ? 'w-30' : 'w-35'} />
      {compact ? (
        <>
          <Skeleton.Text size="sm" className="w-42.5" />
          <Skeleton.Text size="sm" className="w-27.5" />
        </>
      ) : null}
    </div>
  </div>
)

/** Home / Loading (`40006610:4467`): everything under the header, in the shape it will have. */
export function HomeSkeleton() {
  return (
    <div aria-busy className="flex flex-col gap-5">
      <p role="status" className="sr-only">
        Loading stores
      </p>
      <div className="flex justify-between">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="flex w-14 flex-col items-center gap-2">
            <Skeleton className="size-14 rounded-container-outer" />
            <Skeleton.Text size="sm" className="w-10" />
          </div>
        ))}
      </div>
      <div className="-mr-4 flex gap-2 overflow-hidden">
        {['w-10.5', 'w-24', 'w-22', 'w-27'].map((width) => (
          <Skeleton key={width} className={`h-8 shrink-0 rounded-button ${width}`} />
        ))}
      </div>
      <div className="-mr-4 flex gap-3 overflow-hidden">
        <Skeleton className="h-39 w-77.5 shrink-0 rounded-container-outer" />
        <Skeleton className="h-39 w-77.5 shrink-0 rounded-container-outer" />
      </div>
      <Skeleton.Text size="lg" className="w-33" />
      <div className="-mr-4 flex gap-3 overflow-hidden">
        <Store compact />
        <Store compact />
      </div>
      <Skeleton.Text size="lg" className="w-18.5" />
      <Store />
    </div>
  )
}
