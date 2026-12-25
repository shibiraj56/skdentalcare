import { LockKeyhole } from 'lucide-react'
import { Container } from '@/components/shared/container'

export function PrivacyNotice() {
  return (
    <section className="border-t border-border bg-background">
      <Container className="py-7">
        <details>
          <summary className="flex cursor-pointer list-none items-center gap-3 text-sm font-semibold text-foreground marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <LockKeyhole size={17} className="text-primary" /> Proposed privacy notice{' '}
            <span className="text-primary">+</span>
          </summary>
          <div className="mt-5 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
            <p>
              This proposed notice is pending client approval and is provided for the private demo
              only.
            </p>
            <p>
              The appointment form collects your name, Indian mobile number, preferred date and
              time, consultation category, and your optional WhatsApp follow-up preference so the
              clinic can respond to your enquiry. The acknowledgement is required before submission.
            </p>
            <p>
              In a configured production deployment, Vercel processes the request and Resend sends
              it to the clinic mailbox. Appointment information may be retained in that mailbox and
              by those service providers according to their applicable policies. This website does
              not maintain its own appointment database.
            </p>
            <p>
              WhatsApp is an optional third-party contact method and will only be enabled after the
              clinic approves an official number. The interactive Google Maps embed loads
              automatically when the visitor approaches the Contact section, which may request
              content from Google. The original listing remains available through the directions
              link.
            </p>
            <p>
              This notice does not claim legal compliance certification. The clinic should review
              and approve the final privacy text before production.
            </p>
          </div>
        </details>
      </Container>
    </section>
  )
}
