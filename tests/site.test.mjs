import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "src/input.css"), "utf8");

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

test("desktop navigation hover is slower and has no underline", () => {
  const nav = html.match(/<nav\b[^>]*id="navLinks"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, "Missing main navigation");
  const links = [...nav.matchAll(/<a\b[^>]*href="#[^"]+"[^>]*>/g)].map((match) => match[0]);
  assert.equal(links.length, 5);
  links.forEach((link) => {
    assert.match(link, /md:duration-500/);
    assert.doesNotMatch(link, /\bafter:/);
  });
  assert.match(css, /transition: translate 0\.6s var\(--ease\)/);
});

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
