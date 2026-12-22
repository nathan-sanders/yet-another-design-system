import { AspectRatio, cn } from 'yet-another-design-system'

/** A dish or a store. Its name is always beside it in text, so the alt is empty. */
export function Photo({ src, className }: { src: string; className?: string }) {
  return (
    <AspectRatio
      ratio={1}
      fit="cover"
      className={cn('aspect-auto rounded-container-inner', className)}
    >
      <img src={src} alt="" />
    </AspectRatio>
  )
}
