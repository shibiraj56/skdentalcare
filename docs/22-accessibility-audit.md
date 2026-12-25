# Accessibility audit

## Actual checks

- Playwright regression checks passed for skip-link keyboard focus, mobile navigation, responsive widths, reduced motion, form visibility, and the map loading action.
- The page has one meaningful H1, logical section headings, semantic `header`, `nav`, `main`, `section`, `address`, and `footer` elements, explicit form labels, descriptive image alternatives, and an accessible map iframe title.
- Dialogs expose labels, close controls, Escape handling, focus restoration, and focus containment in the existing component implementation.
- Buttons and links retain visible focus rings and the mobile action controls meet the existing touch-target sizing rules.

## Limits and findings

axe-core is not installed in this workspace, but Lighthouse 13.9.1 provided an automated accessibility audit and scored the final local build 100 in both mobile and desktop runs. Manual review remains required for assistive technology announcement quality, physical devices, and the eventual production imagery. The current demo has no known blocking accessibility regression from the automated checks.
