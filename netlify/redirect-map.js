// Every URL removed in the December 2026 content cut, and where it now goes.
// One hop each: a target here must be a live page, never another key.
// Used by the edge function, the app router and netlify.toml (kept in step by a test).
export default {
  // Industries outside the creative sector
  "/industries/finance-crypto": "/industries",
  "/industries/home-services": "/industries",
  "/industries/pet-services": "/industries",
  "/industries/real-estate": "/industries",
  "/industries/football": "/industries",
  // Services that duplicated the parent company
  "/seo-services/b2b-seo": "/seo-services",
  "/seo-services/saas-seo": "/seo-services",
  "/seo-services/local-seo": "/seo-services",
  "/seo-services/international-seo": "/seo-services",
  "/seo-services/link-building": "/seo-services",
  "/seo-services/keyword-research": "/seo-services",
  "/seo-services/on-page-seo": "/seo-services/seo-audits",
  "/seo-services/content-seo": "/seo-services/seo-audits",
  // Framework pages merged into the development page
  "/development/astro": "/development",
  "/development/nextjs": "/development",
  "/development/react": "/development",
  "/development/sveltekit": "/development",
  "/development/wordpress": "/development",
  // Folded into the about page
  "/command-centre": "/about",
  "/studio": "/about",
  "/work": "/seo-services",
  // Short parent-company case pages, now one page
  "/cases/bridal-designer": "/cases",
  "/cases/leather-wallet": "/cases",
  "/cases/football-app": "/cases",
  "/cases/pest-control": "/cases",
  "/cases/fintech-saas": "/cases",
  "/cases/speediance-uk": "/cases",
  // Field notes merged into the game studio guide
  "/blog/game-website-search-ownership": "/blog/seo-for-game-studios",
  "/blog/a-game-studio-needs-more-than-a-trailer": "/blog/seo-for-game-studios",
  "/blog/hiring-seo-before-a-game-launch": "/blog/seo-for-game-studios",
  "/blog/seo-for-game-studios-philippines": "/blog/seo-for-game-studios",
  "/blog/game-studio": "/blog/seo-for-game-studios",
  // Field notes moved into the matching industry page
  "/blog/a-production-company-the-brief-can-find": "/industries/film-production",
  "/blog/seo-for-film-production-companies": "/industries/film-production",
  "/blog/film-production-company": "/industries/film-production",
  "/blog/a-fashion-brand-that-outlives-the-drop": "/industries/fashion-lifestyle",
  "/blog/seo-for-fashion-brands-philippines": "/industries/fashion-lifestyle",
  "/blog/fashion-brand": "/industries/fashion-lifestyle",
  "/blog/a-creative-agency-after-the-referral": "/industries/creative-agencies",
  "/blog/seo-for-creative-agencies-philippines": "/industries/creative-agencies",
  "/blog/creative-agency": "/industries/creative-agencies",
  // Field notes merged into a service page
  "/blog/white-label-seo-for-agencies": "/seo-services/white-label",
  "/blog/audits-that-miss": "/seo-services/seo-audits",
  "/blog/ai-cannot-kill-seo": "/seo-services/ai-search",
  // Field notes removed
  "/blog/quezon-city-seo-studio": "/about",
  "/blog/seo-cost-for-studios-philippines": "/seo-services",
  "/blog/six-month-seo-myth": "/blog",
  "/blog/local-seo-small-business": "/blog",
};
