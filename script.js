<<<<<<< HEAD
const themeBtn = document.getElementById("themeToggle");
const root = document.documentElement;
themeBtn.addEventListener("click", (e) => {
  let next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});
const savedItem = localStorage.getItem("theme");
if (savedItem) {
  root.dataset.theme = savedItem;
}
const menuBtn = document.getElementById("navToggle");
const navLinksContainer = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  navLinksContainer.classList.toggle("show");
  menuBtn.classList.toggle("show");
  const isOpen = navLinksContainer.classList.contains("show");
  menuBtn.setAttribute("aria-expanded", isOpen);
});
const navSections = document.querySelectorAll("section[id]");
const navAnchorLinks = document.querySelectorAll("header a[href^='#']");
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");

        navAnchorLinks.forEach((link) => {
          link.classList.remove("active-link");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active-link");
          }
        });
      }
    });
  },
  { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
);
navSections.forEach((section) => navObserver.observe(section));
const sections = document.querySelectorAll(".container");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("hide-up");
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
        if (entry.boundingClientRect.top < 0) {
          entry.target.classList.add("hide-up");
        } else {
          entry.target.classList.remove("hide-up");
        }
      }
    });
  },
  { threshold: 0.1 },
);
const footer = document.querySelector("footer");
if (footer) {
  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchorLinks.forEach((link) =>
            link.classList.remove("active-link"),
          );
        }
      });
    },
    { threshold: 0.5 },
  );
  footerObserver.observe(footer);
}
sections.forEach((section) => {
  observer.observe(section);
});
(function () {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const preview = document.getElementById("project-preview");
  const previewImg = preview.querySelector("img");
  const projects = document.querySelectorAll(".project[data-preview-image]");
  let mouseX = 0,
    mouseY = 0;
  let currentX = 0,
    currentY = 0;
  const ease = 0.15;
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX + 28;
    mouseY = e.clientY - 90;
  });
  function animate() {
    currentX += (mouseX - currentX) * ease;
    currentY += (mouseY - currentY) * ease;
    preview.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
  projects.forEach((project) => {
    project.addEventListener("mouseenter", () => {
      const src = project.dataset.previewImage;
      const alt = project.dataset.previewAlt;

      if (previewImg.getAttribute("src") !== src) {
        previewImg.setAttribute("src", src);
      }

      previewImg.setAttribute("alt", alt);

      preview.classList.add("is-visible");
    });

    project.addEventListener("mouseleave", () => {
      preview.classList.remove("is-visible");
    });
  });
})();
window.onbeforeunload = () => {
  for (const form of document.getElementsByTagName("form")) {
    form.reset();
  }
};
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#contact form");
  const popup = document.getElementById("form-error-popup");
  const popupMessage = document.getElementById("form-error-message");
  let hideTimeout;
  form.setAttribute("novalidate", "");
  function showPopup(message) {
    popupMessage.textContent = message;
    popup.classList.remove("invisible", "opacity-0");
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(function () {
      popup.classList.add("invisible", "opacity-0");
    }, 3000);
  }
  function isValidEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value.trim());
  }
  const focusableFields = Array.from(
    form.querySelectorAll("input, textarea, select"),
  );
  focusableFields.forEach(function (field, index) {
    field.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && field.tagName !== "TEXTAREA") {
        e.preventDefault();
        const next = focusableFields[index + 1];
        if (next) {
          next.focus();
        } else {
          form.requestSubmit();
        }
      }
    });
  });
  form.addEventListener("submit", function (e) {
    const fields = form.querySelectorAll("[required]");
    let firstEmpty = null;
    fields.forEach(function (field) {
      if (!field.value.trim() && !firstEmpty) {
        firstEmpty = field;
      }
    });
    if (firstEmpty) {
      e.preventDefault();
      showPopup("Please fill in all fields before sending.");
      firstEmpty.focus();
      return;
    }
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && !isValidEmail(emailField.value)) {
      e.preventDefault();
      showPopup("Please enter a valid email address.");
      emailField.focus();
      return;
    }
  });
});
document.querySelectorAll(".project-link-text").forEach((el) => {
  el.addEventListener("touchstart", () => el.classList.add("tap-active"), {
    passive: true,
  });
  el.addEventListener("touchend", () => {
    setTimeout(() => el.classList.remove("tap-active"), 300);
  });
});
=======
(() => {
  "use strict";

  const root = document.documentElement;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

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
      if (document.startViewTransition && !calm.matches) {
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
    const mobile = window.matchMedia("(max-width: 860px)");
    const background = [
      document.querySelector(".skip-link"),
      document.getElementById("main-content"),
      document.querySelector("footer"),
    ].filter(Boolean);

    const setOpen = (isOpen) => {
      nav.classList.toggle("is-open", isOpen);
      header.classList.toggle("is-menu-open", isOpen);
      root.classList.toggle("menu-open", isOpen);
      background.forEach((element) => {
        element.inert = isOpen;
      });
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      nav.inert = mobile.matches && !isOpen;
      nav.setAttribute("aria-hidden", String(mobile.matches && !isOpen));
    };

    const close = (returnFocus = false) => {
      setOpen(false);
      if (returnFocus) toggle.focus();
    };

    const open = () => {
      if (!mobile.matches) return;
      setOpen(true);
      nav.querySelector("[data-nav-link]")?.focus({ preventScroll: true });
    };

    setOpen(false);

    toggle.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") === "true") close();
      else open();
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });

    document.addEventListener("keydown", (event) => {
      if (!nav.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        close(true);
        return;
      }

      if (event.key === "Tab") {
        const focusable = [...header.querySelectorAll('a[href], button:not([disabled])')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    mobile.addEventListener("change", () => {
      const focusWasInNav = nav.contains(document.activeElement);
      const focusWasOnToggle = document.activeElement === toggle;
      close();
      if (mobile.matches && focusWasInNav) toggle.focus();
      else if (!mobile.matches && focusWasOnToggle) {
        nav.querySelector("[data-nav-link]")?.focus();
      }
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
      // A zero-height band a third of the way down the viewport: whichever
      // section crosses it is the one being read.
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setCurrent(entry.target.id);
          });
        },
        { rootMargin: "-30% 0px -70% 0px", threshold: 0 },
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

    // Tracks whether the visible message is the success note, so editing the
    // form afterwards clears it. Errors are cleared the same way as before.
    let showingSuccess = false;

    form.addEventListener("input", () => {
      if (status.dataset.state === "error" || showingSuccess) {
        showingSuccess = false;
        setStatus("");
      }
    });

    form.addEventListener("submit", async (event) => {
      if (!form.checkValidity()) return;

      event.preventDefault();
      showingSuccess = false;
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
        showingSuccess = true;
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

  // Content is visible by default. Below-fold elements are held at their
  // animation start frame only after JavaScript successfully prepares a reveal.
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
          const item = queued.get(target);
          if (!item) return;

          const bounds = target.getBoundingClientRect();
          // Jumped past during a fast scroll: clear the paused effect and leave
          // the element in its normal visible state.
          if (!isIntersecting) {
            if (bounds.bottom <= 0 || boundingClientRect.bottom <= 0) {
              observer.unobserve(target);
              queued.delete(target);
              item.animation.cancel();
            }
            return;
          }

          // Ignore stale intersection entries if the visitor has already
          // scrolled away before this callback runs.
          if (
            bounds.bottom <= 0 ||
            bounds.top >= window.innerHeight ||
            bounds.right <= 0 ||
            bounds.left >= window.innerWidth
          ) {
            if (bounds.bottom <= 0) {
              observer.unobserve(target);
              queued.delete(target);
              item.animation.cancel();
            }
            return;
          }

          observer.unobserve(target);
          queued.delete(target);
          if (item.animation.playState !== "finished" && !calm.matches) {
            item.animation.play();
          }
        });
      },
      { rootMargin: "0px", threshold: 0 },
    );

    plan.forEach(([selector, move, start, step, duration]) => {
      const groups = new Map();
      document.querySelectorAll(selector).forEach((element) => {
        if (seen.has(element)) return;
        const bounds = element.getBoundingClientRect();
        // Content already intersecting the viewport should not reveal on load.
        if (
          bounds.bottom > 0 &&
          bounds.top < window.innerHeight &&
          bounds.right > 0 &&
          bounds.left < window.innerWidth
        ) {
          return;
        }
        seen.add(element);

        const group = element.closest("article, section, footer") || document.body;
        const index = groups.get(group) || 0;
        groups.set(group, index + 1);

        const animation = element.animate(moves[move], {
          duration,
          delay: start + Math.min(index * step, 360),
          easing: EASE,
          fill: "backwards",
        });
        animation.pause();
        animation.currentTime = 0;
        queued.set(element, { animation });
        observer.observe(element);
      });
    });

    // finish() throws InvalidStateError for an infinite animation or one with a
    // playback rate of 0. Skip exactly those; any other error still surfaces.
    const finishIfPossible = (animation) => {
      const end = animation.effect?.getComputedTiming().endTime;
      if (end === Infinity || animation.playbackRate === 0 || animation.playState === "finished") {
        return;
      }
      animation.finish();
    };

    const finishQueued = () => {
      queued.forEach(({ animation }, target) => {
        observer.unobserve(target);
        queued.delete(target);
        finishIfPossible(animation);
      });
    };

    // Keyboard users never wait for an animation.
    document.addEventListener("focusin", () => {
      const active = document.activeElement;
      if (!active) return;
      document.getAnimations().forEach((animation) => {
        const target = animation.effect?.target;
        if (target && (target === active || target.contains(active))) {
          if (queued.get(target)?.animation === animation) {
            observer.unobserve(target);
            queued.delete(target);
          }
          finishIfPossible(animation);
        }
      });
    });

    // If the visitor turns motion down while the page is open, settle everything.
    calm.addEventListener?.("change", (event) => {
      if (!event.matches) return;
      finishQueued();
      document.getAnimations().forEach(finishIfPossible);
    });

    window.addEventListener("beforeprint", () => {
      finishQueued();
      document.getAnimations().forEach(finishIfPossible);
    });
  }

  initTheme();
  initReveals();
  initNavigation();
  initContactForm();
  initYear();
})();
>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
