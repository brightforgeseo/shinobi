import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const siteData = read("src/lib/site-data.ts");
const servicePages = read("src/lib/service-pages.ts");
const serviceRoute = read("src/routes/seo-services/$slug.tsx");
const serviceBody = read("src/components/content/ServiceBody.tsx");
const routeSeo = read("src/components/RouteSeo.tsx");
const homeRoute = read("src/routes/index.tsx");
const home = read("src/components/home/HomePage.tsx");
const serviceHub = read("src/routes/seo-services/index.tsx");
const developmentHub = read("src/routes/development/index.tsx");

const priorityPages = ["ecommerce-seo", "saas-seo", "b2b-seo", "international-seo"];

test("priority commercial gaps have navigation records and substantive service-page owners", () => {
  for (const slug of priorityPages) {
    assert.match(siteData, new RegExp(`slug: ["']${slug}["']`), `${slug} missing from navigation data`);
    assert.match(servicePages, new RegExp(`slug: ["']${slug}["']`), `${slug} missing from service page data`);
  }
});

test("service pages own explicit metadata instead of a generic title formula", () => {
  assert.match(servicePages, /seoTitle:/);
  assert.match(servicePages, /metaDescription:/);
  assert.match(serviceRoute, /loaderData\?\.seoTitle/);
  assert.match(serviceRoute, /loaderData\?\.metaDescription/);
});

test("every service page can render visible FAQs that match FAQ schema", () => {
  assert.match(serviceBody, /ServiceFaqs/);
  assert.match(serviceBody, /<details/);
  assert.match(routeSeo, /visibleServiceFaqs/);
  assert.doesNotMatch(routeSeo, /data\?\.shape === "answer"/);
});

test("homepage visibly owns SEO agency Philippines without excluding wider businesses", () => {
  assert.match(homeRoute, /SEO Agency Philippines/);
  assert.match(home, /SEO AGENCY/);
  assert.match(home, /PHILIPPINES/);
  assert.match(home, /creative brands and businesses competing worldwide/i);
  assert.match(serviceHub, /creative industries and ambitious businesses/i);
});

test("development hub visibly owns web design and development Philippines", () => {
  assert.match(developmentHub, /Web Design & Development Philippines/);
  assert.match(developmentHub, /title="WEB DESIGN/);
});
