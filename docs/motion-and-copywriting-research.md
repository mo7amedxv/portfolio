# Motion and copywriting research

Checked 14 December 2026. Search results and abstracts or excerpts were read, not every paper in full. "Applied" lines are design judgement, not something a study proved about this site.

## First impressions
- [Lindgaard et al., 2006](https://tandfonline.com/doi/abs/10.1080/01449290500330448): ratings of visual appeal were possible after 50 ms.
- [Tuch et al.](https://research.google.com/pubs/archive/38315.pdf): visual complexity and how typical a layout looks affect early ratings.
- Limits: screenshots and appeal ratings only, not trust, hiring or time on site. [Tractinsky et al., 2006](https://www.bgu.ac.il/researcher/noam-tractinsky/publications/349269701/) also found large differences between individuals.
- Applied: kept the quiet, conventional layout; no delayed or staged hero.

## Scanning and copy
- [Morkes and Nielsen, 1997](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/): concise, scannable and objective versions of a site measured better than a promotional one.
- Limits: 1997, small usability studies, informational content, not developer portfolios.
- Applied: kept factual claims and clear subheadings; removed "so far" from one heading and "Honest" from the hero list; no rewrite of copy that was already specific.

## Motion
- [Tversky, Morrison and Betrancourt, 2002](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf): animation often did not beat good static graphics for understanding.
- Limits: about learning from graphics, not interface polish.
- [WCAG 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions) (AAA): non-essential motion from interaction should be possible to turn off.
- [University of Michigan motion guidance](https://design-system.lib.umich.edu/visual-elements/motion): micro-interactions usually take 100 to 500 ms (guidance, not a study).
- [NN/g, animation duration](https://nngroup.com/articles/animation-duration): most UI animation should be 100 to 500 ms, and too long is more common than too short.
- [web.dev, easing](https://web.dev/articles/choosing-the-right-easing): ease-out is a good default for interface motion.
- Portfolio round-ups ([Hostinger](https://www.hostinger.com/in/tutorials/?p=56839), [Webflow](https://webflow.com/blog/web-developer-portfolio-examples)) describe hover effects on projects and selective motion. These are written descriptions; the live sites' motion was not observed, and round-ups are opinion, not evidence.
- Applied: ease-out everywhere; 220 ms hovers. Hero and scroll reveals run 800 to 1100 ms, deliberately **longer than the NN/g range** because the owner wants motion that is clearly seen. Movement differs by content (wipe, rise, side entry, pop) instead of one fade. Elements are visible by default and animate only as they enter the viewport. Reduced motion turns movement off.

**Revision:** the owner found that version too busy. Current motion: a short hero entrance, a 500 ms rise on headings and screenshots only, and small hover feedback. No scroll-linked effects. The longer timings above no longer apply.

## Typography
No new research was done. Newsreader and IBM Plex Sans (plus Plex Arabic) are self-hosted and already work, so they stay. The only change is sentence case for the small labels, a readability and style judgement.

## Not researched
Font pairing and line length, persuasion, cognitive load, perceived performance and mobile touch behaviour were not independently researched.

## Hover revision

- [Hover effects collection](https://camoa.github.io/dev-guides/css/css-craft/hover-effects-collection/) (a developer guide, not research): match the effect to the element, and do not imply that static content is clickable.
- Applied: colour sweep on buttons, drawn underline on links, contained image zoom on project screenshots, small icon movement. Removed hover effects from static lists and every hover shadow. No magnetic or tilt effects: nothing here benefits from a moving target.
- Scroll: masks for headings and images, a short settle for text, a side step for list rows. This replaces the revision above.
