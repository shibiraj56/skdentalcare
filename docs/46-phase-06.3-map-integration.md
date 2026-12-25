# Phase 06.3 — Automatic Google Maps Integration

## Status

**PASS — automatic map integration complete for the private demo.**

## Implementation

- Replaced the click-to-load placeholder with an automatically loading Google Maps iframe.
- Added a one-time `IntersectionObserver` trigger with a `300px` root margin on the Contact section.
- Kept the map out of the initial hero render and avoided duplicate iframe creation on rerenders.
- Used the supplied verified coordinates: `11.2074936, 77.3593772`.
- Used the supported embed URL pattern `https://www.google.com/maps?q=11.2074936,77.3593772&z=16&output=embed`.
- Added responsive map heights: 320px mobile, 400px tablet, and 450px desktop, with the existing 24px radius system.
- Added a lightweight loading skeleton, accessible iframe title, and a directions fallback to the original Google Maps listing.
- Updated the proposed privacy notice to explain that Google Maps may load automatically as the Contact section approaches the viewport.

## Verification

- Automatic loading without clicking: passed.
- Correct coordinate-bearing embed source: passed.
- One iframe after the Contact section approaches the viewport: passed.
- Desktop and mobile loaded-map screenshots captured:
  - [`contact-section-desktop.png`](screenshots/phase-06.3/contact-section-desktop.png)
  - [`contact-section-mobile.png`](screenshots/phase-06.3/contact-section-mobile.png)
- Appointment validation, noindex safeguards, privacy behavior, and disabled WhatsApp regression coverage: passed.
- Responsive Playwright matrix: **42 passed, 6 intentional Chromium-only evidence skips**.

## Lighthouse

Fresh Lighthouse 13.9.1 provided-throughput measurements against the local production preview:

| Viewport | Performance | Accessibility | Best Practices | SEO | LCP  | CLS | TBT |
| -------- | ----------: | ------------: | -------------: | --: | ---- | --- | --- |
| Mobile   |          97 |           100 |            100 |  66 | 2.2s | 0   | 0ms |
| Desktop  |          85 |           100 |            100 |  66 | 2.3s | 0   | 0ms |

SEO remains intentionally reduced by the private-demo noindex boundary. Desktop performance varied in earlier local samples because Lighthouse was running on a shared workstation; the current fresh sample retained the requested LCP, CLS, and TBT thresholds.

## Remaining issues

The Google Maps iframe is a third-party service and therefore remains subject to Google availability and browser privacy controls. The original directions link is retained as the fallback. No API key, paid service, backend, dependency, deployment, live WhatsApp, or indexing change was introduced.
