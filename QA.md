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

## Follow-up pass, 14 December 2026

Passed after this pass: `npm run build:css`, `npm test` 16/16, `npm audit` 0 vulnerabilities; Chromium at 320 to 1920 px with and without reduced motion (no horizontal overflow, broken images or console errors; theme toggle; mobile menu open and Escape); intercepted form success and error; first Tab stops.

Not rerun: `html-validate`, axe-core, contrast measurement, JavaScript-disabled check, the 15 s form timeout. The results above this section for those describe the earlier version.

Project claims: elKaeron has 79 tests (67 passed, 12 database tests skipped here). Jadwaly still has no schema or backup product images in its repository. Jadwaly changed on 13 December, so recheck its two screenshots.

## Motion pass, 14 December 2026

<<<<<<< HEAD
=======
*Superseded by the Premium interaction pass below (15 December 2026). Kept as a historical record; it does not describe the current motion.*

>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
This replaces the earlier motion description. Passed: build, `npm test` 16/16; Chromium at 320 to 1920 px: scroll reveals run, nothing left transparent, no horizontal overflow or page errors; reduced motion starts no script animations; page loads with JavaScript disabled; a 1280 px recording was reviewed by sampled frames.

Not checked: Firefox, Safari, real touch devices, frame rate on slow hardware, axe-core. Scroll-linked effects (progress bar, section opening, drift) only run in browsers that support scroll timelines.

## Motion reduced, 14 December 2026

<<<<<<< HEAD
=======
*Superseded by the Premium interaction pass below (15 December 2026). Kept as a historical record; it does not describe the current motion.*

>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
At the owner’s request: kept a shorter hero entrance, a small rise on headings and screenshots, and hover feedback on buttons, screenshots and links. Removed the other reveals and the scroll-linked effects. This replaces the motion pass above.

## Hover and scroll pass, 14 December 2026

<<<<<<< HEAD
=======
*Superseded by the Premium interaction pass below (15 December 2026). Kept as a historical record; it does not describe the current motion.*

>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
This replaces the earlier motion notes. Passed: build, `npm test` 16/16; Chromium at 320 to 1920 px with slow and fast scrolling (no element left hidden, no horizontal overflow, no page errors); 28 links and buttons hovered in light and dark with no box, text or filter shadow; reduced motion starts no scroll animations. Not checked: Firefox, Safari, real touch devices, frame rate, layout-shift metrics. Scroll reveals use `clip-path` as well as transform and opacity.

## Hover bug fix, 14 December 2026

Fixed: older `background` shorthands removed the button colour sweep and made the secondary button text invisible on hover; some links showed two underlines; the logo link had no hover state. Passed: build, `npm test` 16/16, hovered screenshots of each link and button type in Chromium, light and dark. Touch devices, Safari and Firefox not checked.

## Premium interaction pass, 15 December 2026

This replaces the hover, scroll and motion notes above. **How:** site served locally, Chromium via Playwright 1.66.

- `npm run build:css` — OK
- `npm test` — 19/19 (three tests added: case-study facts, detail and button markup; decorative labels marked `aria-hidden`; motion media queries present)
- `html-validate index.html` — no errors
- Hover audit, 28 interactive elements: no `box-shadow`, `text-shadow` or `filter` in any hover state; button sweep, arrow slide, link underline, icon nudge, screenshot lift/zoom/badge all change colour, border, underline, transform, scale or clip-path only
- Hero entrance: sampled at 120, 350, 800 and 1700 ms; all CSS animations finish
- Scroll reveals: after a slow scroll and after a jump to the bottom, 0 reveal targets left hidden; all end at their resting state; the heading hairline animates its scale from 0 to 1 (mid-run samples 0.38, 0.76, 0.92)
- Layout shift: CLS 0 across load and a slow scroll
- Theme: toggle works, persists to localStorage, updates `aria-pressed` and `theme-color`, swaps the sun/moon icon
- Navigation: `aria-current` follows Work, About, Approach, Contact while scrolling; mobile menu opens (5 animations), closes on Escape and returns focus to the toggle
- Form: empty submit blocked; mocked success resets fields; mocked 500 keeps the text and shows the error message
- Reduced motion: 0 CSS animations, 0 script animations, 0 hidden elements
- Widths 320, 375, 390, 768, 1024, 1280, 1440, 1920: no horizontal overflow, no broken images, no page errors
- axe-core (WCAG 2.0, 2.1, 2.2 A and AA) at desktop light, desktop dark and mobile light: 0 violations
- JavaScript disabled at 320 px (normal motion and reduced motion): navigation visible, nothing left hidden, form present, no overflow
- Keyboard: first 8 Tab stops all show a 3 px outline; nav link focus draws the underline
- Fixed during this pass: theme icon order (light shows moon, dark shows sun); form focus underline (`background` shorthand broke the field fill); hero intro and buttons now stack below 860 px
- New screenshots: elKaeron Method page and Jadwaly files section, taken from the local project repositories (AVIF + WebP at 720 and 1440). Captions and alt text describe what the pages show.

