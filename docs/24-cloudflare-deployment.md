# Cloudflare Pages deployment preparation

The project remains unpublished and requires no runtime server or backend.

| Setting            | Value                                                                        |
| ------------------ | ---------------------------------------------------------------------------- |
| Build command      | `pnpm build`                                                                 |
| Output directory   | `dist`                                                                       |
| Package manager    | pnpm 12.16.1 from `package.json`                                             |
| Node compatibility | Use a current Node release compatible with TypeScript 6, Vite 8, and pnpm 12 |
| Install command    | `pnpm install --frozen-lockfile`                                             |

`public/_headers` prepares security, caching, CSP, and demo `X-Robots-Tag` headers. `public/_redirects` provides the static SPA fallback. Vite copies both files into `dist`. Fingerprinted assets receive immutable caching, while HTML is marked `no-cache` so clinic content can refresh after deployment.

Before production, replace the demo X-Robots policy only through an explicit approved production configuration. Review the CSP after deployment, especially the click-to-load Google Maps iframe, and confirm there are no browser console errors. No deployment or public publication was performed in Phase 05.
