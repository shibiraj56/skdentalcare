import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  body?: string
  align?: 'left' | 'center'
  action?: ReactNode
  tone?: 'default' | 'inverse'
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'left',
  action,
  tone = 'default',
}: SectionHeadingProps) {
  const inverse = tone === 'inverse'
  return (
    <div
      className={cn(
        'flex gap-6',
        align === 'center'
          ? 'mx-auto max-w-2xl flex-col items-center text-center'
          : 'items-end justify-between max-md:flex-col max-md:items-start',
      )}
    >
      <div>
        <p
          className={cn(
            'mb-4 text-xs font-bold uppercase tracking-[0.2em]',
            inverse ? 'text-primary-foreground/70' : 'text-primary',
          )}
        >
          {eyebrow}
        </p>
        <h2
          className={cn(
            'max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl',
            inverse ? 'text-primary-foreground' : 'text-foreground',
          )}
        >
          {title}
        </h2>
        {body ? (
          <p
            className={cn(
              'mt-5 max-w-[var(--container-reading)] text-base leading-7',
              inverse ? 'text-primary-foreground/80' : 'text-foreground/75',
            )}
          >
            {body}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
