# Vercel Environment Setup

## Project settings

- Framework preset: Vite.
- Package manager: pnpm.
- Build command: `pnpm build`.
- Output directory: `dist`.
- API function: `api/appointment.ts`, exposed as `/api/appointment`.
- `vercel.json` is included for the build/output contract.

## Environment setup

Add the values from `.env.example` to the intended Vercel environment. Keep demo and production values separate. Never paste `RESEND_API_KEY` or `TURNSTILE_SECRET_KEY` into a Vite-prefixed variable.

For local API testing, use Vercel CLI with the project environment loaded; plain `pnpm dev` serves the Vite demo and intentionally simulates submissions while the site is in demo mode.

## Turnstile

Create a Turnstile widget and configure its public site key in `VITE_TURNSTILE_SITE_KEY`; keep the secret in `TURNSTILE_SECRET_KEY`. Cloudflare documents that the browser widget creates a token and the server must validate it through Siteverify: [Turnstile get started](https://developers.cloudflare.com/turnstile/get-started/).

## Hosting and limits

Vercel function limits depend on the plan. Current documentation lists a 300-second maximum duration for Hobby Fluid Compute and a 250MB uncompressed function size limit: [Vercel Functions limits](https://vercel.com/docs/functions/limitations). Confirm commercial terms and usage limits for the account that will own the deployed project.

## Rollback

1. Set `APPOINTMENT_EMAIL_ENABLED=false`.
2. Redeploy or roll back the Vercel deployment.
3. Confirm the form returns a simulated/demo response and no provider call is possible.
4. Preserve the noindex and disabled WhatsApp settings while investigating.
