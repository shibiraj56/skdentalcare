# Lighthouse results

Lighthouse 13.9.1 was run against the local Vite production preview at `http://127.0.0.1:4173/` using three mobile and three desktop runs. Reports are stored in [`docs/screenshots/phase-06/lighthouse/`](screenshots/phase-06/lighthouse/). These are laboratory measurements only.

## Median results

| Configuration | Performance | Accessibility | Best Practices | SEO |    LCP |  CLS |    FCP | Speed Index |    TBT |
| ------------- | ----------: | ------------: | -------------: | --: | -----: | ---: | -----: | ----------: | -----: |
| Mobile        |          96 |           100 |            100 |  66 | 2.35 s | 0.00 | 0.81 s |      0.91 s | 168 ms |
| Desktop       |         100 |           100 |            100 |  66 | 0.50 s | 0.00 | 0.21 s |      0.31 s |   0 ms |

The mobile and desktop medians meet the stated performance, accessibility, Best Practices, LCP, CLS, and TBT targets. The desktop median meets the stated targets except the demo SEO score.

The SEO score is intentionally 66 because the private demo is blocked from crawling with `noindex, nofollow, noarchive`. Do not remove that protection to improve a demo score. Accessibility improved from 96 to 100 after resolving Lighthouse's serious color-contrast finding in muted text and opacity treatments.

No real-user INP or field Core Web Vitals are claimed. Production Lighthouse should be repeated after deployment with the approved domain and final content.
