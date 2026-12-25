# Security review

## Results

- `pnpm audit --audit-level=moderate` — no known vulnerabilities.
- No secrets, environment credentials, analytics IDs, tracking code, or unsafe HTML rendering were found in the application source.
- External links use `target="_blank"` with `rel="noreferrer"` where applicable.
- WhatsApp recipients are normalized, validated, explicitly gated, and fail closed.
- Appointment data stays in memory and is not persisted or sent by the demo.
- Cloudflare headers prepare `nosniff`, strict referrer policy, permissions policy, frame denial, CSP, and demo `X-Robots-Tag`.
- The CSP permits only same-origin resources plus the click-to-load Google Maps frame.

## Limitations

Static files were inspected locally; hosted headers have not been verified because the site was not deployed. `X-Robots-Tag` is demo-only and must be reviewed during production activation. No automated dependency upgrade was forced.
