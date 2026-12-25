# Phase 06.4 — Email Architecture

## Status

The implementation is present and fail-closed. Live email delivery is **not verified** and remains disabled in the private demo.

## Flow

1. React Hook Form collects only name, Indian mobile, preferred date/time, category, WhatsApp consent, and required privacy acknowledgement.
2. Demo mode simulates a success response locally without sending an email.
3. Production mode sends `POST /api/appointment` to a Vercel Serverless Function.
4. The function validates content type, body size, exact fields, Zod schema, date, time, category, origin, and Turnstile token.
5. The function normalizes the mobile number, creates an enquiry reference, escapes HTML, builds HTML and plain-text email alternatives, and sends through the Resend SDK.
6. The recipient and sender are fixed server environment variables; neither can be supplied by the browser.

## Security controls

- No Resend or Turnstile secret is Vite-prefixed or bundled.
- Unexpected request fields are rejected.
- User-controlled HTML is escaped.
- Request size is capped at 10KB.
- Email submission is disabled unless `APPOINTMENT_EMAIL_ENABLED=true` and all required server settings exist.
- Origin allowlisting is required when email is enabled.
- Turnstile verification is required when email is enabled.
- Resend receives an idempotency header based on the enquiry reference.
- No personal appointment details are logged by the function.
- No distributed rate limiter is claimed. Durable rate limiting remains a production requirement before public launch.

## WhatsApp

WhatsApp is secondary, explicit, and disabled by current clinic configuration. The email flow works independently and never redirects automatically.

## Current limitation

The demo does not mount a Turnstile widget because no site key is configured. Production activation requires adding the client widget and passing its token in `X-Turnstile-Token`; the server already fails closed when the token is missing or invalid.
