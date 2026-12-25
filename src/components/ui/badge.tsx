import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-secondary-foreground',
        className,
      )}
      {...props}
    />
  )
}
