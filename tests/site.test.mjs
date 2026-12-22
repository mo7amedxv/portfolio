import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
<<<<<<< HEAD
=======
import vm from "node:vm";
>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda

const root = resolve(import.meta.dirname, "..");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "src/input.css"), "utf8");
<<<<<<< HEAD
=======
const script = readFileSync(resolve(root, "script.js"), "utf8");
>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda

const attributes = (tag, name) => {
  const pattern = new RegExp(`\\b${name}="([^"]*)"`, "g");
  return [...tag.matchAll(pattern)].map((match) => match[1]);
};

const ids = attributes(html, "id");

test("the document has one main landmark and one h1", () => {
  assert.equal((html.match(/<main\b/g) || []).length, 1);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<html lang="en"/);
  assert.match(html, /class="skip-link" href="#main-content"/);
});

test("all IDs are unique", () => {
  assert.equal(new Set(ids).size, ids.length);
});

test("all internal fragment links resolve", () => {
  const fragments = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(fragments.length > 0);
  fragments.forEach((fragment) => assert.ok(ids.includes(fragment), `Missing #${fragment}`));
});

test("all aria-controls relationships resolve", () => {
  const controls = attributes(html, "aria-controls");
  assert.ok(controls.length > 0);
  controls.forEach((id) => assert.ok(ids.includes(id), `Missing controlled element #${id}`));
});

<<<<<<< HEAD
=======
test("the back-to-top link uses an aria-hidden upward SVG icon", () => {
  const link = html.match(/<a href="#top">[\s\S]*?<\/a>/)?.[0];
  assert.ok(link);
  assert.match(html, /<symbol id="icon-arrow-up" viewBox="0 0 24 24">/);
  assert.match(link, /<svg class="icon icon--back-to-top" aria-hidden="true">\s*<use href="#icon-arrow-up"><\/use>\s*<\/svg>/);
  assert.doesNotMatch(link, /<span/);
  assert.match(css, /\.site-footer a\[href="#top"\]:hover \.icon--back-to-top/);
  assert.match(css, /\.site-footer a\[href="#top"\]:focus-visible \.icon--back-to-top/);
});

>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
test("all explicit form labels point at existing fields", () => {
  const labels = attributes(html, "for");
  assert.ok(labels.length >= 4);
  labels.forEach((id) => assert.ok(ids.includes(id), `Missing form field #${id}`));
});

test("every image has alt text and intrinsic dimensions", () => {
  const images = html.match(/<img\b[\s\S]*?>/g) || [];
  assert.ok(images.length >= 1);
  images.forEach((image) => {
    assert.match(image, /\balt="[^"]+"/);
    assert.match(image, /\bwidth="\d+"/);
    assert.match(image, /\bheight="\d+"/);
  });
});

