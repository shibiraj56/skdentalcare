# SK Dental Care website foundation

Phase 06.4 flagship private demo for SR Code Labs. The visual direction is “The Art of a Beautiful Smile”: an editorial, premium wellness experience with a fail-closed Vercel/Resend appointment enquiry path prepared on the existing React + Vite + strict TypeScript foundation.

## Run locally

```bash
pnpm install
pnpm dev
```

## Verify

```bash
pnpm lint
pnpm format
pnpm test
pnpm build
pnpm test:e2e
pnpm audit --audit-level=moderate
```

The current site is a private visual demo, not a production launch. The demo is blocked from indexing, simulates appointment submission locally, and keeps live email and WhatsApp disabled. Clinic facts, treatments, doctors, hours, reviews, photography, and sender/recipient configuration remain gated until client confirmation. The new dental/wellness imagery is original AI-generated concept art, clearly labelled and not a representation of the clinic. See [`docs/47-phase-06.4-email-architecture.md`](docs/47-phase-06.4-email-architecture.md) and [`docs/50-phase-06.4-acceptance.md`](docs/50-phase-06.4-acceptance.md).

WhatsApp configuration is intentionally fail-closed in `src/config/clinic.ts` and `src/config/site.ts`. Do not add the published clinic phone as a WhatsApp destination without written ownership confirmation and client approval. Maps remains available as the only external contact action in the demo.

Production build and Cloudflare Pages preparation use `pnpm build` and `dist`. The static hosting files are `dist/_headers` and `dist/_redirects`; no deployment has been performed. The release candidate's known limitations are documented in [`docs/31-phase-06-acceptance.md`](docs/31-phase-06-acceptance.md), including intentional demo noindex, the lack of full React prerendering, and the need for hosted/physical-device verification.
