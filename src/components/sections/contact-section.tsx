import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Container, Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { clinic } from '@/config/clinic'

export function ContactSection({ onAppointment }: { onAppointment: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapReady, setMapReady] = useState(false)
  const [mapFailed, setMapFailed] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) {
      setMapLoaded(true)
      return
    }
    let loaded = false
    const loadMap = () => {
      if (loaded) return
      loaded = true
      setMapLoaded(true)
      observer.disconnect()
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMap()
      },
      { rootMargin: '300px 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sectionRef}>
      <Section id="contact" className="border-t border-border bg-secondary">
        <Container>
          <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-stretch">
            <div>
              <SectionHeading
                eyebrow="Find your way here"
                title="Plan your visit."
                body="Find the published location and choose the next step that feels right. Address and contact details remain pending clinic confirmation."
              />
              <div className="mt-8 space-y-4">
                <ContactLine
                  icon={<MapPin />}
                  label="Published address"
                  value={clinic.location.address}
                  status="externally published"
                />
                <ContactLine
                  icon={<Phone />}
                  label="Published phone"
                  value={clinic.contact.phone}
                  status="externally published"
                />
                <ContactLine
                  icon={<Mail />}
                  label="Published email"
                  value={clinic.contact.email}
                  status="externally published"
                />
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  onClick={() =>
                    window.open(clinic.location.mapUrl, '_blank', 'noopener,noreferrer')
                  }
                >
                  Open directions <ExternalLink size={16} />
                </Button>
                <Button variant="outline" onClick={onAppointment}>
                  Make an enquiry
                </Button>
              </div>
            </div>
            <div className="relative min-h-[20rem] overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[var(--shadow-soft)] md:min-h-[25rem] lg:min-h-[28.125rem]">
              {mapLoaded && !mapFailed ? (
                <iframe
                  title="SK Dental Care map location"
                  className="h-[20rem] w-full border-0 md:h-[25rem] lg:h-[28.125rem]"
                  loading="lazy"
                  src={`https://www.google.com/maps?q=${clinic.location.latitude},${clinic.location.longitude}&z=16&output=embed`}
                  onLoad={() => setMapReady(true)}
                  onError={() => setMapFailed(true)}
                />
              ) : (
                <div className="flex h-[20rem] flex-col items-center justify-center gap-4 p-8 text-center md:h-[25rem] lg:h-[28.125rem]">
                  <div className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
                    <MapPin size={28} />
                  </div>
                  <p className="font-display text-2xl font-bold text-foreground">
                    {mapFailed ? 'Open the clinic location' : 'Preparing the clinic location'}
                  </p>
                  <p className="max-w-sm text-sm leading-6 text-secondary-foreground">
                    {mapFailed
                      ? 'The embedded map could not be displayed. Use directions to open the original Google Maps listing.'
                      : 'The interactive map will appear as you approach this section.'}
                  </p>
                  <a
                    className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground"
                    href={clinic.location.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get directions <ExternalLink size={15} />
                  </a>
                </div>
              )}
              {mapLoaded && !mapReady && !mapFailed ? (
                <div
                  className="pointer-events-none absolute inset-0 animate-pulse bg-secondary/70"
                  role="status"
                  aria-label="Loading Google Maps"
                >
                  <span className="sr-only">Loading Google Maps</span>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}

function ContactLine({
  icon,
  label,
  value,
  status,
}: {
  icon: ReactNode
  label: string
  value: string
  status: string
}) {
  return (
    <div className="flex gap-4 border-b border-secondary-foreground/10 pb-4">
      <div className="mt-0.5 text-primary">{icon}</div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-foreground">
          {label}
        </p>
        <p className="mt-1 max-w-md text-sm leading-6 text-foreground">{value}</p>
        <Badge className="mt-2 text-[10px]">{status}</Badge>
      </div>
    </div>
  )
}