test("referenced local HTML assets exist", () => {
  const urls = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((url) => !/^(?:https?:|mailto:|tel:|data:|#)/.test(url));
  urls.forEach((url) => {
    const path = url.split(/[?#]/)[0];
    assert.ok(existsSync(resolve(root, path)), `Missing local asset: ${path}`);
  });
});

test("referenced source-font assets exist", () => {
  const urls = [...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((match) => match[1]);
  urls.forEach((url) => {
    assert.ok(existsSync(resolve(root, "src", url)), `Missing source asset: ${url}`);
  });
});

test("project links use the current live sites and repositories", () => {
  const required = [
    "https://mo7amedxv.github.io/elkaeron/",
    "https://github.com/mo7amedxv/elkaeron",
    "https://mo7amedxv.github.io/jadwaly/",
    "https://github.com/mo7amedxv/jadwaly",
  ];
  required.forEach((url) => assert.ok(html.includes(`href="${url}"`), `Missing ${url}`));
  assert.ok(!html.includes("jadwaly-shaima"));
  assert.ok(!/study[ -]tracker/i.test(html));
});

test("both case studies use local screenshots and no embedded pages", () => {
  assert.equal((html.match(/<article class="case-study"/g) || []).length, 2);
  assert.doesNotMatch(html, /<(?:iframe|embed|object|frame)\b/i);
  // Each case study: a linked wide shot, a phone shot and a wider detail shot.
  assert.equal((html.match(/<figure class="shot /g) || []).length, 6);
  assert.equal((html.match(/<figure class="shot shot--wide/g) || []).length, 4);
});

test("each case study has facts, detail blocks and clear project buttons", () => {
  assert.equal((html.match(/class="case-study__facts"/g) || []).length, 2);
  assert.equal((html.match(/class="case-study__detail"/g) || []).length, 6);
  assert.equal((html.match(/class="project-links"/g) || []).length, 2);
  assert.equal((html.match(/class="button button--primary button--compact"/g) || []).length, 2);
  assert.equal((html.match(/class="button button--secondary button--compact"/g) || []).length, 2);
});

test("decorative rules and numbers are hidden from assistive tech", () => {
  const rules = html.match(/<span class="section-heading__rule"[^>]*>/g) || [];
  assert.equal(rules.length, 4);
  rules.forEach((tag) => assert.match(tag, /aria-hidden="true"/));
  const numbers = html.match(/<span class="principles__num"[^>]*>/g) || [];
  assert.equal(numbers.length, 4);
  numbers.forEach((tag) => assert.match(tag, /aria-hidden="true"/));
});

test("the motion layer keeps movement behind pointer and reduced-motion queries", () => {
  assert.ok(css.includes("@media (hover: hover) and (prefers-reduced-motion: no-preference)"));
  assert.ok(css.includes("@media (prefers-reduced-motion: no-preference)"));
  assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"));
});

<<<<<<< HEAD
=======
test("the footer email link uses one underline that strengthens on hover and focus", () => {
  const linkRule = css.match(/\.site-footer__note a\s*\{([^}]+)\}/)?.[1];
  assert.ok(linkRule);
  assert.match(linkRule, /text-decoration-line:\s*underline/);
  assert.doesNotMatch(linkRule, /background-image/);
  assert.match(css, /\.site-footer__note a:hover\s*\{[^}]*text-decoration-color:\s*currentColor/s);
  assert.match(css, /\.site-footer__note a:focus-visible\s*\{[^}]*text-decoration-color:\s*currentColor/s);
});

>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
test("every responsive image candidate exists", () => {
  const candidates = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap((match) =>
    match[1].split(",").map((entry) => entry.trim().split(/\s+/)[0]),
  );
  assert.ok(candidates.length >= 16);
  candidates.forEach((path) => assert.ok(existsSync(resolve(root, path)), `Missing image: ${path}`));
});

test("metadata and structured data use the production address", () => {
  const production = "https://mo7amedxv.github.io/portfolio/";
  assert.ok(html.includes(`rel="canonical" href="${production}"`));
  assert.ok(html.includes(`property="og:url" content="${production}"`));
  assert.ok(html.includes('"@type": "Person"'));
  assert.ok(html.includes('"name": "Mohamed Hatem"'));
  assert.ok(html.includes("images/og-image.jpg"));
});

test("the contact form retains its working endpoint and required fields", () => {
  assert.ok(html.includes('action="https://formspree.io/f/maqrgpwe"'));
  assert.ok(html.includes('method="POST"'));
  ["name", "email", "message"].forEach((name) => {
    const field = html.match(new RegExp(`<(?:input|textarea)[^>]*name="${name}"[^>]*>`, "s"))?.[0];
    assert.ok(field, `Missing ${name} field`);
    assert.match(field, /\brequired\b/);
  });
});

test("the CSS includes reduced-motion and forced-colours handling", () => {
  assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"));
  assert.ok(css.includes("@media (forced-colors: active)"));
});

<<<<<<< HEAD
=======
test("text selection is disabled only for interactive and decorative UI", () => {
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, , body]) =>
    /(?:^|;)\s*user-select:\s*none\s*;/.test(body),
  );
  const selectors = rules.flatMap(([, selector]) =>
    selector.split(",").map((item) => item.trim()),
  );

  assert.deepEqual(selectors.sort(), [
    ".availability > span",
    ".brand__mark",
    ".button",
    ".icon",
    ".icon-button",
    ".shot__badge",
    ".site-footer nav a",
    ".site-nav a",
  ]);
  rules.forEach(([, , body]) => {
    assert.match(body, /-webkit-user-select:\s*none/);
    assert.match(body, /user-select:\s*none/);
  });
});

test("meaningful text links remain selectable instead of dragging the link", () => {
  const brand = html.match(/<a class="brand"[^>]*>/)?.[0];
  assert.match(brand || "", /draggable="false"/);
  assert.equal((html.match(/<a class="text-link"[^>]*draggable="false"/g) || []).length, 2);
  assert.equal((html.match(/<a href="mailto:[^"]+" draggable="false">/g) || []).length, 2);
  assert.match(html, /<a href="tel:[^"]+" draggable="false">/);

  const socialLinks = html.match(/<div class="social-links">([\s\S]*?)<\/div>/)?.[1] || "";
  assert.equal((socialLinks.match(/<a\b[^>]*draggable="false"/g) || []).length, 2);
});

>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
test("the copy avoids the generic phrases excluded by the brief", () => {
  const phrases = [
    "passionate developer",
    "turning ideas into reality",
    "crafting digital experiences",
    "pixel-perfect solutions",
    "innovative solutions",
  ];
  phrases.forEach((phrase) => assert.ok(!html.toLowerCase().includes(phrase)));
});

test("the JavaScript parses cleanly", () => {
  const result = spawnSync(process.execPath, ["--check", resolve(root, "script.js")], {
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
});
<<<<<<< HEAD
=======

function createRevealHarness(initialBounds, { reducedMotion = false } = {}) {
  const observers = [];
  const documentListeners = {};
  const windowListeners = {};
  let bounds = initialBounds;

  class TestElement {
    constructor() {
      this.animations = [];
    }

    getBoundingClientRect() {
      return bounds;
    }

    closest() {
      return this;
    }

    animate(frames, options) {
      const animation = {
        effect: {
          target: this,
          getComputedTiming: () => ({ endTime: options.delay + options.duration }),
        },
        playbackRate: 1,
        playState: "running",
        pauseCalls: 0,
        playCalls: 0,
        cancelCalls: 0,
        finishCalls: 0,
        pause() {
          this.pauseCalls += 1;
          this.playState = "paused";
        },
        play() {
          this.playCalls += 1;
          if (this.playState !== "finished") this.playState = "running";
        },
        cancel() {
          this.cancelCalls += 1;
          this.playState = "idle";
        },
        finish() {
          this.finishCalls += 1;
          this.playState = "finished";
        },
      };
      this.animations.push({ frames, options, animation });
      return animation;
    }

    contains(element) {
      return element === this;
    }
  }

  class TestIntersectionObserver {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.targets = new Set();
      observers.push(this);
    }

    observe(element) {
      this.targets.add(element);
    }

    unobserve(element) {
      this.targets.delete(element);
    }

    deliver(element, isIntersecting = true, entryBounds = bounds) {
      if (!this.targets.has(element)) return;
      this.callback([
        {
          target: element,
          isIntersecting,
          boundingClientRect: entryBounds,
        },
      ]);
    }
  }

  const mediaListeners = {};
  const motionPreference = {
    matches: reducedMotion,
    addEventListener: (type, listener) => {
      mediaListeners[type] = listener;
    },
  };
  const target = new TestElement();
  const document = {
    documentElement: { dataset: {} },
    activeElement: null,
    addEventListener: (type, listener) => {
      documentListeners[type] = listener;
    },
    getAnimations: () => target.animations.map(({ animation }) => animation),
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: (selector) => (selector === ".section-index" ? [target] : []),
  };
  const window = {
    innerHeight: 1000,
    innerWidth: 1200,
    addEventListener: (type, listener) => {
      windowListeners[type] = listener;
    },
    matchMedia: (query) =>
      query === "(prefers-reduced-motion: reduce)"
        ? motionPreference
        : { matches: false, addEventListener() {} },
    IntersectionObserver: TestIntersectionObserver,
  };

  vm.runInNewContext(script, {
    Element: TestElement,
    IntersectionObserver: TestIntersectionObserver,
    document,
    window,
  });

  return {
    target,
    observer: observers[0],
    document,
    documentListeners,
    mediaListeners,
    setBounds: (nextBounds) => {
      bounds = nextBounds;
    },
    windowListeners,
  };
}

test("scroll reveals skip content already visible near the viewport bottom", () => {
  const { target, observer } = createRevealHarness({
    top: 950,
    bottom: 1010,
    left: 10,
    right: 110,
  });

  assert.equal(observer.targets.has(target), false);
  assert.equal(target.animations.length, 0);
});

test("below-fold reveals are hidden before entry and play only once", () => {
  const { target, observer, setBounds } = createRevealHarness({
    top: 1001,
    bottom: 1051,
    left: 10,
    right: 110,
  });

  assert.equal(observer.options.rootMargin, "0px");
  assert.equal(observer.targets.has(target), true);
  assert.equal(target.animations.length, 1);
  const { animation } = target.animations[0];
  assert.equal(animation.playState, "paused");
  assert.equal(animation.pauseCalls, 1);

  const enteredBounds = { top: 900, bottom: 950, left: 10, right: 110 };
  setBounds(enteredBounds);
  observer.deliver(target, true, enteredBounds);
  observer.deliver(target);

  assert.equal(animation.playCalls, 1);
  assert.equal(observer.targets.has(target), false);
});

test("below-fold reveals are cancelled when a fast scroll passes them", () => {
  const { target, observer, setBounds } = createRevealHarness({
    top: 1001,
    bottom: 1051,
    left: 10,
    right: 110,
  });
  const { animation } = target.animations[0];
  const passedBounds = { top: -51, bottom: -1, left: 10, right: 110 };
  setBounds(passedBounds);

  observer.deliver(target, false, passedBounds);

  assert.equal(animation.cancelCalls, 1);
  assert.equal(animation.playCalls, 0);
  assert.equal(observer.targets.has(target), false);
});

test("focus settles a queued reveal without allowing it to replay", () => {
  const { target, observer, document, documentListeners } = createRevealHarness({
    top: 1001,
    bottom: 1051,
    left: 10,
    right: 110,
  });
  const { animation } = target.animations[0];
  document.activeElement = target;

  documentListeners.focusin();
  observer.deliver(target);

  assert.equal(animation.finishCalls, 1);
  assert.equal(animation.playCalls, 0);
  assert.equal(observer.targets.has(target), false);
});

test("reduced motion settles queued reveals without allowing them to replay", () => {
  const { target, observer, mediaListeners } = createRevealHarness(
    { top: 1001, bottom: 1051, left: 10, right: 110 },
  );
  const { animation } = target.animations[0];

  mediaListeners.change({ matches: true });
  observer.deliver(target);

  assert.equal(animation.finishCalls, 1);
  assert.equal(animation.playCalls, 0);
  assert.equal(observer.targets.has(target), false);
});

test("printing settles queued reveals without allowing them to replay", () => {
  const { target, observer, windowListeners } = createRevealHarness({
    top: 1001,
    bottom: 1051,
    left: 10,
    right: 110,
  });
  const { animation } = target.animations[0];

  windowListeners.beforeprint();
  observer.deliver(target);

  assert.equal(animation.finishCalls, 1);
  assert.equal(animation.playCalls, 0);
  assert.equal(observer.targets.has(target), false);
});
>>>>>>> 13f220a42f98e8ef4d702b7898fd60bcf7934cda
