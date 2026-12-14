(() => {
  "use strict";

  const root = document.documentElement;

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
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (document.startViewTransition && !calm) {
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
      toggle.setAttribute("aria-label", "Open navigation");
      if (returnFocus) toggle.focus();
    };

    const open = () => {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close navigation");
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
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setCurrent(entry.target.id);
          });
        },
        { rootMargin: "-24% 0px -64% 0px", threshold: 0 },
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

    form.addEventListener("input", () => {
      if (status.dataset.state === "error") setStatus("");
    });

    form.addEventListener("submit", async (event) => {
      if (!form.checkValidity()) return;

      event.preventDefault();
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
        observer.observe(element);
      });
    });

    // Keyboard users never wait for an animation.
    document.addEventListener("focusin", () => {
      document.getAnimations().forEach((animation) => {
        if (animation.effect?.target?.contains(document.activeElement)) animation.finish();
      });
    });
  }

  initTheme();
  initReveals();
  initNavigation();
  initContactForm();
  initYear();
})();
