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
function closeMenu() {
  navLinksContainer.classList.remove("show");
  menuBtn.classList.remove("show");
  menuBtn.setAttribute("aria-expanded", "false");
}
navLinksContainer.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !menuBtn.classList.contains("show")) return;
  closeMenu();
  menuBtn.focus();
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
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    });
  },
  { rootMargin: "0px 0px -8% 0px" },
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
  if (!projects.length) return;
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
  async function sendMessage() {
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById("form-status");
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(response.status);
      form.reset();
      status.textContent = "Message sent. I'll usually reply within a day or two.";
    } catch {
      status.textContent =
        "I couldn't confirm that your message was sent. Please try again, or email contact.mohamedhatem@gmail.com.";
    } finally {
      button.disabled = false;
      status.classList.replace("text-ink-faint", "text-ink");
    }
  }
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

    e.preventDefault();
    sendMessage();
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

// Hover effects that need the cursor position. Mouse and trackpad only.
(function () {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Hybrid laptops can also be touched, so ignore touch pointers.
  function onPointer(element, type, handler) {
    element.addEventListener(type, (e) => {
      if (e.pointerType !== "touch") handler(e);
    });
  }

  // Fill starts where the cursor enters and drains towards where it leaves
  document.querySelectorAll(".btn-fill").forEach((button) => {
    function setOrigin(e) {
      const box = button.getBoundingClientRect();
      button.style.setProperty("--x", `${e.clientX - box.left}px`);
      button.style.setProperty("--y", `${e.clientY - box.top}px`);
    }
    onPointer(button, "pointerenter", setOrigin);
    onPointer(button, "pointerleave", setOrigin);
  });

})();
