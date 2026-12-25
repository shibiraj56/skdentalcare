import { ArrowUpRight } from 'lucide-react'
import { m } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Container, Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { treatmentItems } from '@/content/treatments'

export function TreatmentShowcase({ onAppointment }: { onAppointment: () => void }) {
  const items = treatmentItems.filter((item) => item.visibleInDemo)
  const imagery = [
    'smile-closeup',
    'clear-aligner-editorial',
    'ceramic-tooth-detail',
    'chair-equipment-detail',
    'molar-3d-illustration',
    'smile-portrait-secondary',
  ]
  return (
    <Section id="treatments" className="border-y border-border">
      <Container>
        <SectionHeading
          eyebrow="Explore dental care"
          title="Options for a healthier smile."
          body="These treatment categories are proposed for this private demo and are not confirmed clinic services. A future version will use the clinic’s approved treatment list."
          action={<Badge>Demo content · pending</Badge>}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon
            return (
              <m.article
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.03 }}
                className={`group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-soft)] ${index === 0 ? 'lg:col-span-2' : ''}`}
              >
                <img
                  src={`/images/phase-06-1/${imagery[index % imagery.length]}.webp`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="1536"
                  height="1024"
                  className="absolute inset-x-0 top-0 h-40 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                      <Icon size={20} />
                    </span>
                    <span className="font-display text-4xl font-bold text-primary/15">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-44 font-display text-2xl font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-foreground/80">{item.description}</p>
                </div>
                <div className="relative z-10 mt-6 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground/80">
                    Illustrative only
                  </span>
                  <button
                    type="button"
                    onClick={onAppointment}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label={`Ask about ${item.title}`}
                  >
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </m.article>
            )
          })}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-sand-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-2xl font-bold text-foreground">
              Want to talk through a question?
            </p>
            <p className="mt-1 text-sm text-foreground/80">
              Prepare a private enquiry without sending anything yet.
            </p>
          </div>
          <Button onClick={onAppointment}>
            Open enquiry <ArrowUpRight size={16} />
          </Button>
        </div>
      </Container>
    </Section>
  )
}
