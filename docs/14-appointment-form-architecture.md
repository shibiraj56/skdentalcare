# Appointment form architecture

The Phase 04 form is frontend-only and uses React Hook Form with Zod validation. It collects only full name, mobile number, preferred date, preferred time, and consultation category. It does not collect symptoms, medical records, identity documents, or other sensitive medical information.

Validation includes an Indian mobile number pattern and a date that is today or later in the `Asia/Kolkata` timezone. Valid data is transformed into an in-memory, human-reviewable message preview. The patient can copy the message or edit the details before continuing. Nothing is written to localStorage, sessionStorage, cookies, analytics, or a database. The message contains no sensitive medical information.

The WhatsApp utility normalizes and validates an international recipient, generates the same message shown in the preview, URL-encodes it, and builds an official `https://wa.me/<number>?text=...` URL. The CTA is disabled unless the recipient is explicitly approved. The handoff remains reviewable by the patient and does not claim automatic delivery or booking confirmation.
