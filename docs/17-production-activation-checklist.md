# Production activation checklist

The site is not production-ready until every item below is completed by the client and recorded.

## Required approvals

- [ ] Confirm the official clinic WhatsApp number in international format.
- [ ] Confirm ownership or control of that WhatsApp account.
- [ ] Approve the exact appointment message and privacy notice.
- [ ] Approve the final clinic facts, address, hours, treatments, doctors, reviews, and contact details.
- [ ] Supply licensed / approved clinic imagery or approve the placeholder treatment plan.
- [ ] Confirm the production domain and indexing decision.

## Code/config activation

- [ ] Set `siteConfig.mode` to `production` only after the approvals above.
- [ ] Set `siteConfig.clientApproval` and `siteConfig.privacyNoticeApproved` to `true`.
- [ ] Set `clinic.whatsapp.officialNumber` to the confirmed number.
- [ ] Set `clinic.whatsapp.officialNumberVerified` and `clinic.whatsapp.enabled` to `true`.
- [ ] Keep `approvedDemoNumber` empty unless the client explicitly requests a labelled test recipient.
- [ ] Re-run unit, lint, build, and Playwright checks.
- [ ] Test the exact `wa.me` URL on a controlled device and confirm the clinic receives no unintended sensitive data.

Do not activate from the published phone number alone. The current configuration intentionally fails closed.
