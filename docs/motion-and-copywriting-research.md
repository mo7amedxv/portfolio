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

## Premium interaction pass, 15 December 2026

Read this round: the live sites of Rauno Freiberg, Emil Kowalski, Paco Coursey, Brittany Chiang and basement.studio, plus Kowalski's [7 practical animation tips](https://emilkowal.ski/ui/7-practical-animation-tips) and [clip-path notes](https://emilkowal.ski/ui/the-magic-of-clip-path), [kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles) and [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better). These are practitioner notes and examples, not studies.

What was taken:
- Press feedback: scale about 0.96–0.98 on `:active`; never animate in from `scale(0)`; keep press transitions short.
- Frequency decides duration: hover and press are used all day, so they stay small and under about 200 ms; scroll reveals happen once per view and can run longer.
- Images open with a `clip-path` inset plus a slight image scale, not with layout properties.
- Underlines: `::after` with `scaleX`, 150–300 ms, paired with `:focus-visible`; never colour alone.
- One shared ease-out curve; no `transition: all`; stagger only elements that arrive together.

Applied: a timed CSS entrance for the hero (label, masked headline lines, intro, buttons, rail); one IntersectionObserver and WAAPI for scroll reveals with a different movement per content type — mask for headings, wipe for frames, image scale inside a wipe, row from the side for list items, chip, hairline draw, settle, fade. Elements already on screen at load are never hidden; anything scrolled past unseen is skipped; focus finishes a reveal early. Every hover is colour, border, underline, transform, scale or clip-path; no shadow, filter or glow. The theme switch uses a view transition where the browser supports it. Reduced motion turns all of it off.

Not researched this round: perceived performance of view transitions, touch-specific hover alternatives beyond hiding hover styles, Safari's animation behaviour. No claim is made that any of these choices raised a measured outcome.
<<<<<<< HEAD
=======

### Current reveal timings (recorded 15 December 2026)

Read from `script.js`, not newly researched. Scroll reveals run 380 to 1300 ms (most are 480 to 900 ms; screenshot scale-ins are the longest at 1300 ms), plus a stagger delay of up to 360 ms between grouped elements. That is **longer than the 100 to 500 ms range** from NN/g and the University of Michigan guidance above, and covers many more elements than the earlier "headings and screenshots only" version the owner found too busy. The reasoning is the one already given: each reveal plays once per view, not on every interaction. No source here shows these timings improve any outcome. If the page feels busy again, shorten the durations in the `plan` table in `script.js` before removing effects.
>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
