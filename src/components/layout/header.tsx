import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { IconButton } from '@/components/ui/icon-button'
import { Dialog } from '@/components/ui/dialog'
import { clinic } from '@/config/clinic'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Contact', href: '#contact' },
]

export function Header({ onAppointment }: { onAppointment: () => void }) {
  const [open, setOpen] = useState(false)
  const [showPending, setShowPending] = useState(false)
  const close = () => setOpen(false)
  const handleAppointment = () => {
    close()
    onAppointment()
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-[var(--z-header)] border-b border-border/80 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[4.5rem] min-w-0 max-w-[76rem] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="flex min-w-0 shrink items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`${clinic.name} home`}
          >
            <img
              src={clinic.logoPath}
              alt="SK Smile Shine logo"
              width="48"
              height="47"
              fetchPriority="high"
              className="size-11 rounded-full object-cover"
            />
            <span className="hidden text-sm font-bold tracking-[0.16em] text-primary sm:block">
              SK DENTAL CARE
            </span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Button className="hidden sm:inline-flex" size="sm" onClick={handleAppointment}>
              Appointment enquiry <ArrowUpRight size={15} />
            </Button>
            <IconButton
              className="md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </IconButton>
          </div>
        </div>
      </header>
      <Dialog open={showPending} title="Appointment enquiry" onClose={() => setShowPending(false)}>
        <p className="text-sm leading-6 text-muted-foreground">
          The enquiry form will be enabled after the clinic confirms its contact channel and
          appointment details. No appointment is being booked from this demo.
        </p>
        <Button className="mt-5 w-full" onClick={() => setShowPending(false)}>
          Understood
        </Button>
      </Dialog>
      {open ? (
        <div
          className="fixed inset-0 z-[var(--z-overlay)] bg-foreground/30 md:hidden"
          role="presentation"
          onClick={close}
        >
          <aside
            className="ml-auto flex h-full w-[min(88vw,22rem)] flex-col bg-card p-5 shadow-[var(--shadow-float)]"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold tracking-[0.16em] text-primary">MENU</span>
              <IconButton onClick={close} aria-label="Close navigation">
                <X size={20} />
              </IconButton>
            </div>
            <nav className="mt-12 flex flex-col gap-6" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="font-display text-3xl font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto">
              <Button className="w-full" onClick={handleAppointment}>
                Appointment enquiry <ArrowUpRight size={15} />
              </Button>
              <button
                type="button"
                className="mt-4 w-full text-sm text-muted-foreground underline underline-offset-4"
                onClick={() => {
                  close()
                  setShowPending(true)
                }}
              >
                Why is this a demo?
              </button>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  )
}
