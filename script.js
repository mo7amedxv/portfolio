(() => {
  "use strict";

  const root = document.documentElement;
<<<<<<< HEAD
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
=======
>>>>>>> origin/main

  function initTheme() {
    const button = document.getElementById("theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    if (!button) return;

    const update = (theme) => {
      const isDark = theme === "dark";
      root.dataset.theme = isDark ? "dark" : "light";
      button.setAttribute("aria-pressed", String(isDark));
      if (themeColor) {
        themeColor.setAttribute("content", isDark ? "#141714" : "#f3f0e8");
      }
    };

    update(root.dataset.theme);

    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      // Cross-fade where supported, unless the visitor asked for less motion.
<<<<<<< HEAD
      if (document.startViewTransition && !calm.matches) {
=======
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (document.startViewTransition && !calm) {
>>>>>>> origin/main
        document.startViewTransition(() => update(next));
      } else {
        update(next);
      }
      try {
        localStorage.setItem("theme", next);
      } catch {
        // The theme still works when storage is unavailable.
      }
    });

    systemTheme.addEventListener("change", (event) => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {
        // Follow the system when stored preferences cannot be read.
      }
      update(event.matches ? "dark" : "light");
    });
  }

  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    const header = document.querySelector("[data-header]");
    if (!toggle || !nav || !header) return;

    const close = (returnFocus = false) => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
<<<<<<< HEAD
=======
      toggle.setAttribute("aria-label", "Open navigation");
>>>>>>> origin/main
      if (returnFocus) toggle.focus();
    };

    const open = () => {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
<<<<<<< HEAD
=======
      toggle.setAttribute("aria-label", "Close navigation");
>>>>>>> origin/main
    };

    toggle.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") === "true") close();
      else open();
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });

    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        close(true);
      }
    });

    window.matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
      if (event.matches) close();
    });

    const navLinks = [...nav.querySelectorAll("[data-nav-link]")];
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const setCurrent = (id) => {
      navLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    if ("IntersectionObserver" in window) {
<<<<<<< HEAD
      // A zero-height band a third of the way down the viewport: whichever
      // section crosses it is the one being read.
=======
>>>>>>> origin/main
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setCurrent(entry.target.id);
          });
        },
<<<<<<< HEAD
        { rootMargin: "-30% 0px -70% 0px", threshold: 0 },
=======
        { rootMargin: "-24% 0px -64% 0px", threshold: 0 },
>>>>>>> origin/main
      );
      sections.forEach((section) => observer.observe(section));
      // The hero has no nav link; observing it clears the current state at the top.
      const hero = document.getElementById("top");
      if (hero) observer.observe(hero);
    }
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const button = form?.querySelector("[data-submit-button]");
    const label = form?.querySelector("[data-submit-label]");
    if (!form || !status || !button || !label || !window.fetch) return;

    const setStatus = (message, state = "") => {
      status.textContent = message;
      if (state) status.dataset.state = state;
      else delete status.dataset.state;
    };

