# WhatsApp integration

Phase 04 provides a review-first WhatsApp handoff without activating a live recipient.

## Current behavior

- The form validates name, Indian mobile number, future date, time, and consultation category.
- A patient-friendly message is rendered in the browser before anything leaves the site.
- Copy and Edit details actions are available from the preview.
- The WhatsApp CTA remains disabled because no approved demo or production recipient is configured.
- Maps remains functional; phone and email are displayed as published information but are not made active contact actions in this private demo.

## Utility contract

`src/lib/whatsapp.ts` normalizes an international number to digits, rejects invalid or bare local numbers, selects only an explicitly approved recipient, encodes the appointment message, and returns an official `wa.me` URL. If any activation condition is missing, it returns `null` rather than guessing a destination.

The published clinic number `+91 94895 40402` is not treated as WhatsApp. There is no hardcoded test number. A demo number, if ever needed, must be entered through an explicit configuration change and labelled as approved.

## Message safety

The message includes only the submitted appointment preferences and the source label. It does not include symptoms, medical records, identity documents, or other sensitive clinical information. It asks the clinic to confirm availability and does not promise an appointment.
