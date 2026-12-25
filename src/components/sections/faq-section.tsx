import { Container, Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { AccordionItem } from '@/components/ui/accordion'

export function FaqSection() {
  return (
    <Section id="faq">
      <Container>
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="A little more clarity."
            body="Answers describe the website workflow only. Clinic policies, prices, hours, and medical recommendations are not invented here."
          />
          <div>
            <AccordionItem question="How can I request an appointment?">
              Use the enquiry form to prepare a message preview. The website does not send it or
              confirm an appointment.
            </AccordionItem>
            <AccordionItem question="Is my appointment confirmed immediately?">
              No. A clinic team member must review your enquiry and confirm availability directly.
            </AccordionItem>
            <AccordionItem question="Where is SK Dental Care located?">
              The Directions button links to the supplied Google Maps location in Tiruppur, Tamil
              Nadu.
            </AccordionItem>
            <AccordionItem question="How can I contact the clinic?">
              Published contact information is shown in the Contact section. It remains marked as
              externally published and pending clinic confirmation.
            </AccordionItem>
            <AccordionItem question="How can I confirm consultation availability?">
              Please use the enquiry preview and confirm availability directly with the clinic once
              the contact workflow is approved.
            </AccordionItem>
            <AccordionItem question="How can I ask about available dental treatments?">
              Choose “Question about available care” in the enquiry form. The treatment showcase is
              illustrative until the clinic confirms its services.
            </AccordionItem>
          </div>
        </div>
      </Container>
    </Section>
  )
}
