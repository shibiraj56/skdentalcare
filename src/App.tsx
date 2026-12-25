import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { MobileActionBar } from '@/components/layout/mobile-action-bar'
import { Hero } from '@/components/sections/hero'
import { AboutClinic } from '@/components/sections/about-clinic'
import { TreatmentShowcase } from '@/components/sections/treatment-showcase'
import { PatientExperience } from '@/components/sections/patient-experience'
import { FaqSection } from '@/components/sections/faq-section'
import { ContactSection } from '@/components/sections/contact-section'
import { PrivacyNotice } from '@/components/sections/privacy-notice'
import { Container, Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { siteConfig } from '@/config/site'

const AppointmentEnquiry = lazy(() =>
  import('@/components/sections/appointment-enquiry').then((module) => ({
    default: module.AppointmentEnquiry,
  })),
)

function App() {
  const [appointmentOpen, setAppointmentOpen] = useState(false)
  const openAppointment = () => setAppointmentOpen(true)
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header onAppointment={openAppointment} />
      <div className="border-b border-border bg-foreground px-4 py-2 text-center text-[10px] font-bold uppercase leading-4 tracking-[0.12em] text-primary-foreground/80 sm:px-5 sm:tracking-[0.16em]">
        {siteConfig.demoLabel}
      </div>
      <main id="main-content">
        <Hero onAppointment={openAppointment} />
        <AboutClinic onAppointment={openAppointment} />
        <section
          id="immersive-visual"
          className="bg-[#103d35] py-[var(--space-section)] text-white"
        >
          <Container>
            <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:items-center">
              <SectionHeading
                tone="inverse"
                eyebrow="A considered environment"
                title="Care can feel calm before the conversation begins."
                body="A visual direction for a future clinic experience: tactile, welcoming, and quietly assured. This image is an AI-generated illustrative concept, not a representation of the clinic."
              />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/10 p-2 shadow-[0_2rem_5rem_rgba(0,0,0,0.18)]">
                <img
                  src="/images/phase-06-1/dental-studio-environment.webp"
                  alt="Illustrative AI-generated concept of a premium dental studio environment"
                  loading="lazy"
                  decoding="async"
                  width="1536"
                  height="1024"
                  className="h-[22rem] w-full rounded-[2rem] object-cover sm:h-[30rem]"
                />
                <div className="absolute bottom-6 left-6 rounded-full border border-white/25 bg-[#103d35]/75 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.14em] backdrop-blur-md">
                  AI concept · facility photography pending
                </div>
              </div>
            </div>
          </Container>
        </section>
        <Section className="bg-background">
          <Container>
            <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
              <SectionHeading
                eyebrow="A thoughtful care experience"
                title="Clear from the first click to the first conversation."
                body="Everything is designed to make a respectful next step feel easy, without promising more than the clinic has approved."
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <InfoCard
                  icon={<HeartHandshake />}
                  title="Patient-first"
                  body="Warm, direct language designed to lower friction."
                />
                <InfoCard
                  icon={<ShieldCheck />}
                  title="Evidence-led"
                  body="No claims, credentials, or reviews without approval."
                />
              </div>
            </div>
          </Container>
        </Section>
        <TreatmentShowcase onAppointment={openAppointment} />
        <PatientExperience />
        <FaqSection />
        <DeferredAppointmentEnquiry />
        <ContactSection onAppointment={openAppointment} />
        <Section className="border-t border-border bg-primary text-primary-foreground">
          <Container>
            <div className="flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/70">
                  <Sparkles size={15} /> Take the first step
                </p>
                <h2 className="mt-3 max-w-xl font-display text-4xl font-bold leading-tight">
                  Your next smile starts here.
                </h2>
              </div>
              <Button
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                onClick={openAppointment}
              >
                Begin your enquiry <ArrowUpRight size={17} />
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <PrivacyNotice />
      <Footer />
      <MobileActionBar onAppointment={openAppointment} />
      <Dialog
        open={appointmentOpen}
        title="Appointment enquiry"
        onClose={() => setAppointmentOpen(false)}
      >
        <div className="space-y-4">
          <div className="flex gap-3 rounded-xl bg-secondary p-4 text-sm leading-6 text-secondary-foreground">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <p>
              The enquiry form is available below. This preview does not send a message, store
              patient information, or confirm an appointment.
            </p>
          </div>
          <Button
            className="w-full"
            onClick={() => {
              setAppointmentOpen(false)
              document.getElementById('appointment')?.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'auto'
                  : 'smooth',
              })
            }}
          >
            Go to enquiry form
          </Button>
        </div>
      </Dialog>
    </div>
  )
}

function InfoCard({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <article className="border-l-2 border-primary pl-5">
      <div className="text-primary">{icon}</div>
      <h3 className="mt-4 font-display text-2xl font-bold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
    </article>
  )
}

function DeferredAppointmentEnquiry() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container || !('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return
    }
    let loaded = false
    const load = () => {
      if (loaded) return
      loaded = true
      setShouldLoad(true)
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
    const handleScroll = () => {
      if (container.getBoundingClientRect().top <= window.innerHeight + 600) load()
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) load()
      },
      { rootMargin: '600px 0px' },
    )
    observer.observe(container)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div ref={containerRef}>
      {shouldLoad ? (
        <Suspense fallback={null}>
          <AppointmentEnquiry />
        </Suspense>
      ) : (
        <div id="appointment" className="min-h-[34rem]" aria-hidden="true" />
      )}
    </div>
  )
}

export default App
