import type { ReactNode } from 'react'

export function AccordionItem({ question, children }: { question: string; children: ReactNode }) {
  return (
    <details className="group border-b border-border py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span>{question}</span>
        <span className="text-xl text-primary transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pt-3 text-sm leading-6 text-muted-foreground">{children}</div>
    </details>
  )
}
