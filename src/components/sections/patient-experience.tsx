import {
  ArrowRight,
  CalendarClock,
  ClipboardPenLine,
  MessageCircle,
  Stethoscope,
} from 'lucide-react'
import { Container, Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'

const steps = [
  {
    number: '01',
    title: 'Request an appointment',
    body: 'Share a few practical preferences through the enquiry form.',
    icon: ClipboardPenLine,
  },
  {
    number: '02',
    title: 'Receive confirmation',
    body: 'The clinic can respond directly and confirm availability.',
    icon: MessageCircle,
  },
  {
    number: '03',
    title: 'Visit for consultation',
    body: 'Bring your questions to the clinic conversation.',
    icon: CalendarClock,
  },
  {
    number: '04',
    title: 'Discuss next steps',
    body: 'A dental professional can explain suitable options.',
    icon: Stethoscope,
  },
]

export function PatientExperience() {
  return (
    <Section id="journey" className="bg-primary text-primary-foreground">
      <Container>
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-end">
          <SectionHeading
            tone="inverse"
            eyebrow="The patient journey"
            title="Your dental care journey."
            body="A simple enquiry journey designed around human conversations. It does not imply automatic confirmation, treatment outcomes, or medical advice."
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-primary-foreground/15 bg-primary-foreground/10 p-2">
            <img
              src="/images/phase-06-1/comfort-experience.webp"
              alt="Illustrative AI-generated comfort experience concept"
              loading="lazy"
              decoding="async"
              width="1536"
              height="1024"
              className="h-52 w-full rounded-[1.5rem] object-cover sm:h-64"
            />
            <p className="absolute bottom-5 left-5 rounded-full bg-primary/80 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-primary-foreground backdrop-blur-sm">
              Comfort is part of the care
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="relative border-t border-primary-foreground/25 pt-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-bold text-primary-foreground">
                    {step.number}
                  </span>
                  <Icon size={22} className="text-primary-foreground/80" />
                </div>
                <h3 className="mt-10 font-display text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-primary-foreground/85">{step.body}</p>
                {index < steps.length - 1 ? (
                  <ArrowRight
                    className="absolute -right-3 top-[-0.7rem] hidden text-accent lg:block"
                    size={22}
                  />
                ) : null}
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
