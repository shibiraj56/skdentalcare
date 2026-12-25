# Performance baseline

This is a local production-build baseline, not a Lighthouse or field-data report. The baseline was re-verified with the Vite 8.4.6 production build and direct gzip/Brotli compression of the generated assets.

## Phase 03 to Phase 04 build comparison

| Build                |   Main JS | Main JS gzip | Main JS Brotli |  Total JS | Total JS gzip | Total JS Brotli |      CSS | CSS gzip | CSS Brotli |
| -------------------- | --------: | -----------: | -------------: | --------: | ------------: | --------------: | -------: | -------: | ---------: |
| Phase 04 baseline    | 537.50 kB |    168.34 kB |              — | 537.59 kB |             — |               — | 49.52 kB |  9.01 kB |          — |
| Phase 05 final build | 367.84 kB |    115.29 kB |       99.88 kB | 494.66 kB |     154.07 kB |       134.44 kB | 50.58 kB |  9.35 kB |    8.00 kB |

Phase 05 reduced the initial main JavaScript by 31.6% uncompressed and 31.5% gzip. The initial compressed JavaScript is now 115.29 kB, below the 150 kB target. The appointment form is split into a `126.82 kB` chunk (`38.78 kB` gzip / `34.56 kB` Brotli) and is deferred until the appointment section approaches the viewport. The development-only design-system preview is no longer imported by the production application. The Vite 500 kB warning is eliminated without changing the warning threshold.

Total generated assets under `dist/assets` are 545.24 kB uncompressed, 163.42 kB gzip, and 142.43 kB Brotli across three assets. A headless browser measured 4 initial requests (document, main JS, CSS, logo image), with no appointment chunk, map iframe, third-party request, or console error before interaction. The source review found no duplicate dependency family to remove; Motion is now loaded through `LazyMotion`/`m` and below-the-fold appointment code is split. No gallery functionality or external font was added.

The installed workspace has no Lighthouse executable (`pnpm exec lighthouse --version` returns `Command "lighthouse" not found`), and there is no production URL. LCP, CLS, accessibility score, and real-device performance are therefore not claimed. A future production pass should run Lighthouse against the deployed domain.
