import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("service chapter clips decorative kanji before it can widen the page", () => {
  assert.match(read("src/styles.css"), /\.service-chapter\s*\{[^}]*overflow:\s*hidden/s);
});

test("industry mega menu stacks groups inside independent columns", () => {
  const megaNav = read("src/components/layout/MegaNav.tsx");
  assert.match(megaNav, /industryColumns\.map/);
  assert.match(megaNav, /space-y-8/);
  assert.doesNotMatch(megaNav, /industryGroups\.map\(\(g\) =>/);
});

test("homepage media stays out of the server-rendered HTML payload", () => {
  const media = read("src/lib/media.ts");
  assert.doesNotMatch(media, /\?inline/);
});

test("homepage keeps the positioning copy and both cover choices in the hero", () => {
  const home = read("src/components/home/HomePage.tsx");
  assert.match(home, /SEO and web development for studios/);
  assert.match(home, /Bright Forge SEO studio/);
  assert.match(home, /href=\{site.parentUrl\}/);
  assert.match(home, /cinema && <Scene/);
  assert.match(home, /aria-pressed=\{!cinema\}/);
  assert.match(home, /aria-pressed=\{cinema\}/);
});

test("the cinematic cover has contrast and keeps the copy on the right at desktop widths", () => {
  const css = read("src/components/home/home.css");
  assert.match(css, /\.cinematic \.hero-copy\s*\{\s*margin-left: auto/);
  assert.match(css, /\.scene:after\s*\{[^}]*linear-gradient\(\s*270deg/);
  assert.match(css, /\.hero\.cinematic\s*\{\s*color: var\(--paper\)/);
});

test("review and industry links keep their label width and can wrap as a pair", () => {
  const home = read("src/components/home/HomePage.tsx");
  const css = read("src/components/home/home.css");
  assert.match(home, /className="sh-action sh-primary" to="\/contact"/);
  assert.match(home, /href="#industries" className="sh-action sh-secondary"/);
  assert.match(
    css,
    /\.dojo-home \.sh-action\s*\{[^}]*min-inline-size: max-content;[^}]*border-radius: 0;/,
  );
  assert.match(css, /\.dojo-home \.sh-actions\s*\{[^}]*flex-wrap: wrap/);
  assert.match(css, /\.hero-copy \.sh-actions\s*\{[^}]*grid-template-columns: 1fr;/);
});

test("industry examples cover every sector and always show the problem alongside the solution", async () => {
  await import("./ts-hooks.mjs");
  const { sectorExamples } = await import("../src/components/home/sector-examples.ts");
  const { industries } = await import("../src/lib/site-data.ts");
  assert.deepEqual(sectorExamples.map((s) => s.slug).sort(), industries.map((s) => s.slug).sort());
  for (const s of sectorExamples) assert.ok(s.query && s.solution && s.problem);
  const home = read("src/components/home/HomePage.tsx");
  assert.match(home, /sector\.query[\s\S]*sector\.problem[\s\S]*sector\.solution/);
});

test("homepage close includes the review link and next steps on the illustrated paper background", () => {
  const home = read("src/components/home/HomePage.tsx");
  assert.match(home, /function CloseBlock\(\)[\s\S]*?<ReviewLink[\s\S]*?nextSteps\.map/);
  assert.match(read("src/components/home/home.css"), /\.end:before\s*\{[^}]*kanji-splash\.jpg/);
});

test("critical homepage artwork is prioritised and the video file is kept", () => {
  const homeRoute = read("src/routes/index.tsx");
  const home = read("src/components/home/HomePage.tsx");
  assert.match(homeRoute, /rel: "preload"[\s\S]*as: "image"[\s\S]*fetchPriority: "high"/);
  assert.match(home, /heroVideo/);
  assert.match(home, /video\.play\(\)/);
});

test("header serves lossless responsive logo artwork", () => {
  const nav = read("src/components/layout/MegaNav.tsx");
  assert.match(nav, /logo-lockup-290\.webp 290w/);
  assert.match(nav, /logo-lockup-580\.webp 580w/);
  assert.match(nav, /logo-lockup-870\.webp 870w/);
  assert.match(nav, /src="\/logo-lockup\.png"/);
});

test("homepage HTML is eligible for Netlify durable edge caching", () => {
  const middleware = read("server/middleware/grok-pwa.ts");
  assert.match(middleware, /path === "\/"/);
  assert.match(middleware, /Netlify-CDN-Cache-Control/);
  assert.match(middleware, /durable/);
});

test("exact site fonts use Google variable-weight ranges without duplicated weight CSS", () => {
  const root = read("src/routes/__root.tsx");
  const styles = read("src/styles.css");
  assert.doesNotMatch(styles, /site-fonts\.css/);
  assert.match(root, /IBM\+Plex\+Mono:wght@400\.\.500/);
  assert.match(root, /Noto\+Sans\+JP:wght@400\.\.700/);
  assert.doesNotMatch(root, /dela-gothic-site\.woff2/);
  assert.doesNotMatch(root, /noto-sans-jp-site\.woff2/);
});

test("below-fold artwork uses native lazy loading without changing crop quality", () => {
  const frame = read("src/components/ui/frame-img.tsx");
  assert.match(frame, /<img/);
  assert.match(frame, /loading="lazy"/);
  assert.match(frame, /decoding="async"/);
  assert.match(frame, /object-cover object-center/);
  assert.doesNotMatch(frame, /backgroundImage/);
});
