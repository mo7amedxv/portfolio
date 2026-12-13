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
      update(next);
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

  function initLivePreviews() {
    document.querySelectorAll("[data-live-preview]").forEach((preview) => {
      const frame = preview.querySelector("[data-project-frame]");
      const activation = preview.querySelector("[data-preview-activation]");
      const activate = preview.querySelector("[data-preview-activate]");
      const release = preview.querySelector("[data-preview-release]");
      if (!frame || !activation || !activate || !release) return;

      const setActive = (active) => {
        preview.classList.toggle("is-active", active);
        activation.hidden = active;
        release.hidden = !active;
        frame.tabIndex = active ? 0 : -1;

        if (active) frame.focus({ preventScroll: true });
        else activate.focus({ preventScroll: true });
      };

      // Without JavaScript there is no shield, so the iframe remains directly usable.
      frame.tabIndex = -1;
      activation.hidden = false;
      activate.addEventListener("click", () => setActive(true));
      release.addEventListener("click", () => setActive(false));
    });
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
        });

        if (!response.ok) throw new Error("The form service rejected the message.");

        form.reset();
        setStatus("Thanks—your message has been sent.");
      } catch {
        setStatus(
          "The form couldn’t send just now. Please use the direct email address instead.",
          "error",
        );
      } finally {
        button.disabled = false;
        label.textContent = "Send the brief";
      }
    });
  }

  function initYear() {
    const year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initNavigation();
  initLivePreviews();
  initContactForm();
  initYear();
})();
