# Technical architecture

## Stack

React 19, Vite 8, TypeScript strict mode, Tailwind CSS 4 with `@tailwindcss/vite`, shadcn/ui-compatible local components, Motion, Lucide React, React Hook Form, Zod, Vitest, Playwright, ESLint, Prettier, and pnpm.

## Structure

`src/config/clinic.ts` is the single source of clinic-specific data. `src/components/ui` contains shadcn-style primitives; `src/components/layout`, `sections`, and `shared` are reserved for the full site in Phase 02. `src/styles/globals.css` is the token and base-style entry point. `docs/` stores the research and delivery plan.

## Data and privacy

The appointment flow will be frontend-only. Once enabled, a validated form will construct a human-reviewable `wa.me` URL. No patient data will be persisted. The Phase 01 screen has no appointment form and no WhatsApp link.

## SEO and deployment

The demo uses `noindex, nofollow` in HTML and `Disallow: /` in `robots.txt`. Sitemap and JSON-LD placeholders are prepared for production approval. Cloudflare Pages compatibility comes from a static Vite build with no server runtime.
