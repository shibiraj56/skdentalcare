import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Container } from '@/components/shared/container'
import { clinic } from '@/config/clinic'

export function Footer() {
  return (
    <footer id="footer" className="border-t border-border bg-primary text-primary-foreground">
      <Container className="grid min-w-0 gap-12 py-16 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.8fr)] lg:py-20">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={clinic.logoPath}
              alt="SK Smile Shine logo"
              width="48"
              height="47"
              loading="lazy"
              className="size-12 rounded-full object-cover"
            />
            <span className="text-sm font-bold tracking-[0.16em]">SK DENTAL CARE</span>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-6 text-primary-foreground/75">
            A calm, considered digital home for patient-first dental care. This private
            demonstration uses proposed copy and illustrative imagery pending client approval.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/80">
            Explore
          </p>
          <nav className="mt-5 flex flex-col gap-3 text-sm" aria-label="Footer navigation">
            <a className="hover:text-accent" href="#home">
              Home
            </a>
            <a className="hover:text-accent" href="#about">
              About
            </a>
            <a className="hover:text-accent" href="#treatments">
              Treatments
            </a>
            <a className="hover:text-accent" href="#contact">
              Contact
            </a>
          </nav>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/80">
            Find us
          </p>
          <div className="mt-5 space-y-4 text-sm text-primary-foreground">
            <a
              className="flex gap-3 hover:text-accent"
              href={clinic.location.mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={17} className="shrink-0" />
              Directions on Google Maps
            </a>
            <p className="flex gap-3">
              <Phone size={17} className="shrink-0" />
              {clinic.contact.phone}{' '}
              <span className="text-xs text-primary-foreground/80">published</span>
            </p>
            <p className="flex gap-3 break-all">
              <Mail size={17} className="shrink-0" />
              {clinic.contact.email}
            </p>
          </div>
        </div>
      </Container>
      <div className="border-t border-primary-foreground/15">
        <Container className="flex flex-col gap-3 py-5 text-xs text-primary-foreground/80 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} SK Dental Care. Proposed privacy notice pending approval.
          </span>
          <a
            className="inline-flex items-center gap-1 hover:text-accent"
            href="https://www.srcodelabs.in/"
            target="_blank"
            rel="noreferrer"
          >
            Developed by SR Code Labs <ArrowUpRight size={13} />
          </a>
        </Container>
      </div>
    </footer>
  )
}
