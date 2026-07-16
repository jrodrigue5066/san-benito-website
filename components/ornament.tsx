import { cn } from '@/lib/utils'

export function Ornament({ className }: { className?: string }) {
  return (
    <div
      className={cn('flex items-center justify-center gap-3', className)}
      aria-hidden="true"
    >
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-primary/60 sm:w-24" />
      <span className="text-primary/80">&#10022;</span>
      <span className="rotate-45 text-xs text-primary">&#9670;</span>
      <span className="text-primary/80">&#10022;</span>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-primary/60 sm:w-24" />
    </div>
  )
}
