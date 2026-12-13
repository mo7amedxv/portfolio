# Quality assurance record

**Review date:** 14 December 2026
**How:** Static site served locally at `/portfolio/`, checked in Chromium with Playwright.

## Passed

- `npm run build:css`
- `npm test`: 16/16
- `npm audit`: 0 known vulnerabilities
- `html-validate index.html`: no errors
- `git diff --check`
- Widths 320, 375, 390, 768, 1024, 1440 and 1920 px, light and dark: no horizontal overflow, no console errors or warnings, no failed or broken images, no text under 13px
- axe-core (WCAG 2.0, 2.1, 2.2 A and AA rules) at all of the above: no violations
- Skip link, mobile menu (open, Escape, outside click), four navigation links, theme switch and persistence
- Contact form with intercepted responses: empty submit blocked, success resets the form, error keeps the text
- JavaScript disabled at 320 px: navigation visible, no overflow, form posts natively

## Not verified

- Live project sites and LinkedIn (not reachable from the test environment)
- Real Formspree delivery (no message was sent)
- Firefox, Safari, real phones, screen readers
- Production performance (no Lighthouse or Core Web Vitals run)

## Screenshots

`images/projects/` was captured from the `elkaeron` and `jadwaly` repositories running locally in December 2026. Jadwaly's database was not reachable, so only pages that do not depend on live products were captured.

## Note on full-page captures

With reduced motion on, Chromium full-page screenshots can show the desktop navigation squashed. Viewport screenshots and computed styles are correct.
