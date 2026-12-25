# Local SEO strategy

Phase 05 prepares local SEO without publishing or indexing the private demo.

## Configuration

- Central metadata lives in `src/config/seo.ts` and is applied by `src/lib/seo.ts`.
- The proposed title is `SK Dental Care | Dental Clinic in Tiruppur`.
- The proposed description mentions Tiruppur, clinic information, directions, and appointment requests.
- Geographic themes are limited to Tiruppur, Arulpram, and Palladam Main Road.
- Treatment-specific terms, fabricated locations, ratings, reviews, hours, doctors, and service claims remain excluded.

## Demo versus production

The demo keeps `noindex, nofollow, noarchive`, has no canonical URL, emits no JSON-LD, and ships an empty sitemap. A canonical URL, Open Graph image URL, `Dentist` JSON-LD, and sitemap URL are generated only when production mode, indexing, client approval, privacy approval, and a valid configured production origin are all true.

The production domain is intentionally `null`; no domain has been invented. The current `public/robots.txt` and Cloudflare `X-Robots-Tag` headers remain demo protections. Robots rules are not access control.
