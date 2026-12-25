import { ArrowUpRight, Check, CircleHelp, MapPin } from 'lucide-react'
import { m } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Tooltip } from '@/components/ui/tooltip'

export function DesignSystemPreview() {
  if (!import.meta.env.DEV || !window.location.search.includes('design-system')) return null
  return (
    <section
      className="border-t border-dashed border-border bg-muted py-16"
      aria-label="Development design system preview"
    >
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Development only
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground">
              Design system preview
            </h2>
          </div>
          <Badge>Not in production</Badge>
        </div>
        <div className="mt-8 grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              Actions
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button>
                Primary <ArrowUpRight size={15} />
              </Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Quiet</Button>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              Controls
            </p>
            <div className="mt-4 space-y-3">
              <Input placeholder="Patient name" aria-label="Patient name preview" />
              <Select aria-label="Consultation type preview" defaultValue="">
                <option value="" disabled>
                  Consultation type
                </option>
                <option>General enquiry</option>
              </Select>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              States & motion
            </p>
            <div className="mt-4 flex items-center gap-4">
              <m.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary"
              >
                <Check size={19} />
              </m.div>
              <Tooltip label="Accessible tooltip">
                <span className="flex size-11 items-center justify-center rounded-full border border-border">
                  <CircleHelp size={18} />
                </span>
              </Tooltip>
              <span className="text-sm text-muted-foreground">
                <MapPin size={15} className="mr-1 inline" />
                Reduced-motion aware
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
