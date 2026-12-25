# Bundle optimization

## Changes

- Replaced full `motion` components with `LazyMotion` and `m` so the animation feature set is loaded through Motion's lean path.
- Lazy-loaded the appointment enquiry section because it is below the initial hero/about content.
- Removed the development-only design-system preview from the production import graph.
- Preserved tree-shakeable named Lucide imports and did not add a bundle analyzer dependency that would ship to the app.
- Kept the click-to-load Google Maps iframe out of the initial request path.

## Measured result

The main chunk fell from 537.50 kB / 168.34 kB gzip to 367.84 kB / 115.29 kB gzip. The main chunk is now below Vite's 500 kB warning threshold and the initial compressed JavaScript is below 150 kB. The appointment chunk is 126.82 kB / 38.78 kB gzip and is loaded separately when the section approaches the viewport. See [`docs/18-performance-baseline.md`](18-performance-baseline.md) for the full asset table.

This is a Vite output-based analysis. A future pass can add a visual bundle report if further optimization is required, but the current output already provides a measurable and meaningful reduction.