Not verified: Firefox, Safari, real phones, screen readers, real Formspree delivery, frame rate on slow hardware, view transitions in browsers other than Chromium.
<<<<<<< HEAD
=======

## Maintenance pass, 15 December 2026

Small fixes after the premium interaction pass. No CSS, markup structure or animation timing changed.

- `script.js`: `animation.finish()` (focus and reduced-motion handlers) now goes through `finishIfPossible`, which skips only animations that cannot be finished (infinite, or playback rate 0) so other errors still surface.
- `script.js` and `index.html`: the menu button has a fixed accessible name, "Menu"; its open or closed state is carried by `aria-expanded` only (previously the label also switched between "Open navigation" and "Close navigation").
- `script.js`: the form success message clears on the next edit; the error message still clears as before.

Run in this pass:
- `node --check script.js`: syntax OK.
- `npm test` on a partial working copy (the font, image and `dist/` files were not available): 16 of 19 pass. The three failures are missing-file checks (fonts, source fonts, responsive images). The unmodified files give the same 16 of 19, so the edits did not cause them. A full 19/19 needs a run in the complete repository.

Not run in this pass: `npm run build:css`, `html-validate`, axe-core, and any browser check. In particular the menu button's new label, the success message clearing, and the guarded `finish()` have not been exercised in a browser; they are verified by reading the code and the diff only.

## Scroll reveal correction, 15 December 2026

- Below-fold reveal animations are prepared paused so their hidden start frame is applied before they enter the viewport. The observer plays each once at the viewport boundary; passed-over targets are cancelled back to their visible base style.
- Focus, a switch to reduced motion, and `beforeprint` settle queued animations and remove their observers to prevent later replay.
- `npm test`: 25/25, including tests for initially visible content, one-time playback, fast-scroll cleanup, focus, reduced motion and printing.
- Chromium local check at 476 × 437: a below-fold target started paused/hidden, completed once on entry, did not replay after scrolling away and back, and the footer was visible after `beforeprint`. With reduced motion enabled, the target had no reveal animation.

Not checked in this correction: other viewport sizes, Firefox, Safari, real touch devices, screen readers, or frame rate on slower hardware.

## Editorial mobile navigation, 16 December 2026

- Replaced the mobile dropdown with an opaque, viewport-filling navigation overlay. The logo, theme switch and close control remain visible above it; links use the existing serif and theme tokens.
- The open menu locks page scrolling, makes background content inert, traps keyboard focus, closes with Escape, and closes on section navigation. Theme changes apply to the overlay.
- Chromium checks at 320 × 640, 375 × 667, 430 × 932, 768 × 1024 and 860 × 1000: full viewport coverage, all links within the overlay, logo visible, no horizontal overflow.
- Interaction checks: scroll remains fixed while open; light/dark theme switching; Tab and Shift+Tab containment; Escape restores focus; section links close and navigate; resizing across the 860 px breakpoint restores the appropriate mobile/desktop navigation state.
- `npm run build:css`, `npm test` (27/27) and `git diff --check` passed.

Not checked: Safari, Firefox, real devices, or screen-reader behavior.
>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
