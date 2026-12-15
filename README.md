# Mohamed Hatem — Portfolio

Personal portfolio of **Mohamed Hatem**, a front-end developer based in Alexandria, Egypt.

The site is built around a simple idea: **show the work and the reasoning behind it**. Projects include the problem, what was built, and decisions or limitations worth discussing—not just a screenshot and a list of technologies.

## Live site

**[https://mo7amedxv.github.io/portfolio/](https://mo7amedxv.github.io/portfolio/)**

## What’s inside

- Responsive, editorial single-page layout with light and dark themes
- Detailed project sections for elKaeron and Jadwaly, each with real screenshots, live and source links
- About, working approach, and repository-backed toolkit sections
- Keyboard-friendly mobile navigation and visible focus states
<<<<<<< HEAD
- A motion system built on CSS and the Web Animations API: a timed hero entrance, one IntersectionObserver driving varied scroll reveals (masks, wipes, rows, hairlines, image settles), drawn link underlines, button press feedback and directional icon movement — with no animation library
=======
>>>>>>> origin/main
- Reduced-motion and forced-colours handling
- A Formspree contact form with native HTML validation and an optional JavaScript submission flow
- Local fonts and an optimized AVIF/WebP portrait
- Open Graph metadata, a custom social image, canonical URL, and Person/WebSite structured data
- Static repository tests for links, assets, semantics, metadata, and form markup

The main content remains readable without JavaScript. The navigation and contact form retain non-JavaScript fallbacks.

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | CSS and Tailwind CSS v4 via `@tailwindcss/cli` |
| Behavior | Vanilla JavaScript |
| Typography | Newsreader (headings), IBM Plex Sans and Plex Sans Arabic (everything else); all self-hosted |
| Form | Formspree |
| Hosting | GitHub Pages |
| Tests | Node.js built-in test runner |

No runtime framework, package bundler, analytics, or client-side dependency is required.

## Selected projects

| Project | What it is | Live | Source |
| --- | --- | --- | --- |
| **elKaeron** | An early-stage PC-building toolkit with a working, browser-based fit check and English/Arabic RTL support | [Visit](https://mo7amedxv.github.io/elkaeron/) | [GitHub](https://github.com/mo7amedxv/elkaeron) |
| **Jadwaly** | Arabic RTL storefront for digital resources and courses, with Supabase accounts, orders, and manual approval | [Visit](https://mo7amedxv.github.io/jadwaly/) | [GitHub](https://github.com/mo7amedxv/jadwaly) |

Project descriptions deliberately avoid unverified client results and performance claims. Current limitations are stated where they help explain the work accurately.

## Getting started

Requires a current Node.js release (developed and tested on Node 22).

```sh
git clone https://github.com/mo7amedxv/portfolio.git
cd portfolio
npm ci
npm run build:css
```

Serve the repository with any static server. To reproduce the GitHub Pages path locally:

```sh
mkdir -p /tmp/portfolio-pages
ln -sfn "$PWD" /tmp/portfolio-pages/portfolio
python3 -m http.server 4173 -d /tmp/portfolio-pages
# open http://localhost:4173/portfolio/
```

During development, rebuild CSS automatically:

```sh
npm run watch:css
```

`dist/output.css` is committed because GitHub Pages serves the static files directly. Run `npm run build:css` after changing `src/input.css` or utility classes in `index.html`.

## Tests

```sh
npm test
npm audit
```

The tests check:

- Main landmarks, heading count, and unique IDs
- Internal anchors, `aria-controls`, and label relationships
- Image alt text, intrinsic dimensions, every responsive image file, and no embedded pages
- Referenced local files and font assets
- Current project live/source URLs
- Production metadata and structured data
- Contact endpoint and required fields
<<<<<<< HEAD
- Reduced-motion and forced-colours rules, and the motion media queries
- Case-study facts, detail columns and link markup, decorative labels marked `aria-hidden`
=======
- Reduced-motion and forced-colours rules
>>>>>>> origin/main
- JavaScript syntax

Browser-based visual, interaction, responsive, and axe-core checks are documented in `QA.md`.

## Project structure

```text
portfolio/
├── index.html                 # All page content and project case studies
<<<<<<< HEAD
├── script.js                  # Theme, navigation, scroll reveals, and progressive form enhancement
=======
├── script.js                  # Theme, navigation, and progressive form enhancement
>>>>>>> origin/main
├── src/input.css              # Design tokens, fonts, components, and responsive rules
├── dist/output.css            # Compiled/minified CSS served by the site
├── fonts/
│   ├── Newsreader/             # Editorial display face + OFL licence
│   └── IBM_Plex_Sans/          # Body and interface face, plus Arabic + OFL licence
├── images/                    # projects/ (screenshots), portrait, and social image
├── tests/site.test.mjs        # Dependency-free static checks
<<<<<<< HEAD
├── docs/                      # Motion and copywriting research notes
=======
>>>>>>> origin/main
├── package.json
└── QA.md                      # Browser QA record and remaining limitations
```

## Updating project work

Project copy lives directly in `index.html`. When a project changes:

1. Update its description, status, and current limitations.
2. Retake its screenshots in `images/projects/` if the interface changed (AVIF and WebP, at the widths listed in `srcset`).
3. Check both live and source links.
4. Run `npm test` and rebuild the CSS.
5. Review the page at mobile and desktop widths in both themes.

Keep the distinction between implemented features and planned features intact. A polished screenshot is not a substitute for an accurate project description.

## Deployment

The site is hosted on GitHub Pages at `https://mo7amedxv.github.io/portfolio/`. It uses relative asset paths so it works at the `/portfolio/` project path. No application server or environment variables are needed for the public site.

The contact form uses the existing Formspree endpoint. If that endpoint changes, update `index.html` and the corresponding test. Without JavaScript, the form performs a normal Formspree POST; with JavaScript, it submits asynchronously and shows an inline status.

## Contact

- **Email:** [contact.mohamedhatem@gmail.com](mailto:contact.mohamedhatem@gmail.com)
- **Phone:** [+20 122 112 1083](tel:+201221121083)
- **Location:** Alexandria, Egypt
- **GitHub:** [@mo7amedxv](https://github.com/mo7amedxv)
- **LinkedIn:** [Mohamed Hatem](https://www.linkedin.com/in/mohamed-hatem-webdev/)

## Font licences

Newsreader and IBM Plex are distributed under the SIL Open Font License. Their licence files are kept beside the font files.
