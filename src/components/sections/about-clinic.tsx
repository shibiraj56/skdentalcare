import { ArrowUpRight, MapPin } from 'lucide-react'
import { m } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Container, Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { clinic } from '@/config/clinic'

export function AboutClinic({ onAppointment }: { onAppointment: () => void }) {
  return (
    <Section id="about" className="bg-card">
      <Container>
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="A healthier smile starts here"
              title="Care that begins with listening."
              body="A patient-focused introduction to SK Dental Care, designed to make your first conversation feel clear, calm, and easy to begin."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={onAppointment}>
                Start an enquiry <ArrowUpRight size={16} />
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open(clinic.location.mapUrl, '_blank', 'noopener,noreferrer')}
              >
                View directions <MapPin size={16} />
              </Button>
            </div>
          </div>
          <m.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative min-h-[25rem] overflow-hidden rounded-[2.5rem] border border-border bg-sand-surface shadow-[var(--shadow-soft)]"
            aria-label="Illustrative visual architecture, not clinic photography"
            role="img"
          >
            <img
              src="/images/phase-06-1/consultation-editorial.webp"
              alt="Illustrative AI-generated dental consultation concept"
              loading="lazy"
              decoding="async"
              width="1536"
              height="1024"
              className="h-full min-h-[25rem] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#103d35]/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
              <div>
                <MapPin size={20} />
                <p className="mt-2 font-semibold">Tiruppur, Tamil Nadu</p>
              </div>
              <Badge className="border-white/30 bg-[#103d35]/65 text-white">
                AI concept · photography pending
              </Badge>
            </div>
          </m.div>
        </div>
      </Container>
    </Section>
  )
}
