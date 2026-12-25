# Responsive design verification

The shell uses mobile-first layout rules with content widths capped at 76rem. The target viewport set is 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920 pixels. The Playwright responsive smoke test captures representative mobile, tablet, and desktop states under `docs/screenshots/phase-02/`.

The mobile navigation is a modal side sheet with keyboard-accessible controls. A fixed mobile action bar provides Directions and Enquiry while the Call action is visibly disabled pending clinic confirmation. Desktop navigation is sticky and does not create a second action bar.
