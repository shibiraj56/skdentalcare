# Resend Configuration Guide

## Prerequisites

1. Create a Resend account owned by the authorized project operator.
2. Verify the approved sender domain. The proposed sender `appointments@notify.srcodelabs.in` is not assumed to be verified.
3. Create a server-side API key with the minimum required permissions.
4. Obtain written approval for the clinic recipient. The published `skdentalcare16@gmail.com` address remains pending approval.

## Environment values

Set these only in the Vercel server environment, never in `VITE_*` variables:

```env
RESEND_API_KEY=
APPOINTMENT_EMAIL_FROM=appointments@notify.srcodelabs.in
APPOINTMENT_EMAIL_TO=
APPOINTMENT_EMAIL_ENABLED=false
APPOINTMENT_ALLOWED_ORIGINS=https://approved-domain.example
TURNSTILE_SECRET_KEY=
```

Keep `APPOINTMENT_EMAIL_ENABLED=false` until sender verification, recipient approval, Turnstile setup, privacy approval, and an authorized test are complete.

## Current public-plan reference

Resend currently lists a free transactional tier at 3,000 emails/month and 100 emails/day, with 30-day data retention. Confirm the current account terms before commercial activation: [Resend pricing](https://resend.com/pricing).

## Test policy

Use only an authorized SR Code Labs test recipient. Do not send real patient information from the demo. A live email test is not accepted until the sender domain, recipient, and privacy notice are approved.
