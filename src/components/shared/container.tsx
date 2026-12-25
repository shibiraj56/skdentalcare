import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto min-w-0 w-full max-w-[76rem] px-5 sm:px-8 lg:px-12', className)}
      {...props}
    />
  )
}

export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn('py-[var(--space-section)]', className)} {...props} />
}
