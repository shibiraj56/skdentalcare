import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { clinic } from '@/config/clinic'

export function MobileActionBar({ onAppointment }: { onAppointment: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[var(--z-mobile-actions)] border-t border-border bg-card/95 p-3 shadow-[var(--shadow-float)] backdrop-blur-sm md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          aria-disabled="true"
          title="Call action pending clinic confirmation"
          className="flex min-h-11 cursor-not-allowed flex-col items-center justify-center gap-1 rounded-xl bg-muted text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground"
          href="#contact"
        >
          <Phone size={16} />
          Call
        </a>
        <a
          className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl bg-secondary text-[10px] font-bold uppercase tracking-[0.08em] text-secondary-foreground"
          href={clinic.location.mapUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MapPin size={16} />
          Directions
        </a>
        <button
          type="button"
          className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl bg-primary text-[10px] font-bold uppercase tracking-[0.08em] text-primary-foreground"
          onClick={onAppointment}
        >
          <ArrowUpRight size={16} />
          Enquiry
        </button>
      </div>
    </div>
  )
}
