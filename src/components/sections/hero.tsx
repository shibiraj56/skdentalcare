import { ArrowDownRight, ArrowUpRight, MapPin, Sparkles } from 'lucide-react'
import { m } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/shared/container'
import { clinic } from '@/config/clinic'

export function Hero({ onAppointment }: { onAppointment: () => void }) {
  return (
    <section id="home" className="overflow-hidden bg-[#f8f6ef]" aria-labelledby="hero-title">
      <Container className="grid min-h-[calc(100svh-4.5rem)] min-w-0 items-center gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:py-10">
        <m.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="min-w-0"
        >
          <Badge>
            <Sparkles size={13} /> The art of a beautiful smile
          </Badge>
          <h1
            id="hero-title"
            className="mt-6 max-w-full font-display text-[clamp(2.65rem,10.8vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.05em] text-foreground sm:max-w-2xl sm:text-[clamp(2.9rem,5.8vw,5.5rem)] sm:tracking-[-0.055em]"
          >
            Your smile. <em className="font-normal text-primary">Your confidence.</em>
          </h1>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-8 text-muted-foreground sm:text-lg">
            A beautiful beginning to a calmer, more confident dental care experience.
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Private demo · proposed content · pending clinic approval
          </p>
          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button className="w-full sm:w-auto" size="lg" onClick={onAppointment}>
              Begin your enquiry <ArrowUpRight size={17} />
            </Button>
            <Button
              className="w-full sm:w-auto"
              size="lg"
              variant="outline"
              onClick={() => window.open(clinic.location.mapUrl, '_blank', 'noopener,noreferrer')}
            >
              Find the clinic <MapPin size={17} />
            </Button>
          </div>
          <a
            href="#about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
          >
            Explore the approach <ArrowDownRight size={16} />
          </a>
        </m.div>
        <m.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.6 }}
          className="relative min-w-0 min-h-[26rem] sm:min-h-[31rem]"
          role="img"
          aria-label="Illustrative AI-generated portrait concept for the dental care experience"
        >
          <div className="pointer-events-none absolute -left-8 top-10 h-40 w-40 rounded-full bg-[#dce9df] sm:-left-16 sm:h-64 sm:w-64" />
          <div className="pointer-events-none absolute bottom-0 right-2 h-48 w-48 rounded-full bg-[#dfc68f]/40 sm:right-8 sm:h-72 sm:w-72" />
          <div className="absolute inset-x-0 bottom-4 top-1 overflow-hidden rounded-[2.5rem] border border-white/70 bg-[#d5e0d5] shadow-[0_2rem_5rem_rgba(16,61,53,0.18)] sm:inset-x-5 sm:top-2">
            <img
              src="/images/phase-06-1/hero-indian-smile.webp"
              alt="Illustrative AI-generated portrait of a smiling Indian woman in a calm, editorial dental setting"
              width="1536"
              height="2048"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#103d35]/55 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white sm:bottom-7 sm:left-7 sm:right-7">
              <p className="max-w-[13rem] font-display text-2xl leading-tight">
                A softer way to feel at home in your smile.
              </p>
              <span className="rounded-full border border-white/35 bg-white/15 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] backdrop-blur-md">
                AI concept · photography pending
              </span>
            </div>
          </div>
          <div
            className="absolute -bottom-1 -left-1 rounded-full border border-primary/20 bg-[#f8f6ef] p-3 text-primary shadow-lg sm:bottom-1 sm:left-2"
            aria-hidden="true"
          >
            <ArrowDownRight size={18} />
          </div>
        </m.div>
      </Container>
    </section>
  )
}