<<<<<<< HEAD
    // Tracks whether the visible message is the success note, so editing the
    // form afterwards clears it. Errors are cleared the same way as before.
    let showingSuccess = false;

    form.addEventListener("input", () => {
      if (status.dataset.state === "error" || showingSuccess) {
        showingSuccess = false;
        setStatus("");
      }
=======
    form.addEventListener("input", () => {
      if (status.dataset.state === "error") setStatus("");
>>>>>>> origin/main
    });

    form.addEventListener("submit", async (event) => {
      if (!form.checkValidity()) return;

      event.preventDefault();
<<<<<<< HEAD
      showingSuccess = false;
=======
>>>>>>> origin/main
      button.disabled = true;
      label.textContent = "Sending…";
      setStatus("Sending your message…");

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
          // Without a limit a stalled network leaves the button disabled.
          signal: AbortSignal.timeout?.(15000),
        });

        if (!response.ok) throw new Error("The form service rejected the message.");

        form.reset();
        setStatus("Thanks, your message was sent.");
<<<<<<< HEAD
        showingSuccess = true;
=======
>>>>>>> origin/main
      } catch {
        setStatus(
          "That didn’t send. Your text is still here, so try again or email contact.mohamedhatem@gmail.com.",
          "error",
        );
      } finally {
        button.disabled = false;
        label.textContent = "Send message";
      }
    });
  }

  function initYear() {
    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

<<<<<<< HEAD
  // Content is visible by default. Each element is animated only at the moment
  // it scrolls into view, so a script failure can never leave anything hidden.
  function initReveals() {
    if (calm.matches || !("IntersectionObserver" in window) || !Element.prototype.animate) {
      return;
    }

    const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
    // One visual language, different verbs: headings are unmasked, text
    // settles, list rows step in from the margin, pictures are uncovered.
    const moves = {
      mask: [
        { clipPath: "inset(0 0 100% 0)", translate: "0 0.42em" },
        { clipPath: "inset(-25% -5% -35% -5%)", translate: "0 0" },
      ],
      settle: [
        { opacity: 0, translate: "0 20px" },
        { opacity: 1, translate: "0 0" },
      ],
      lift: [
        { opacity: 0, translate: "0 30px" },
        { opacity: 1, translate: "0 0" },
      ],
      row: [
        { opacity: 0, translate: "-22px 0" },
        { opacity: 1, translate: "0 0" },
      ],
      chip: [
        { opacity: 0, translate: "0 8px" },
        { opacity: 1, translate: "0 0" },
      ],
      wipe: [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      image: [{ scale: 1.07 }, { scale: 1 }],
      rule: [{ scale: "0 1" }, { scale: "1 1" }],
      fade: [{ opacity: 0 }, { opacity: 1 }],
    };

    // [selector, movement, start delay, step between grouped elements, duration] in ms
    const plan = [
      [".section-index", "row", 0, 0, 480],
      [".section-heading h2", "mask", 80, 0, 860],
      [".section-heading > div > p", "settle", 220, 0, 620],
      [".section-heading__rule", "rule", 160, 0, 960],

      [".case-study__number", "row", 0, 0, 480],
      [".case-study__header h3", "mask", 80, 0, 900],
      [".case-study__tagline", "settle", 220, 0, 620],
      [".case-study__facts li", "row", 340, 70, 520],
      [".shots .shot--wide", "wipe", 0, 0, 900],
      [".shots .shot--wide img", "image", 0, 0, 1300],
      [".shot--phone", "lift", 200, 0, 760],
      [".case-study__lead", "settle", 0, 0, 640],
      [".case-study__detail", "settle", 0, 90, 620],
      [".case-study__extra", "wipe", 0, 0, 900],
      [".case-study__extra img", "image", 0, 0, 1300],
      [".tech-list li", "chip", 0, 30, 380],
      [".project-links .button", "settle", 60, 70, 520],
      [".case-study__footnote", "settle", 0, 0, 560],
      [".repository-note", "settle", 0, 0, 620],

      [".portrait", "wipe", 0, 0, 900],
      [".portrait img", "image", 0, 0, 1300],
      [".about__copy > p", "settle", 0, 70, 620],
      [".about__facts li", "row", 0, 70, 500],

      [".principles li", "row", 0, 80, 540],
      [".toolkit", "settle", 0, 0, 640],
      [".toolkit dl > div", "row", 0, 60, 500],

      [".contact-form .field", "settle", 0, 70, 560],
      [".contact-form__bottom", "settle", 120, 0, 560],
      [".contact-direct > .eyebrow", "row", 0, 0, 480],
      [".contact-direct > p:not(.eyebrow)", "settle", 60, 0, 560],
      [".contact-direct li", "row", 120, 60, 500],
      [".social-links", "settle", 0, 0, 520],

      [".site-footer__note", "mask", 0, 0, 800],
      [".site-footer nav a", "settle", 0, 45, 480],
      [".site-footer__legal", "fade", 120, 0, 620],
    ];

    const seen = new WeakSet();
    const queued = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
          // Jumped past during a fast scroll: stop watching and leave it alone.
          if (!isIntersecting) {
            if (boundingClientRect.bottom <= 0) observer.unobserve(target);
            return;
          }
          observer.unobserve(target);
          const item = queued.get(target);
          if (item) target.animate(item.frames, item.options);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    plan.forEach(([selector, move, start, step, duration]) => {
      const groups = new Map();
      document.querySelectorAll(selector).forEach((element) => {
        if (seen.has(element)) return;
        // Above the viewport, or already in view at load: leave it as it is.
        if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
        seen.add(element);

        // Related elements share a stagger; each section restarts its own count.
        const group = element.closest("article, section, footer") || document.body;
        const index = groups.get(group) || 0;
        groups.set(group, index + 1);

        queued.set(element, {
          frames: moves[move],
          options: {
            duration,
            delay: start + Math.min(index * step, 360),
            easing: EASE,
            fill: "backwards",
          },
        });
=======
  // Content is visible by default. An element is animated only at the moment it
  // scrolls into view, so a script failure can never leave anything hidden.
  function initReveals() {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const full = "inset(-20% -5% -30% -5%)";
    // One visual language: headings and pictures are unmasked, text settles,
    // list rows slide a short way in reading order.
    const moves = {
      mask: [{ clipPath: "inset(0 0 100% 0)", translate: "0 0.4em" }, { clipPath: full, translate: "0 0" }],
      across: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      up: [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      zoom: [{ scale: 1.08 }, { scale: 1 }],
      settle: [{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }],
      row: [{ opacity: 0, translate: "-18px 0" }, { opacity: 1, translate: "0 0" }],
    };
    // [selector, movement, start delay, step between siblings, duration] in ms
    const plan = [
      [".section-index, .case-study__number", "row", 0, 0, 500],
      [".section-heading h2, .case-study__header h3, .site-footer__note", "mask", 80, 0, 760],
      [".section-heading > div > p, .case-study__tagline", "settle", 200, 0, 560],
      [".shot--wide", "across", 0, 0, 900],
      [".shot--wide img", "zoom", 0, 0, 1100],
      [".shot--phone", "up", 180, 0, 800],
      [".portrait", "up", 0, 0, 900],
      [".portrait img", "zoom", 0, 0, 1100],
      [".case-study__lead, .about__copy > p", "settle", 0, 60, 600],
      [".case-study__detail", "settle", 0, 100, 600],
      [".tech-list li", "settle", 0, 35, 420],
      [".principles li, .about__facts li, .toolkit dl > div, .contact-direct li", "row", 0, 70, 520],
      [".toolkit h3, .contact-form .field, .contact-form__bottom", "settle", 0, 60, 560],
    ];
    const settings = new Map();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, boundingClientRect, target }) => {
        // Jumped past during a fast scroll: leave it alone and stop watching.
        if (!isIntersecting) {
          if (boundingClientRect.bottom < 0) observer.unobserve(target);
          return;
        }
        observer.unobserve(target);
        // Already well inside the screen: hiding it now would look like a flicker.
        if (boundingClientRect.top < window.innerHeight * 0.6) return;
        settings.get(target).forEach(([move, delay, duration]) => {
          target.animate(moves[move], {
            duration,
            delay,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          });
        });
      });
    });

    plan.forEach(([selector, move, start, step, duration]) => {
      document.querySelectorAll(selector).forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        const index = [...element.parentElement.children].indexOf(element);
        settings.set(element, [[move, start + Math.min(index * step, 350), duration]]);
>>>>>>> origin/main
        observer.observe(element);
      });
    });

<<<<<<< HEAD
    // finish() throws InvalidStateError for an infinite animation or one with a
    // playback rate of 0. Skip exactly those; any other error still surfaces.
    const finishIfPossible = (animation) => {
      const end = animation.effect?.getComputedTiming().endTime;
      if (end === Infinity || animation.playbackRate === 0) return;
      animation.finish();
    };

    // Keyboard users never wait for an animation.
    document.addEventListener("focusin", () => {
      const active = document.activeElement;
      if (!active) return;
      document.getAnimations().forEach((animation) => {
        const target = animation.effect?.target;
        if (target && (target === active || target.contains(active))) finishIfPossible(animation);
      });
    });

    // If the visitor turns motion down while the page is open, settle everything.
    calm.addEventListener?.("change", (event) => {
      if (!event.matches) return;
      document.getAnimations().forEach(finishIfPossible);
    });
=======
    // Keyboard users never wait for an animation.
    document.addEventListener("focusin", () => {
      document.getAnimations().forEach((animation) => {
        if (animation.effect?.target?.contains(document.activeElement)) animation.finish();
      });
    });
>>>>>>> origin/main
  }

  initTheme();
  initReveals();
  initNavigation();
  initContactForm();
  initYear();
})();
