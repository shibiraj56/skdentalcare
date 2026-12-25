# Phase 07.2 — Mobile Responsive Layout Fix

## Outcome

The mobile viewport overflow reported at 412×922 has been corrected. The hero heading, description, demo banner, CTAs, header controls, and responsive content grids now remain inside the viewport after motion settles and images load.

## Root cause

The issue was caused by intrinsic sizing in responsive grid and flex children, especially the hero’s two-column layout and long, non-wrapping controls. Fractional grid tracks were not explicitly allowed to shrink, and the hero CTA row could preserve button widths on narrow screens. The existing viewport meta tag was already correct. Decorative hero elements were intentionally positioned outside their visual card, but were contained by the hero section rather than used as a layout fix.

## Implementation changes

- Added `min-w-0` to the shared container and responsive grid roots.
- Changed fractional desktop tracks to `minmax(0, …)` tracks across the major section grids.
- Made hero content and image columns shrinkable, with mobile-safe heading sizing and stacked full-width CTAs.
- Adjusted the demo banner’s tracking, padding, and line-height so its approved demo notice wraps cleanly.
- Kept header actions shrink-safe and the mobile navigation panel within the viewport.
- Changed root horizontal overflow handling to `clip`; component-level layout constraints now prevent overflow rather than relying on a hidden page edge.
- Added Playwright regression coverage for document width and element bounding boxes.

## Verification

### Responsive Playwright matrix

- Chromium: 17 passed.
- Firefox and WebKit: 34 passed.
- Widths: 320, 360, 375, 390, 393, 412, 430, 768, 1024, 1280, 1440, and 1920 px.
- Additional portrait/landscape checks: 320×568, 412×922, 768×1024, 1024×768, and 1440×900.
- Checks include settled animations, loaded hero image, document `scrollWidth`, header, banner, hero heading, hero description, and CTA bounds.

### Project checks

- Prettier: passed.
- ESLint: passed.
- TypeScript build: passed.
- Vitest: 19 tests passed.
- Production build: passed.
- Secret scan: no provider credential patterns found.
- Full existing Playwright suite: 93 passed and 8 intentional skips; one legacy Firefox Phase 05 assertion remains failing because it searches for the obsolete `Request Appointment` label. The Phase 07.2 responsive suite itself passed in all three browsers.

### Lighthouse

Local production preview was audited using Lighthouse 13.9.1 with the installed Playwright Chromium executable:

| Profile       | Performance | Accessibility | Best practices | SEO | CLS |
| ------------- | ----------: | ------------: | -------------: | --: | --: |
| Mobile 412 px |          66 |           100 |            100 |  66 |   0 |
| Desktop       |          89 |           100 |            100 |  66 |   0 |

The SEO score reflects the intentional demo noindex protection and is not a change from this phase.

### Screenshots

- [Mobile 412×922](screenshots/phase-07.2/after-412x922.png)
- [Desktop 1440×900](screenshots/phase-07.2/after-1440x900.png)
- [Mobile Lighthouse result](screenshots/phase-07.2/lighthouse-mobile.json)
- [Desktop Lighthouse result](screenshots/phase-07.2/lighthouse-desktop.json)

## Preservation

The existing premium UI, automatic Google Maps, disabled Resend and WhatsApp demo safeguards, noindex protection, security/privacy behavior, and appointment enquiry flow were preserved. No deployment, live email activation, WhatsApp activation, or Phase 07 work was started by this change.

## Release status

Commit `5511f23fb292b671e0771c19160172689a1ab96a` was pushed to `main`, and `origin/main` matches it. The deployed Vercel URL returned HTTP 200 and passed a live Chromium check at 412×922: the hero image loaded, document `scrollWidth` stayed within the 412 px viewport, and the header, banner, hero heading, description, and CTA bounds were all inside the viewport.

Remote verification screenshot: [deployed 412×922](screenshots/phase-07.2/deployed-412x922.png)
