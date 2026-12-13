# Quality assurance record

**Review date:** 10 December 2026  
**Scope:** The rebuilt static portfolio, served at a local `/portfolio/` path to match GitHub Pages.

## Build and repository checks

The final tree passed:

```sh
npm ci
npm run build:css
npm test
npm audit --audit-level=high
html-validate index.html
git diff --check
```

Results:

- Clean dependency installation and Tailwind production build.
- **14/14 repository tests passed.** The tests cover landmarks, unique IDs, anchors, ARIA relationships, labels, image metadata, local assets, current project URLs, production metadata, the form endpoint, accessibility CSS, excluded generic copy, and JavaScript syntax.
- **npm audit: 0 known vulnerabilities.** The pre-existing `source-map-js` advisory was resolved through the lockfile update.
- **html-validate: no errors.**
- **git diff --check: no whitespace errors.**
- All referenced production-path assets returned HTTP 200 from the local test server.

`html-validate` and the Playwright browser tooling were run as external QA tools; they are not runtime dependencies of the portfolio.

## Responsive and accessibility browser audit

Playwright Chromium checks ran at:

| Viewport | Dimensions | Themes |
| --- | --- | --- |
| Desktop | 1440 × 1000 | Light and dark |
| Tablet | 820 × 1000 | Light and dark |
| Mobile | 390 × 844 | Light and dark |
| Small mobile | 320 × 740 | Light and dark |

For every one of the eight states, the audit confirmed:

- No horizontal document overflow.
- No browser console errors or uncaught page errors.
- No missing or undecoded images after lazy assets were requested.
- No invalid internal anchors or `aria-controls` targets.
- Exactly one main H1 and visible main content.
- **No axe-core violations** in the selected WCAG 2.0/2.1/2.2 A and AA rule set.

Axe is a useful automated check, not a claim of complete WCAG conformance or a replacement for assistive-technology testing.

## Interaction checks

Verified in Chromium:

- The skip link is the first Tab stop, appears immediately at the top of the viewport, and targets `#main-content`.
- Mobile navigation opens, exposes the correct `aria-expanded` state, and closes with Escape.
- Escape returns keyboard focus to the menu button.
- The active section link updates when Work enters the reading position.
- Theme switching changes the palette and remains selected after reload.
- Empty contact-form submission is stopped by native validation.
- An intercepted HTTP 200 response displays the success message and resets the form.
- An intercepted HTTP 500 response displays the direct-email fallback message.
- No test message was sent to the real Formspree account.
- Reduced-motion mode uses instant anchor scrolling and reduces the inspected animation/transition durations to 0.01 ms.
- With JavaScript disabled, content stays visible, all four navigation links remain available, and the contact form retains its normal Formspree POST action. The 390 px no-JavaScript page has no horizontal overflow.

## Visual review

Current screenshots were reviewed section by section at desktop and mobile sizes, including both palette approaches. The review covered:

- Hero typography, calls to action, availability text, and mobile wrapping.
- Both project presentations and their freshly captured images.
- Long project copy, Arabic labels, technology lists, and source/live links.
- Portrait, biography, and fact rows.
- Approach list and toolkit panel.
- Contact form, long email address, social links, and footer.

Project images are real captures of the current live projects, not generated mockups. AVIF and WebP versions are provided, with intrinsic dimensions and lazy loading below the introduction. Hero motion no longer fades the headline from transparent, so the main text is readable immediately.

The initial local load contained nine requests (HTML plus eight subresources), approximately **525 KB before server compression**. This is a local asset measurement, not a production Lighthouse or Core Web Vitals result.

## External link checks

The following returned HTTP 200 at review time:

- elKaeron live site and GitHub repository
- Jadwaly live site and current `jadwaly` repository
- Mohamed’s GitHub profile, repository list, and portfolio repository

Special cases:

- `https://formspree.io/f/maqrgpwe` returned **405 to a GET**, as expected for a form endpoint used through POST. Asynchronous success and failure handling were tested with intercepted responses instead of sending real enquiries.
- LinkedIn returned **999**, its automated-request/anti-bot response in this environment. The existing URL was retained, but its rendered destination could not be independently verified here.

## Remaining verification limits

- Browser automation and screenshots used Chromium. Firefox, Safari, and real iOS/Android devices were not available in this environment.
- No NVDA, VoiceOver, or TalkBack session was performed.
- No real Formspree delivery was sent; the live endpoint’s account configuration and email delivery should be confirmed by the owner.
- No production deployment was made, so hosting headers, real-network Core Web Vitals, and the deployed social-card cache have not been measured.
- LinkedIn still needs a manual browser visit because automated fetching was blocked.

No commit, push, merge, or deployment was performed during the rebuild.
